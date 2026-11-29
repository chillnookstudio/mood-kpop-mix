/* ============================================================
   mix.js — the "brain": turns typed words into a playlist.
   Pure functions only (no page code), so they can be tested
   automatically with Node: `node tests/test.js`.
   Needs songs.js loaded first.
   ============================================================ */
(function (root) {
  "use strict";
  // In Node, load songs.js. In the browser, songs.js has already defined these names.
  const D = (typeof module !== "undefined" && module.exports) ? require("./songs.js") : {
    COLORS: COLORS, MOODS: MOODS, NEIGHBORS: NEIGHBORS, HINT_MOODS: HINT_MOODS, SONGS: SONGS, GROUP_TYPES: GROUP_TYPES, SYNONYMS: SYNONYMS,
    CONNECTORS: CONNECTORS, MOOD_MESSAGES: MOOD_MESSAGES, COMBO_MESSAGES: COMBO_MESSAGES, SAFETY: SAFETY
  };

  const MIX_SIZE = 12;            // songs per playlist
  const CONNECTOR_SET = new Set(D.CONNECTORS);

  // Lowercase, straighten curly quotes, keep only letters/numbers/spaces/' and -.
  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[‘’ʼ`]/g, "'")
      .replace(/[‐-―]/g, "-")
      .replace(/[^a-z0-9'\- ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  // True if any phrase appears as whole words in the text.
  function phraseFound(phrases, text) {
    const t = normalize(text);
    if (!t) return false;
    return phrases.some(function (p) {
      return new RegExp("(^|[^a-z])" + escapeRegExp(normalize(p)) + "($|[^a-z])").test(t);
    });
  }

  // "crisis", "gentle", or null
  function safetyLevel(text) {
    if (phraseFound(D.SAFETY.crisisPhrases, text)) return "crisis";
    if (phraseFound(D.SAFETY.gentlePhrases, text)) return "gentle";
    return null;
  }

  // Try a few simple word endings: "dreaminess" → dreamy, "moods" → mood …
  function lookupWord(w) {
    if (D.MOODS[w]) return { tags: [w] };
    if (D.SYNONYMS[w]) return { tags: D.SYNONYMS[w] };
    const tries = [
      w.replace(/'s$/, ""), w.replace(/s$/, ""), w.replace(/ness$/, ""), w.replace(/iness$/, "y"),
      w.replace(/ly$/, ""), w.replace(/ed$/, ""), w.replace(/d$/, ""), w.replace(/ing$/, ""), w.replace(/y$/, ""),
      // stretched words: "happyyy" → happy, "saaad" → sad, "cuteee" → cute
      w.replace(/(.)\1{2,}/g, "$1$1"), w.replace(/(.)\1{2,}/g, "$1"), w.replace(/(.)\1+$/, "$1"), w.replace(/(.)\1+/g, "$1"),
      w + "y"
    ];
    for (let i = 0; i < tries.length; i++) {
      const c = tries[i];
      if (c && c !== w && c.length > 2) {
        if (D.MOODS[c]) return { tags: [c] };
        if (D.SYNONYMS[c]) return { tags: D.SYNONYMS[c] };
      }
    }
    return null;
  }

  // Read what someone typed.
  // Returns { words: ["sad","hopeful"], weights: {tag: number}, primary: ["sad","warm"], unknown: ["blorp"] }
  //  · words   = the mood words we understood (shown back to the person)
  //  · weights = how much each tag counts when scoring songs
  //  · primary = the main tag for each understood word (used for messages)
  function parseMoods(text) {
    let t = " " + normalize(text) + " ";
    const words = [], primary = [], unknown = [], weights = {};

    function add(label, tags) {
      words.push(label);
      primary.push(tags[0]);
      tags.forEach(function (tag, i) {
        const w = i === 0 ? 3 : (i === 1 ? 2 : 1);
        weights[tag] = Math.max(weights[tag] || 0, w);
      });
    }

    // 1. Multi-word phrases first ("missing someone", "late night").
    Object.keys(D.SYNONYMS).filter(function (k) { return k.indexOf(" ") !== -1; })
      .sort(function (a, b) { return b.length - a.length; })
      .forEach(function (phrase) {
        const needle = " " + phrase + " ";
        if (t.indexOf(needle) !== -1) {
          add(phrase, D.SYNONYMS[phrase]);
          t = t.split(needle).join(" ");
        }
      });

    // 2. Single words. "not happy" → sad; "not sad" → happy (simple, but kind).
    const parts = t.split(" ").filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      const w = parts[i];
      if (w === "not" || w === "no" || w === "dont" || w === "don't") {
        const next = parts[i + 1] && lookupWord(parts[i + 1]);
        if (next) {
          const flip = /happy|fun|upbeat|good|great|hype|energetic/.test(next.tags[0] + parts[i + 1]) ? ["soft", "chill", "warm"] : ["warm", "happy", "soft"];
          add("not " + parts[i + 1], flip);
          i++;
        }
        continue;
      }
      if (CONNECTOR_SET.has(w) || /^[0-9'\-]+$/.test(w)) continue;
      const hit = lookupWord(w);
      if (hit) { if (words.indexOf(w) === -1) add(w, hit.tags); }
      else if (unknown.indexOf(w) === -1) unknown.push(w);
    }
    // 3. Neighbor moods count a little (0.5), so rare moods still fill a mix.
    primary.forEach(function (tag) {
      (D.NEIGHBORS[tag] || []).forEach(function (nb) { if (!weights[nb]) weights[nb] = 0.5; });
    });
    return { words: words, weights: weights, primary: primary, unknown: unknown };
  }

  // Small stable hash, so each mood gives a different but repeatable order.
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function songId(s) { return s.a + " — " + s.t; }

  // "BTS", "Jungkook (BTS)" → "Jungkook", "Agust D (SUGA)" → "Agust D"
  function baseArtist(s) { return s.a.replace(/\s*\(.*\)$/, ""); }

  // "girl", "boy", "mixed" (or null if the artist isn't listed in GROUP_TYPES)
  const GROUP_OF = {};
  Object.keys(D.GROUP_TYPES).forEach(function (k) { D.GROUP_TYPES[k].forEach(function (a) { GROUP_OF[a] = k; }); });
  function groupOf(s) { return GROUP_OF[baseArtist(s)] || null; }

  // group = "all" (default), "girl" or "boy"
  function filterGroup(songs, group) {
    if (group !== "girl" && group !== "boy") return songs;
    return songs.filter(function (s) { return groupOf(s) === group; });
  }

  // Score every song: add up the weight of each tag it shares with the mood.
  // Songs matching more of your words get a bonus, so "sad chill" favors songs that are both.
  function scoreSongs(parsed, songs, size, group) {
    songs = filterGroup(songs || D.SONGS, group);
    const seed = parsed.words.join("+");
    const tagsByWord = parsed.words.map(function (w, i) { return parsed.primary[i]; });
    const scored = songs.map(function (s) {
      let score = 0;
      s.tags.forEach(function (tag) { score += parsed.weights[tag] || 0; });
      const covered = tagsByWord.filter(function (tag) { return s.tags.indexOf(tag) !== -1; }).length;
      score += covered * 2;
      return { song: s, score: score, tie: hash(seed + songId(s)) };
    }).filter(function (x) { return x.score > 0; });
    scored.sort(function (a, b) { return (b.score - a.score) || (a.tie - b.tie); });
    // Variety: at most 2 songs per artist in one mix (when there are enough songs).
    const out = [], perArtist = {}, extra = [];
    scored.forEach(function (x) {
      const key = baseArtist(x.song);
      perArtist[key] = (perArtist[key] || 0) + 1;
      (perArtist[key] <= 2 ? out : extra).push(x);
    });
    return out.concat(extra).slice(0, size || MIX_SIZE).map(function (x) { return x.song; });
  }

  // The personal message above the playlist.
  function messageFor(parsed) {
    const p = parsed.primary;
    for (let i = 0; i < p.length; i++) {
      for (let j = i + 1; j < p.length; j++) {
        const key = [p[i], p[j]].sort().join("+");
        if (D.COMBO_MESSAGES[key]) return D.COMBO_MESSAGES[key];
      }
    }
    for (let k = 0; k < p.length; k++) if (D.MOOD_MESSAGES[p[k]]) return D.MOOD_MESSAGES[p[k]];
    return "A little bit of everything, just like you. 🎧";
  }

  // The color family for a tag ("sad" → "rain"), and its hex color.
  function colorOf(tag, theme) {
    const m = D.MOODS[tag];
    const c = D.COLORS[m ? m.color : "lilac"];
    return theme === "dark" ? c.dark : c.light;
  }

  // The main tag of a song for THIS mood (the one that matched most), for its color dot.
  function leadTag(song, parsed) {
    let best = song.tags[0], bestW = -1;
    song.tags.forEach(function (tag) {
      const w = parsed && parsed.weights[tag] || 0;
      if (w > bestW) { best = tag; bestW = w; }
    });
    return best;
  }

  // YouTube link: the exact MV if we have its id, otherwise a search for the MV.
  function youtubeUrl(song) {
    if (song.yt && /^[A-Za-z0-9_-]{11}$/.test(song.yt)) return "https://www.youtube.com/watch?v=" + song.yt;
    const artist = song.a.replace(/\s*\(.*\)$/, "");
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(artist + " " + song.t + " MV");
  }

  function findSong(id) {
    for (let i = 0; i < D.SONGS.length; i++) if (songId(D.SONGS[i]) === id) return D.SONGS[i];
    return null;
  }

  // Comfort mix for the safety card: gentle songs.
  function comfortMix(group) {
    const w = {}; D.SAFETY.comfortTags.forEach(function (t, i) { w[t] = 3 - i; });
    return scoreSongs({ words: ["comfort"], primary: [], weights: w, unknown: [] }, D.SONGS, 8, group);
  }

  const api = {
    MIX_SIZE: MIX_SIZE, normalize: normalize, phraseFound: phraseFound, safetyLevel: safetyLevel,
    parseMoods: parseMoods, scoreSongs: scoreSongs, messageFor: messageFor, colorOf: colorOf,
    leadTag: leadTag, groupOf: groupOf, filterGroup: filterGroup, youtubeUrl: youtubeUrl, songId: songId, findSong: findSong, comfortMix: comfortMix
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Mix = api;
})(this);
