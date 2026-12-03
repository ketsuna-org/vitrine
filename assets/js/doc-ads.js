/* AdSense on documentation pages. Loaded only when ads are enabled in _config.yml.
   Order: consent known (Google CMP, see _includes/analytics_consent.html) -> page loaded and idle ->
   ad script -> units shown, each one requested when it comes near the screen.
   If the CMP or the ad script is blocked, the units stay hidden and nothing else changes. */
(function () {
  'use strict';
  var article = document.querySelector('[data-document-article]');
  if (!article || typeof window.bcAdsConsent !== 'function') return;

  function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }

  /* In-article unit: only where the right rail is hidden (phones, tablets, small laptops), on pages long
     enough, below the first screen, never between a heading and its text, and away from the end unit. */
  function placeInArticle() {
    var tpl = document.getElementById('doc-ad-inline');
    var body = article.querySelector('.markdown-body');
    var rail = document.querySelector('.docs-toc-rail');
    if (!tpl || !tpl.content || !tpl.content.firstElementChild || !body || (rail && visible(rail))) return;
    var fold = window.innerHeight * 1.25;
    var end = body.getBoundingClientRect().bottom + window.scrollY;
    var kids = body.children;
    for (var i = 1; i < kids.length; i++) {
      var top = kids[i].getBoundingClientRect().top + window.scrollY;
      if (top < fold) continue;
      if (end - top < 500) return;
      if (/^H[1-6]$/.test(kids[i - 1].tagName)) continue;
      body.insertBefore(tpl.content.firstElementChild.cloneNode(true), kids[i]);
      return;
    }
  }

  function request(unit) {
    var ins = unit.querySelector('ins.adsbygoogle');
    if (!ins || ins.dataset.requested) return;
    ins.dataset.requested = '1';
    var place = unit.getAttribute('data-doc-ad');
    var format = 'rectangle';
    if (place === 'rail') format = window.innerHeight >= 880 ? 'vertical' : 'rectangle';
    else if (place === 'article_end' && unit.clientWidth >= 728) format = 'horizontal';
    ins.setAttribute('data-ad-format', format);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  function show() {
    placeInArticle();
    var units = [].slice.call(document.querySelectorAll('[data-doc-ad]'));
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); request(en.target); } });
    }, { rootMargin: '600px 0px' }) : null;
    units.forEach(function (unit) {
      var rail = unit.closest('.docs-toc-rail');
      if (rail && !visible(rail)) return; // hidden rail: no request for an invisible unit
      unit.hidden = false;
      if (rail) rail.classList.add('docs-toc-rail--ad');
      if (io) io.observe(unit); else request(unit);
    });
  }

  function loadScript() {
    var ins = document.querySelector('ins.adsbygoogle[data-ad-client]');
    var tpl = document.getElementById('doc-ad-inline');
    if (!ins && tpl && tpl.content) ins = tpl.content.querySelector('ins[data-ad-client]');
    var client = ins ? ins.getAttribute('data-ad-client') : '';
    if (!client) return;
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    s.onload = show;
    document.head.appendChild(s);
  }

  function whenIdle(fn) {
    var run = function () { if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 2000 }); else setTimeout(fn, 200); };
    if (document.readyState === 'complete') run(); else window.addEventListener('load', run, { once: true });
  }

  window.bcAdsConsent(function () { whenIdle(loadScript); });
})();
