/* Microsoft Clarity custom tag for Google Ads clicks
 * From "Following one ad click from search to sale" by Veronica Pasqualin
 * https://veronicapasqualin.com/en/diary/following-one-ad-click-from-search-to-sale
 * Tags each paid session in Clarity with its gclid (or gbraid / wbraid) and paid_click = google_ads.
 * Add it in Google Tag Manager as a Custom HTML tag (inside <script></script>) on All Pages,
 * firing after the Clarity tag and under the same consent rules.
 */
(function () {
  function clickId() {
    var m = location.search.match(/[?&](gclid|gbraid|wbraid)=([^&#]+)/);
    if (m) { return { k: m[1], v: decodeURIComponent(m[2]) }; }
    var c = document.cookie.match(/(?:^|; )_gcl_aw=([^;]+)/);
    if (c) { var p = c[1].split('.'); if (p.length > 2) { return { k: 'gclid', v: p.slice(2).join('.') }; } }
    return null;
  }
  var id = clickId(); if (!id) { return; }
  var n = 0, t = setInterval(function () {
    if (typeof window.clarity === 'function') {
      window.clarity('set', id.k, id.v);
      window.clarity('set', 'paid_click', 'google_ads');
      clearInterval(t);
    } else if (++n > 60) { clearInterval(t); }
  }, 500);
})();
