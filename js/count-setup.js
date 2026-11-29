/* Settings for the anonymous visit counter (GoatCounter, js/count.js).
   Loads BEFORE count.js. It only tidies the page name that gets counted:
   - "/plan/index.html" and "/plan/" count as the same page
   - anything after "?" is dropped
   No cookies, no personal data. Dashboard: https://chillnookstudio.goatcounter.com
   To stop counting YOUR OWN visits on a device: open any page with
   #toggle-goatcounter at the end of the address (do it again to undo). */
window.goatcounter = Object.assign(window.goatcounter || {}, {
  path: function (p) {
    return p.split("?")[0].replace(/index\.html$/, "");
  }
});
