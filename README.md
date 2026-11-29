# Mood K-Pop Mix

Track: project development · A Chill Nook Studio project

Type a mood or two (or a whole feeling, like "sad but hopeful" or "cozy rainy study") and get a 12-song K-pop playlist that matches the vibe. Pick **All**, **Girl groups** or **Boy groups** (soloists count with their side). Each mix comes with a personal message, color-coded mood tags, and an MV button for every song. You can save mixes on your device, or download a color-coded playlist card as an image or PDF.

**Live:** https://chillnookstudio.github.io/mood-kpop-mix/ · repo `chillnookstudio/mood-kpop-mix`

## 1. Files

| File | What it is |
|---|---|
| `index.html` | The mixer page (input, mood chips, results, "My saved mixes"). |
| `privacy/index.html` | Privacy page, linked from the footer. |
| `about/index.html` | About page as a **flip-through album** (the student's choice: its own style, not a copy of the studio About page). It has 9 pages: cover (spinning CD, "The Album", with "About" below), tracklist, 01 The Idea, 02 How Your Mix Is Made, 03 From Olivia (bonus track, 2 pages, the student's own words; don't change without asking), 04 About the Songs, 05 Before You Press Play, and a back cover with credits plus a cursive "I stan you" banner. The credits say made for **K-pop lovers** (not students). |
| `js/album.js` | Flips the album pages: 3D page turn, swipe, ‹ › buttons, dots, ← → keys, and `#p5`-style links. Without JavaScript, the pages just stack. |
| `css/style.css` | All styling: the pastel look, dark mode, phone layout. Colors are tokens at the top. |
| `js/songs.js` | **All the data**: moods + colors, the song library, synonyms, messages, safety words. Edit this most. |
| `js/mix.js` | The "brain": reads what you typed, scores songs, picks the message. No page code, so it's testable. |
| `js/save.js` | Saving mixes on the device, and drawing the playlist card → PNG or PDF (no outside library). |
| `js/app.js` | Everything on screen: buttons, rendering, the safety card, saved mixes, theme toggle. |
| `js/theme.js` | Applies light/dark before the page paints. |
| `js/count.js`, `js/count-setup.js` | Anonymous visit counter (GoatCounter, shared studio counter). |
| `fonts/nunito-latin.woff2` | Nunito, stored on the site (SIL OFL, `fonts/OFL.txt`). |
| `fonts/great-vibes-latin.woff2` | Great Vibes script font for the "I stan you" banner on the About page (SIL OFL, `fonts/OFL-great-vibes.txt`). |
| `favicon.svg` | Pastel music-note icon. |
| `LICENSE` | All rights reserved, with exceptions for the font and counter. |
| `tests/` | **Not published** (in `.gitignore`). `node tests/test.js` runs 24 checks; `tests/phone.html` + `harness.html` show 4 phone-width states for screenshots. |
| `v1-original/` | **Not published.** The April 2026 version (3 files + READMENOTES.txt), kept for history. |

## 2. How to update

- **Add a song:** in `js/songs.js` → `SONGS`, copy a line: `{ t: "Title", a: "Artist", y: 2025, tags: ["happy", "fun"] },`
  - Tags must be from `MOODS` (the test checks this).
  - Credit the name the song was **released** under (e.g. NewJeans, (G)I-DLE).
  - Optional `yt: "VIDEOID"` makes the MV button go straight to that video. Without it, the button opens a YouTube search for "Artist Title MV" (the official MV is the top result). Only add an id after checking it plays the right MV.
  - **New artist?** Add them to `GROUP_TYPES` (girl / boy / mixed) too, or the test fails. Soloists go with their side; mixed acts (AKMU) only appear under "All".
- **Add a word people might type:** `SYNONYMS` (first tag counts most). Phrases like "late night" work. Never put self-harm words here.
- **Add a message:** `MOOD_MESSAGES` (one mood) or `COMBO_MESSAGES` (two moods, key in a-z order like `"chill+sad"`).
- **New mood tag:** add it to `MOODS` with a color family and emoji, a line in `MOOD_MESSAGES`, and a line in `NEIGHBORS`.
- **A mood gives fewer than 12 songs?** Add songs with that tag, or more `NEIGHBORS` for it.
- After any data change: `node tests/test.js` (must say "24 tests passed").
- **Before publishing a change to CSS or JS:** bump the `?v=…` stamp on the `<link>`/`<script>` tags in all 3 pages (`index.html`, `privacy/`, `about/`), e.g. `?v=20261129c` → `?v=20261130a`. Otherwise browsers can keep the old file for up to 10 minutes, and a new page with old styles looks broken.
- Publish: `git add -A && git commit -m "…" && git push` from this folder. Live in about 1 minute (GitHub can cache up to 10).

## 3. How it works
- Typed words → connector words dropped ("i feel kinda…") → each word matched to a mood tag, a synonym, or a simple word ending ("sadness", "saaad").
- The All / Girl groups / Boy groups switch filters the song pool first (`GROUP_TYPES`). Changing it redoes the mix right away.
- Songs score by matching tags (the main tag counts most), plus a bonus for matching more of your words. Neighbor moods (`NEIGHBORS`, e.g. cute → happy, fun, romantic) count a little, so every mood fills 12 songs on every setting. Max 2 songs per artist. Ties are ordered by a stable shuffle, so each mood gets its own order.
- **Safety:** crisis phrases (same list as Feeling Compass, e.g. "kms", "suicidal") show a support card with 988 / Crisis Text Line / findahelpline / trusted adult, then a gentle 8-song comfort mix. Softer phrases ("I'm dead", "hopeless") show a small note with a "See who can help" link above the normal mix. **Re-check the hotline info now and then.**

## 4. Privacy facts
- What you type is matched in the browser. It's never sent, saved (unless you tap Save), or counted.
- Saved on the device: saved mixes (`mkm.saved.v1`, max 30), the theme choice (`mkm.theme`), and the last All/Girl/Boy choice (`mkm.group`).
- Downloads are drawn on the device and never uploaded.
- No cookies, ads or accounts. Font is self-hosted (no Google Fonts).
- The security lock (CSP) allows only this site's own files, plus `https://chillnookstudio.goatcounter.com` for counting. All page text is inserted as text, never as HTML.
- MV buttons open YouTube in a new tab only when tapped.

## Visit counter
Shared studio counter: https://chillnookstudio.goatcounter.com. Open the site with `#toggle-goatcounter` on your own devices to stop counting yourself. Off automatically on localhost/local files.

## Copyright
© 2026 Olivia · Chill Nook Studio. All rights reserved (see `LICENSE`). No reuse note and no open license, on purpose. Song titles and artist names belong to their owners.

## 5. Deploy (GitHub Pages)
```sh
cd mood-kpop-mix
git init -b main && git add -A && git commit -m "Mood K-Pop Mix 2.0"
gh repo create chillnookstudio/mood-kpop-mix --public --source=. --push
gh api -X POST repos/chillnookstudio/mood-kpop-mix/pages -f "source[branch]=main" -f "source[path]=/"
```

## 6. History
- 2026-04: v1 built (3 files, 43 songs, 12 artists). Kept in `v1-original/`.
- 2026-11-29: **2.0, launched on Chill Nook Studio.**
  - **Songs:** 307 songs from 81 artists (146 girl-group, 159 boy-group, 2 mixed) at launch, each with a year, and 182 words/phrases understood. Corrected credits: the 4 "NJZ" songs are now credited to NewJeans (their release name), and the made-up EXO "Can You Feel It" was replaced with "Don't Fight The Feeling" (checked by Nagi).
  - **New features:** an MV button per song, color-coded mood families, save mixes on the device (name them, open, delete), and download as an image (PNG) or PDF.
  - **Look and safety:** pastel dark mode, phone layout (chips swipe in one row), and songs fade in one by one. Added the safety card plus comfort mix.
  - **Fixes:** typed text could run as code on the page (fixed), inline click handlers that the CSP would block, a duplicate tag, combo messages that only worked in one word order, and stretched words like "happyyy".
  - **Studio setup:** © footer, LICENSE, privacy page, GoatCounter, CSP, self-hosted font, homepage card moved into **music**, sitemap.
  - **Testing:** checked in headless Chrome at 375px (light, dark, save, crisis) and desktop.
  - Same day, at the student's request: more boy-group songs (more BTS + solo members, ENHYPEN, and the new group **CORTIS**: What You Want, GO!, FaSHioN, JoyRide, Lullaby), more sad/soft girl-group songs, and the **All · Girl groups · Boy groups** switch (also shown on saved mixes and the download card). Newer releases were checked by Nagi; NCT DREAM "Smoothie", V "FRI(END)S" and TREASURE "Darari" were left out because they couldn't be confirmed.
- 2026-11-29 (later): **student request batch, +84 songs → 391 songs from 86 artists (190 girl-group, 199 boy-group, 2 mixed).**
  - **More from:** BTS (including "SWIM", the 2026 *ARIRANG* title track), BTS solos (j-hope, Jin, SUGA/Agust D, RM, Jimin, V, Jungkook), BLACKPINK solos (JENNIE, ROSÉ, LISA, JISOO), ILLIT, NewJeans, IVE, KISS OF LIFE, TWS and JEON SOMI.
  - **New artists:** D.O., LNGSHOT, izna, A2O LITE.
  - Newer releases were checked by Nagi. Left out where sources conflicted: IVE 2026, Jennie 2026 EP and ILLIT "I'll Arrest You". LISA's 2025 lead single has a swear word in its title, so "Born Again" is used instead.
  - Tags on 2026 songs are best guesses from reviews; the student may retag them.
- 2026-11-29: added an **About page** (`about/`) as a flip-through album: 9 mood-colored pages, swipe/arrows/keys, a tracklist that jumps to pages, the student's note across 2 pages, and a back cover with credits plus an "I stan you" banner (self-hosted Great Vibes script font). Earlier drafts ("Liner Notes", a scrolling page) were replaced at the student's request. The audience is "K-pop lovers".
- 2026-11-29: added `?v=` version stamps to all CSS/JS links, after the student saw the new About page looking broken: their browser had cached the old stylesheet.
