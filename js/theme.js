/* theme.js — loads in <head> so the page never flashes the wrong colors.
   Uses the visitor's saved choice, otherwise their device setting. */
(function () {
  var saved = null;
  try { saved = localStorage.getItem("mkm.theme"); } catch (e) { /* storage blocked */ }
  if (saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
})();
