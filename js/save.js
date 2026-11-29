/* ============================================================
   save.js — saving mixes ON THIS DEVICE, and downloading a
   pretty, color-coded playlist card as an image (PNG) or PDF.
   Nothing here talks to the internet.
   Needs songs.js + mix.js loaded first.
   ============================================================ */
(function (root) {
  "use strict";

  // ── 1. Saved mixes (browser storage on this device only) ──
  const KEY = "mkm.saved.v1";
  const MAX_SAVED = 30;

  function readSaved() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function writeSaved(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_SAVED))); return true; }
    catch (e) { return false; }
  }
  // mix = { name, moods, message, songIds }
  function saveMix(mix) {
    const list = readSaved();
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: String(mix.name || "My mix").slice(0, 40),
      moods: String(mix.moods || "").slice(0, 80),
      group: mix.group === "girl" || mix.group === "boy" ? mix.group : "all",
      message: String(mix.message || "").slice(0, 200),
      songIds: (mix.songIds || []).slice(0, 20),
      date: new Date().toISOString().slice(0, 10)
    };
    list.unshift(entry);
    return writeSaved(list) ? entry : null;
  }
  function deleteMix(id) { writeSaved(readSaved().filter(function (m) { return m.id !== id; })); }
  function clearAll() { try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ } }


  // ── 2. The playlist card (drawn on a canvas) ──
  const W = 1080;                 // phone-story width, crisp on any screen
  const ROW = 104;
  const FONT = "Nunito, 'Segoe UI', system-ui, sans-serif";

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fit(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    let t = text;
    while (t.length > 1 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
    return t.trimEnd() + "…";
  }

  // Split text into lines that fit maxW (max `lines` lines).
  function wrap(ctx, text, maxW, lines) {
    const words = text.split(" "), out = [];
    let line = "";
    words.forEach(function (w) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { out.push(line); line = w; }
      else line = test;
    });
    if (line) out.push(line);
    if (out.length > lines) { out.length = lines; out[lines - 1] = fit(ctx, out[lines - 1] + "…", maxW); }
    return out;
  }

  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  // mix = { name, moods, message, songs:[song objects], date }
  function drawCard(mix) {
    const Mix = root.Mix;
    const songs = mix.songs;
    const parsed = Mix.parseMoods(mix.moods);
    const H = 470 + songs.length * ROW + 190;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");

    // Background: a soft gradient made from the mix's own mood colors.
    const moodColors = [];
    parsed.primary.concat(songs.map(function (s) { return Mix.leadTag(s, parsed); }))
      .forEach(function (tag) { const col = Mix.colorOf(tag, "light"); if (moodColors.indexOf(col) === -1) moodColors.push(col); });
    while (moodColors.length < 3) moodColors.push(["#f48fb1", "#ce93d8", "#90caf9"][moodColors.length]);
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, hexA(moodColors[0], 0.45));
    bg.addColorStop(0.5, hexA(moodColors[1], 0.40));
    bg.addColorStop(1, hexA(moodColors[2], 0.45));
    ctx.fillStyle = "#fdf8ff"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // White glassy card
    ctx.save();
    ctx.shadowColor = "rgba(150, 100, 190, 0.18)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 10;
    roundRect(ctx, 60, 60, W - 120, H - 120, 48);
    ctx.fillStyle = "rgba(255,255,255,0.86)"; ctx.fill();
    ctx.restore();

    ctx.textBaseline = "alphabetic";
    // Brand line
    ctx.fillStyle = "#b39dcd"; ctx.font = "800 30px " + FONT; ctx.textAlign = "center";
    const side = mix.group === "girl" ? "  ·  GIRL GROUPS" : mix.group === "boy" ? "  ·  BOY GROUPS" : "";
    ctx.fillText("🎵  MOOD K-POP MIX" + side, W / 2, 150);
    // Mix name, with a pink→lavender→blue gradient
    const tg = ctx.createLinearGradient(200, 0, W - 200, 0);
    tg.addColorStop(0, "#e86aa0"); tg.addColorStop(0.5, "#a77ad6"); tg.addColorStop(1, "#5d9be0");
    ctx.fillStyle = tg; ctx.font = "800 64px " + FONT;
    ctx.fillText(fit(ctx, mix.name, W - 220), W / 2, 238);
    // Mood chips
    let chipsW = 0; ctx.font = "800 26px " + FONT;
    const chips = parsed.words.slice(0, 4).map(function (w, i) {
      const wdt = ctx.measureText(w).width + 44; chipsW += wdt + 12;
      return { w: w, width: wdt, color: Mix.colorOf(parsed.primary[i], "light") };
    });
    let cx = (W - chipsW + 12) / 2;
    chips.forEach(function (ch) {
      roundRect(ctx, cx, 270, ch.width, 46, 23);
      ctx.fillStyle = hexA(ch.color, 0.28); ctx.fill();
      ctx.strokeStyle = hexA(ch.color, 0.8); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#4a3470"; ctx.textAlign = "center";
      ctx.fillText(ch.w, cx + ch.width / 2, 302);
      cx += ch.width + 12;
    });
    // Message
    ctx.fillStyle = "#7b5ea7"; ctx.font = "italic 600 30px " + FONT;
    wrap(ctx, mix.message || "", W - 260, 2).forEach(function (line, i) { ctx.fillText(line, W / 2, 374 + i * 42); });

    // Songs
    let y = 470;
    songs.forEach(function (s, i) {
      const tag = Mix.leadTag(s, parsed);
      const col = Mix.colorOf(tag, "light");
      roundRect(ctx, 110, y, W - 220, ROW - 16, 26);
      ctx.fillStyle = hexA(col, 0.16); ctx.fill();
      // number
      ctx.textAlign = "left"; ctx.fillStyle = "#c28fd6"; ctx.font = "800 26px " + FONT;
      ctx.fillText(String(i + 1).padStart(2, "0"), 142, y + 54);
      // color dot
      ctx.beginPath(); ctx.arc(210, y + 44, 13, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
      // title + artist
      ctx.fillStyle = "#3d2a5e"; ctx.font = "800 32px " + FONT;
      ctx.fillText(fit(ctx, s.t, 560), 244, y + 42);
      ctx.fillStyle = "#8f78ad"; ctx.font = "600 24px " + FONT;
      ctx.fillText(fit(ctx, s.a + " · " + s.y, 560), 244, y + 74);
      // mood tag on the right
      ctx.font = "800 22px " + FONT;
      const tw = ctx.measureText(tag).width + 32;
      roundRect(ctx, W - 140 - tw, y + 26, tw, 38, 19);
      ctx.fillStyle = hexA(col, 0.35); ctx.fill();
      ctx.fillStyle = "#4a3470"; ctx.textAlign = "center";
      ctx.fillText(tag, W - 140 - tw / 2, y + 53);
      y += ROW;
    });

    // Legend of colors used
    const used = [];
    songs.forEach(function (s) { const t = Mix.leadTag(s, parsed); if (used.indexOf(t) === -1) used.push(t); });
    ctx.font = "700 22px " + FONT; ctx.textAlign = "left";
    let lx = 110, ly = y + 30;
    used.slice(0, 8).forEach(function (t) {
      const wdt = ctx.measureText(t).width + 40;
      if (lx + wdt > W - 110) { lx = 110; ly += 36; }
      ctx.beginPath(); ctx.arc(lx + 10, ly - 7, 9, 0, Math.PI * 2); ctx.fillStyle = Mix.colorOf(t, "light"); ctx.fill();
      ctx.fillStyle = "#8f78ad"; ctx.fillText(t, lx + 26, ly);
      lx += wdt;
    });

    // Footer
    ctx.textAlign = "center"; ctx.fillStyle = "#b39dcd"; ctx.font = "700 22px " + FONT;
    ctx.fillText((mix.date ? mix.date + "  ·  " : "") + "chillnookstudio.github.io/mood-kpop-mix", W / 2, H - 98);
    return c;
  }


  // ── 3. Downloads ──
  function dataUrlToBytes(url) {
    const b64 = url.split(",")[1], bin = atob(b64), out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  // Wrap one JPEG into a one-page PDF (no library needed).
  function jpegToPdf(jpeg, wPx, hPx, title) {
    const pw = 595.28, ph = Math.round(pw * hPx / wPx * 100) / 100; // A4 width, tall page
    const enc = function (s) { const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255; return a; };
    const safeTitle = String(title || "Mood K-Pop Mix").replace(/[^\x20-\x7e]/g, "").replace(/[()\\]/g, "");
    const content = "q " + pw + " 0 0 " + ph + " 0 0 cm /Im0 Do Q";
    const parts = [], offsets = [];
    let len = 0;
    const push = function (chunk) { const b = typeof chunk === "string" ? enc(chunk) : chunk; parts.push(b); len += b.length; };
    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    const obj = function (n, body) { offsets[n] = len; push(n + " 0 obj\n" + body + "\nendobj\n"); };
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    offsets[4] = len;
    push("4 0 obj\n<< /Type /XObject /Subtype /Image /Width " + wPx + " /Height " + hPx +
      " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>\nstream\n");
    push(jpeg);
    push("\nendstream\nendobj\n");
    obj(5, "<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream");
    obj(6, "<< /Title (" + safeTitle + ") /Creator (Mood K-Pop Mix - Chill Nook Studio) >>");
    const xref = len;
    let x = "xref\n0 7\n0000000000 65535 f \n";
    for (let n = 1; n <= 6; n++) x += String(offsets[n]).padStart(10, "0") + " 00000 n \n";
    push(x + "trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
    return new Blob(parts, { type: "application/pdf" });
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "mix"; }

  function trigger(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
  }

  // kind = "png" or "pdf"
  function download(mix, kind) {
    const canvas = drawCard(mix);
    const name = "mood-kpop-mix-" + slug(mix.name);
    if (kind === "pdf") {
      const jpeg = dataUrlToBytes(canvas.toDataURL("image/jpeg", 0.92));
      trigger(jpegToPdf(jpeg, canvas.width, canvas.height, mix.name), name + ".pdf");
    } else {
      trigger(new Blob([dataUrlToBytes(canvas.toDataURL("image/png"))], { type: "image/png" }), name + ".png");
    }
  }

  const api = { readSaved: readSaved, saveMix: saveMix, deleteMix: deleteMix, clearAll: clearAll, download: download, jpegToPdf: jpegToPdf, slug: slug };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Save = api;
})(this);
