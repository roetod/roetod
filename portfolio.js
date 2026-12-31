(function () {
  'use strict';
  var button = document.getElementById('lang');
  var items = document.querySelectorAll('[data-en]');
  items.forEach(function (el) { el.dataset.fa = el.textContent; });

  function setLanguage(lang) {
    var fa = lang === 'fa';
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.title = fa ? 'طاها | طراح سایت' : 'Taha | Web designer';
    items.forEach(function (el) { el.textContent = el.dataset[lang]; });
    button.textContent = fa ? 'English' : 'فارسی';
    try { localStorage.setItem('taha-lang', lang); } catch (e) {}
  }

  var saved = 'fa';
  try { if (localStorage.getItem('taha-lang') === 'en') saved = 'en'; } catch (e) {}
  button.hidden = false;
  button.addEventListener('click', function () {
    setLanguage(document.documentElement.lang === 'fa' ? 'en' : 'fa');
  });
  setLanguage(saved);
})();
