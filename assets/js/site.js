(function () {
  var root = document.documentElement;

  // Modo oscuro / claro
  var toggle = document.querySelector('.theme');
  var meta = document.querySelector('meta[name="theme-color"]');
  function sync() {
    var light = root.dataset.theme === 'light';
    toggle.setAttribute('aria-label', light ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    meta.content = light ? '#f4f8f9' : '#0f2130';
  }
  toggle.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    sync();
  });
  sync();

  // Filtros de publicaciones
  var box = document.querySelector('.filters');
  if (!box) return;
  var buttons = box.querySelectorAll('[data-filter]');
  var search = box.querySelector('input');
  var count = box.querySelector('.count');
  var active = 'all';
  function plain(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  var pubs = Array.from(document.querySelectorAll('.pub'), function (el) {
    return { el: el, text: plain(el.textContent) };
  });
  function apply() {
    var q = plain(search.value.trim()), n = 0;
    pubs.forEach(function (p) {
      var ok = (active === 'all' || p.el.dataset[active]) && p.text.includes(q);
      p.el.hidden = !ok;
      if (ok) n++;
    });
    document.querySelectorAll('.year').forEach(function (y) {
      y.hidden = !y.querySelector('.pub:not([hidden])');
    });
    count.textContent = n === 0 ? 'Ninguna publicación coincide. Prueba con otra palabra o elige «Todas».'
      : n + (n === 1 ? ' publicación' : ' publicaciones');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      active = b.dataset.filter;
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      apply();
    });
  });
  search.addEventListener('input', apply);
  apply();
})();
