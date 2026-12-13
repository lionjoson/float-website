// Compatibility for older HTML cached before the product preview went live.
// The new page has no checkout and does not request this file.
(function () {
  'use strict';
  var section = document.getElementById('purchase');
  if (!section || !section.querySelector('[data-purchase-pending]')) return;
  section.querySelectorAll('a, [data-purchase-sandbox], [data-i18n="download_pending"]').forEach(function (node) {
    node.remove();
  });
  var preview = section.querySelector('[data-i18n="download_preview"]');
  if (preview) preview.parentElement.remove();
  document.querySelectorAll('nav a[href="#purchase"].btn, .hero-cta .btn-primary').forEach(function (link) {
    link.remove();
  });
  var install = document.getElementById('install');
  if (install) {
    var next = install.nextElementSibling;
    if (next && next.querySelector('[data-i18n="t098"]')) next.remove();
    install.remove();
  }
  var heading = document.getElementById('purchase-title');
  var message = section.querySelector('[data-purchase-pending]');
  function localize() {
    var copy = (window.FLOAT_SITE_TRANSLATIONS || {})[document.documentElement.lang];
    if (!copy || !heading) return;
    heading.textContent = copy.overseas_only ? copy.purchase_title : copy.purchase_nav;
    message.textContent = copy.purchase_pending;
  }
  localize();
  window.addEventListener('float:languagechange', localize);
})();
