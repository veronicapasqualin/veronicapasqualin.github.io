/* Google Tag Manager (GA4 inside) with Consent Mode v2 and a simple cookie banner.
   Analytics cookies are only set after the visitor clicks "Accept". */
(function () {
  var GTM_ID = 'GTM-5ZLW83PC';
  var KEY = 'vp_cookie_consent'; // 'granted' | 'denied'

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}

  gtag('consent', 'default', {
    analytics_storage: stored === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  // Google Tag Manager container (GA4 G-JREBPWCZ4K is configured inside GTM)
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: value });
    var b = document.getElementById('vp-cookie-banner');
    if (b) b.remove();
  }

  function showBanner() {
    if (document.getElementById('vp-cookie-banner')) return;
    var lang = '';
    try { lang = localStorage.getItem('lang') || ''; } catch (e) {}
    var it = (lang || document.documentElement.lang || '').toLowerCase().indexOf('it') === 0;
    var b = document.createElement('div');
    b.id = 'vp-cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie consent');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:640px;margin:0 auto;' +
      'background:#1c1d2b;color:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 6px 24px rgba(0,0,0,.3);' +
      'font:14px/1.4 Arial,sans-serif;display:flex;flex-wrap:wrap;gap:10px;align-items:center;';
    var p = document.createElement('span');
    p.style.cssText = 'flex:1 1 260px;';
    p.textContent = it
      ? 'Uso cookie analitici per capire come i visitatori usano questo sito.'
      : 'I use analytics cookies to understand how visitors use this site.';
    b.appendChild(p);
    [['granted', it ? 'Accetta' : 'Accept'], ['denied', it ? 'Rifiuta' : 'Reject']].forEach(function (o) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = o[1];
      btn.style.cssText = 'cursor:pointer;border:1px solid #8d96ff;border-radius:8px;padding:8px 16px;font:inherit;' +
        'background:' + (o[0] === 'granted' ? '#8d96ff;color:#111;' : 'transparent;color:#fff;');
      btn.addEventListener('click', function () { save(o[0]); });
      b.appendChild(btn);
    });
    document.body.appendChild(b);
  }

  // Lets any page offer a "Cookie settings" link: <a href="#" onclick="vpCookieSettings();return false;">
  window.vpCookieSettings = showBanner;

  function init() {
    if (stored !== 'granted' && stored !== 'denied') showBanner();
    var footer = document.querySelector('footer');
    if (footer && !document.getElementById('vp-cookie-link')) {
      var a = document.createElement('a');
      a.id = 'vp-cookie-link';
      a.href = '#';
      a.textContent = 'Cookie settings';
      a.style.cssText = 'display:block;text-align:center;margin:8px 0 16px;font-size:12px;opacity:.8;';
      a.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
      // placed after the footer, because the EN/IT switch rewrites the footer text
      footer.insertAdjacentElement('afterend', a);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
