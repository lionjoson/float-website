(function () {
  'use strict';
  var catalogs = window.FLOAT_SITE_TRANSLATIONS;
  if (!catalogs || !catalogs['zh-Hans']) return;
  var source = catalogs['zh-Hans'];
  var sourceKeys = {};
  Object.keys(source).forEach(function (key) { sourceKeys[source[key]] = key; });
  var select = document.getElementById('siteLanguage');
  if (!select) return;
  var current = 'zh-Hans';
  var description = document.querySelector('meta[name="description"]');
  var descriptionSource = description ? description.content : '';
  function translate(text) {
    var key = sourceKeys[text];
    return key ? (catalogs[current][key] || source[key]) : text;
  }
  function apply(language, remember) {
    if (!Object.prototype.hasOwnProperty.call(catalogs, language)) return false;
    current = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var key = element.getAttribute('data-i18n');
      var label = catalogs[language][key] || source[key];
      if (label) element.textContent = label;
    });
    ['aria-label', 'title'].forEach(function (attribute) {
      document.querySelectorAll('[data-i18n-' + attribute + ']').forEach(function (element) {
        var key = element.getAttribute('data-i18n-' + attribute);
        element.setAttribute(attribute, catalogs[language][key] || source[key]);
      });
    });
    var captionTranslation = document.getElementById('featureCaptionTranslation');
    if (captionTranslation) {
      captionTranslation.lang = language;
      captionTranslation.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
    if (description) description.content = translate(descriptionSource);
    select.value = language;
    if (remember) {
      try { window.localStorage.setItem('float.siteLanguage', language); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent('float:languagechange', {detail: {language: language}}));
    return true;
  }
  window.FloatI18n = {t: translate, setLanguage: function (language) { return apply(language, true); }};
  function preferredLanguage() {
    if (typeof navigator === 'undefined') return 'zh-Hans';
    var languages = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language];
    for (var i = 0; i < languages.length; i++) {
      if (!languages[i]) continue;
      var parts = languages[i].toLowerCase().split(/[-_]/);
      var code = parts[0];
      if (code === 'zh') {
        if (parts.indexOf('hans') >= 0) return 'zh-Hans';
        return parts.some(function (p) { return /^(hant|tw|hk|mo)$/.test(p); }) ? 'zh-Hant' : 'zh-Hans';
      }
      if (code === 'pt') return 'pt-BR';
      if (Object.prototype.hasOwnProperty.call(catalogs, code)) return code;
    }
    return 'en';
  }
  var initial = preferredLanguage();
  try {
    var stored = window.localStorage.getItem('float.siteLanguage');
    if (stored && Object.prototype.hasOwnProperty.call(catalogs, stored)) initial = stored;
  } catch (_) {}
  apply(initial, false);
  select.addEventListener('change', function () { apply(select.value, true); });
})();
