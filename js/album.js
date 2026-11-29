/* ============================================================
   album.js — the flip-through album on the About page.
   · Pages turn like a book (3D flip from the left edge).
   · Swipe on phones, ‹ › buttons, page dots, or ← → keys.
   · Links like #p5 open straight to that page.
   · Without this script, the pages simply stack and stay readable.
   ============================================================ */
(function () {
  "use strict";
  const album = document.getElementById("album");
  if (!album) return;
  const pages = Array.prototype.slice.call(album.querySelectorAll(".page"));
  const n = pages.length;
  const prevBtn = document.getElementById("pg-prev");
  const nextBtn = document.getElementById("pg-next");
  const dots = document.getElementById("pg-dots");
  const count = document.getElementById("pg-count");
  const FLIP_MS = 750;
  let cur = 0;

  document.documentElement.classList.add("js-album");

  // Page dots
  pages.forEach(function (p, i) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pg-dot";
    b.setAttribute("aria-label", "Page " + (i + 1) + ": " + p.dataset.title);
    b.addEventListener("click", function () { go(i); });
    dots.append(b);
  });

  // Make the album as tall as its tallest page, so pages can stack.
  function size() {
    album.style.height = "auto";
    let h = 0;
    pages.forEach(function (p) { h = Math.max(h, p.offsetHeight); });
    album.style.height = h + "px";
  }

  function go(i, quiet) {
    i = Math.max(0, Math.min(n - 1, i));
    if (i === cur && !quiet) return;
    const forward = i > cur;
    // The page that's turning goes on top while it moves.
    const turning = forward ? pages[i - 1] : pages[i];
    pages.forEach(function (p) { p.classList.remove("turning"); });
    if (!quiet && turning) {
      turning.classList.add("turning");
      setTimeout(function () { turning.classList.remove("turning"); }, FLIP_MS);
    }
    pages.forEach(function (p, k) {
      p.classList.toggle("flipped", k < i);
      p.classList.toggle("current", k === i);
      // unflipped pages: first one on top. flipped pages: last one flipped on top.
      p.style.zIndex = k < i ? String(k + 1) : String(2 * n - k);
      const hidden = k !== i;
      p.setAttribute("aria-hidden", hidden ? "true" : "false");
      p.inert = hidden;
    });
    cur = i;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === n - 1;
    Array.prototype.forEach.call(dots.children, function (d, k) {
      if (k === i) d.setAttribute("aria-current", "page"); else d.removeAttribute("aria-current");
    });
    count.textContent = "page " + (i + 1) + " of " + n + " · " + pages[i].dataset.title;
    try { history.replaceState(null, "", i ? "#p" + (i + 1) : location.pathname + location.search); } catch (e) { /* ignore */ }
  }

  prevBtn.addEventListener("click", function () { go(cur - 1); });
  nextBtn.addEventListener("click", function () { go(cur + 1); });

  // Tracklist links (and any #pN link) jump to that page.
  album.addEventListener("click", function (e) {
    const a = e.target.closest("a[data-go]");
    if (!a) return;
    e.preventDefault();
    go(parseInt(a.dataset.go, 10) - 1);
  });

  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") { go(cur + 1); }
    else if (e.key === "ArrowLeft") { go(cur - 1); }
  });

  // Swipe: left = next page, right = previous page.
  let sx = null, sy = null;
  album.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  album.addEventListener("touchend", function (e) {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
    sx = sy = null;
  }, { passive: true });

  function fromHash() {
    const m = /^#p(\d+)$/.exec(location.hash);
    return m ? parseInt(m[1], 10) - 1 : 0;
  }
  window.addEventListener("hashchange", function () { go(fromHash()); });

  let t = null;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(size, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);

  size();
  go(fromHash(), true);
})();
