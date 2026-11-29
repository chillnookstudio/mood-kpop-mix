/* ============================================================
   app.js — everything you SEE and CLICK on the page.
   Data: songs.js · Brain: mix.js · Saving/downloads: save.js
   All text is added with textContent (never as HTML), so
   nothing anyone types can run as code on the page.
   ============================================================ */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const input = $("mood-input"), results = $("results"), message = $("message"),
        safety = $("safety"), gentle = $("gentle"), status = $("status");
  let current = null;   // the mix on screen: { name, moods, message, songs, date }

  // Little helper: el("p", {class:"x"}, "text", child, …)
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "onclick") n.addEventListener("click", attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    kids.forEach(function (k) { if (k != null) n.append(k); });
    return n;
  }
  function show(n) { n.classList.remove("hidden"); }
  function hide(n) { n.classList.add("hidden"); }
  function theme() {
    const t = document.documentElement.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function colorize(node, tag) { node.dataset.tag = tag; node.style.setProperty("--c", Mix.colorOf(tag, theme())); return node; }

  // ── Hint chips ──
  HINT_MOODS.forEach(function (m) {
    $("hint-row").append(colorize(el("button", { type: "button", class: "chip", "data-mood": m }, m), m));
  });
  $("hint-row").addEventListener("click", function (e) {
    const b = e.target.closest("button[data-mood]");
    if (!b) return;
    const words = input.value.trim().split(/\s+/).filter(Boolean);
    input.value = (words.length === 1 && words[0] !== b.dataset.mood) ? words[0] + " " + b.dataset.mood : b.dataset.mood;
    findMix();
  });

  $("mood-form").addEventListener("submit", function (e) { e.preventDefault(); findMix(); });

  // ── All / Girl groups / Boy groups ──
  const GROUP_LABEL = { all: "", girl: "girl groups", boy: "boy groups" };
  function group() { const r = document.querySelector('input[name="group"]:checked'); return r ? r.value : "all"; }
  try {
    const g = localStorage.getItem("mkm.group");
    const r = g && document.querySelector('input[name="group"][value="' + (g === "girl" || g === "boy" ? g : "all") + '"]');
    if (r) r.checked = true;
  } catch (e) { /* storage blocked */ }
  $("group-pick").addEventListener("change", function () {
    try { localStorage.setItem("mkm.group", group()); } catch (e) { /* storage blocked */ }
    if (input.value.trim()) findMix();   // redo the mix right away
  });

  // ── Find a mix ──
  function findMix() {
    const raw = input.value.trim();
    hide(safety); hide(gentle); hide(message);
    if (!raw) { renderNote("Type a mood word first, or tap one of the chips. 💭"); return; }

    const level = Mix.safetyLevel(raw);
    if (level === "crisis") { renderSafety(); return; }
    if (level === "gentle") { gentle.textContent = SAFETY.gentleNote + " "; gentle.append(el("a", { href: "#safety-help", onclick: function (e) { e.preventDefault(); renderSafety(true); } }, "See who can help →")); show(gentle); }

    const parsed = Mix.parseMoods(raw);
    if (!parsed.words.length) {
      renderNote("I don't know “" + raw.slice(0, 40) + "” yet. Try words like happy, sad, chill, hype, cozy, stressed, crush, or gym. 💭");
      return;
    }
    const songs = Mix.scoreSongs(parsed, null, null, group());
    current = {
      group: group(),
      name: niceName(parsed.words) + " mix",
      moods: parsed.words.join(" "),
      message: Mix.messageFor(parsed),
      songs: songs,
      date: new Date().toISOString().slice(0, 10)
    };
    renderMix(current, parsed, parsed.unknown);
  }

  function niceName(words) {
    const w = words.slice(0, 3).join(" + ");
    return w.charAt(0).toUpperCase() + w.slice(1);
  }

  function renderNote(text) {
    results.replaceChildren(el("p", { class: "no-results" }, text));
    show(results);
    status.textContent = text;
  }

  // ── The playlist ──
  function renderMix(mix, parsed, unknown, opts) {
    opts = opts || {};
    message.textContent = mix.message; show(message);
    const kids = [];
    kids.push(opts.comfort
      ? el("p", { class: "result-header" }, mix.songs.length + " gentle songs")
      : el("p", { class: "result-header" }, "Your mix for ", el("strong", {}, mix.moods.split(" ").join(" + ")),
          (GROUP_LABEL[mix.group] ? " · " + GROUP_LABEL[mix.group] : "") + " · " + mix.songs.length + " songs"));
    if (unknown && unknown.length) {
      kids.push(el("p", { class: "unknown" }, "(I didn't recognize “" + unknown.slice(0, 3).join("”, “") + "” yet, so I went with the rest.)"));
    }
    const list = el("ol", { class: "song-list" });
    mix.songs.forEach(function (s, i) { list.append(songRow(s, i, parsed)); });
    kids.push(list);
    if (!opts.comfort) kids.push(actions(mix, opts.savedId));
    results.replaceChildren(...kids);
    show(results);
    status.textContent = "Here's your mix: " + mix.songs.length + " songs.";
  }

  function songRow(s, i, parsed) {
    const tag = Mix.leadTag(s, parsed);
    const li = colorize(el("li", { class: "song" }), tag);
    li.style.setProperty("--i", i);
    const chips = el("span", { class: "song-tags" });
    s.tags.slice(0, 3).forEach(function (t) { chips.append(colorize(el("span", { class: "mini" }, t), t)); });
    li.append(
      el("span", { class: "num", "aria-hidden": "true" }, String(i + 1).padStart(2, "0")),
      el("span", { class: "dot", "aria-hidden": "true" }),
      el("span", { class: "info" },
        el("span", { class: "title" }, s.t),
        el("span", { class: "artist" }, s.a + " · " + s.y),
        chips),
      el("a", { class: "mv", href: Mix.youtubeUrl(s), target: "_blank", rel: "noopener noreferrer",
                "aria-label": "Watch the " + s.t + " MV on YouTube (opens a new tab)" },
         el("span", { "aria-hidden": "true" }, "▶"), " MV")
    );
    return li;
  }

  // Save / download buttons under the mix
  function actions(mix, savedId) {
    const box = el("div", { class: "actions" });
    const note = el("p", { class: "action-note", "aria-live": "polite" });
    if (!savedId) {
      const nameIn = el("input", { type: "text", class: "name-input", maxlength: "40", "aria-label": "Name this mix" });
      nameIn.value = mix.name;
      const saveBtn = el("button", { type: "button", class: "btn" }, "♡ Save");
      saveBtn.addEventListener("click", function () {
        mix.name = nameIn.value.trim() || mix.name;
        const saved = Save.saveMix({ name: mix.name, moods: mix.moods, group: mix.group, message: mix.message, songIds: mix.songs.map(Mix.songId) });
        if (saved) {
          note.textContent = "Saved on this device ♡";
          saveBtn.disabled = true; saveBtn.textContent = "♥ Saved";
          renderSaved();
        } else note.textContent = "Couldn't save. This browser may block storage (private mode?). You can still download it.";
      });
      box.append(el("div", { class: "save-row" }, nameIn, saveBtn));
    }
    const nameNow = function () { const n = box.querySelector(".name-input"); return (n && n.value.trim()) || mix.name; };
    box.append(el("div", { class: "dl-row" },
      el("button", { type: "button", class: "btn ghost", onclick: function () { dl(mix, nameNow(), "png", note); } }, "⬇ Image"),
      el("button", { type: "button", class: "btn ghost", onclick: function () { dl(mix, nameNow(), "pdf", note); } }, "⬇ PDF")
    ), note);
    return box;
  }

  function dl(mix, name, kind, note) {
    try {
      Save.download({ name: name, moods: mix.moods, group: mix.group, message: mix.message, songs: mix.songs, date: mix.date }, kind);
      note.textContent = kind === "pdf" ? "PDF made! Check your downloads." : "Image made! On a phone, open it and tap Share → Save Image.";
    } catch (e) { note.textContent = "Sorry, the download didn't work in this browser."; }
  }

  // ── Safety card ──
  function renderSafety(scroll) {
    const list = el("ul", { class: "resources" });
    SAFETY.resources.forEach(function (r) {
      const li = el("li", {}, el("strong", {}, r.name), el("span", {}, r.detail));
      if (r.links.length) {
        const row = el("span", { class: "res-links" });
        r.links.forEach(function (l) {
          const ext = /^https?:/.test(l[1]);
          row.append(el("a", ext ? { href: l[1], target: "_blank", rel: "noopener noreferrer" } : { href: l[1] }, l[0]));
        });
        li.append(row);
      }
      list.append(li);
    });
    safety.replaceChildren(el("h2", { id: "safety-help", tabindex: "-1" }, SAFETY.title), el("p", {}, SAFETY.intro), list);
    show(safety);
    hide(gentle);
    if (!scroll) {
      // Crisis words: show support first, then a gentle comfort mix.
      const parsed = { words: [], primary: [], weights: { warm: 3, soft: 2, beautiful: 1 }, unknown: [] };
      current = null;
      message.textContent = SAFETY.comfortTitle; show(message);
      renderMix({ name: "Comfort mix", moods: "comfort", message: SAFETY.comfortTitle, songs: Mix.comfortMix(group()) }, parsed, [], { comfort: true });
    }
    safety.querySelector("h2").focus();
    status.textContent = SAFETY.title;
  }

  // ── Saved mixes ──
  function renderSaved() {
    const saved = Save.readSaved();
    const list = $("saved-list");
    list.replaceChildren();
    $("saved-empty").classList.toggle("hidden", saved.length > 0);
    saved.forEach(function (m) {
      const songs = m.songIds.map(Mix.findSong).filter(Boolean);
      const parsed = Mix.parseMoods(m.moods);
      const mix = { name: m.name, moods: m.moods, group: m.group || "all", message: m.message, songs: songs, date: m.date };
      const swatch = el("span", { class: "swatch", "aria-hidden": "true" });
      parsed.primary.slice(0, 3).forEach(function (t) { swatch.append(colorize(el("i", {}), t)); });
      const del = el("button", { type: "button", class: "link danger" }, "Delete");
      del.addEventListener("click", function () {
        if (del.dataset.armed) { Save.deleteMix(m.id); renderSaved(); return; }
        del.dataset.armed = "1"; del.textContent = "Sure? Tap again";
        setTimeout(function () { if (del.isConnected) { delete del.dataset.armed; del.textContent = "Delete"; } }, 4000);
      });
      const note = el("p", { class: "action-note", "aria-live": "polite" });
      list.append(el("li", { class: "saved-item" },
        swatch,
        el("span", { class: "saved-info" }, el("strong", {}, m.name), el("span", {}, songs.length + " songs" + (GROUP_LABEL[mix.group] ? " · " + GROUP_LABEL[mix.group] : "") + " · " + m.date)),
        el("span", { class: "saved-btns" },
          el("button", { type: "button", class: "link", onclick: function () {
            current = mix; hide(safety); hide(gentle);
            renderMix(mix, parsed, [], { savedId: m.id });
            $("title").scrollIntoView({ behavior: "smooth", block: "start" });
          } }, "Open"),
          el("button", { type: "button", class: "link", onclick: function () { dl(mix, m.name, "png", note); } }, "Image"),
          el("button", { type: "button", class: "link", onclick: function () { dl(mix, m.name, "pdf", note); } }, "PDF"),
          del),
        note));
    });
  }

  // ── Theme toggle ──
  const toggle = $("theme-toggle");
  function syncToggle() { toggle.setAttribute("aria-label", theme() === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  toggle.addEventListener("click", function () {
    const next = theme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("mkm.theme", next); } catch (e) { /* storage blocked */ }
    syncToggle(); recolor();
  });
  function recolor() {
    document.querySelectorAll("[data-tag]").forEach(function (n) { colorize(n, n.dataset.tag); });
  }
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { syncToggle(); recolor(); });
  syncToggle();

  // Load the font early so downloaded cards use Nunito.
  if (document.fonts && document.fonts.load) { document.fonts.load("800 32px Nunito"); document.fonts.load("italic 600 30px Nunito"); }

  renderSaved();
})();
