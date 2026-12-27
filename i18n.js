// Browser locale boot: supports ?lang=zh-CN UI localization, ?lang=th-TH (Thai study + EN UI), and zero-network offline bundles.
(() => {
  const sp = new URLSearchParams(location.search);
  const rawLang = sp.get('ui') || sp.get('lang') || '';
  const lang = /^zh/i.test(rawLang) ? 'zh-CN' : 'en';
  document.documentElement.lang = lang;

  function bindTable(table) {
    function t(key, vars = {}) {
      if (!Object.hasOwn(table, key)) return key;
      return String(table[key]).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
    }
    for (const el of document.querySelectorAll('[data-i18n]')) {
      el.textContent = t(el.dataset.i18n);
    }
    for (const el of document.querySelectorAll('[data-i18n-label]')) {
      el.setAttribute('aria-label', t(el.dataset.i18nLabel));
    }
    return t;
  }

  if (window.EMBEDDED_LOCALES && window.EMBEDDED_LOCALES[lang]) {
    window.GAI18n = Promise.resolve(bindTable(window.EMBEDDED_LOCALES[lang]));
    return;
  }

  const scriptSrc = (document.currentScript && document.currentScript.src) || location.href;
  window.GAI18n = fetch(new URL(`i18n/${lang}.json`, scriptSrc))
    .then((r) => {
      if (!r.ok) throw new Error(`Cannot load locale ${lang}: HTTP ${r.status}`);
      return r.json();
    })
    .then(bindTable);
})();
