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
      element.textContent = catalogs[language][key] || source[key];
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
  var initial = 'zh-Hans';
  try {
    var stored = window.localStorage.getItem('float.siteLanguage');
    if (stored && Object.prototype.hasOwnProperty.call(catalogs, stored)) initial = stored;
  } catch (_) {}
  apply(initial, false);
  select.addEventListener('change', function () { apply(select.value, true); });
})();
