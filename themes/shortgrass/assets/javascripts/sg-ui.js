// Shortgrass UI: email links, theme switcher, ink picker.

// Email obfuscation: build the address from data attributes on click.
document.querySelectorAll('a[data-name][data-domain]').forEach(function (el) {
  el.style.cursor = 'pointer';
  el.addEventListener('click', function () {
    window.location.href = 'mailto:' + el.dataset.name + '@' + el.dataset.domain;
  });
});

// Theme switcher: cycle auto -> light -> dark and persist (head.html applies it before paint).
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.sg-theme');
  if (!btn) return;
  var order = ['auto', 'light', 'dark'];
  btn.addEventListener('click', function () {
    var cur = root.getAttribute('data-mode') || 'auto';
    var next = order[(order.indexOf(cur) + 1) % order.length];
    root.setAttribute('data-mode', next);
    if (next === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', next);
    btn.title = 'Theme: ' + next;
    try { localStorage.setItem('lm-theme-mode', next); } catch (e) {}
  });
})();

// Ink picker (colophon): swatches set data-accent on <html> and persist.
(function () {
  var root = document.documentElement;
  var swatches = document.querySelectorAll('.ba-swatch');
  if (!swatches.length) return;
  function mark() {
    var cur = root.getAttribute('data-accent') || 'default';
    swatches.forEach(function (el) {
      el.setAttribute('aria-pressed', el.dataset.accent === cur ? 'true' : 'false');
    });
  }
  swatches.forEach(function (el) {
    el.addEventListener('click', function () {
      if (el.dataset.accent === 'default') {
        root.removeAttribute('data-accent');
        try { localStorage.removeItem('ba-accent'); } catch (e) {}
      } else {
        root.setAttribute('data-accent', el.dataset.accent);
        try { localStorage.setItem('ba-accent', el.dataset.accent); } catch (e) {}
      }
      mark();
    });
  });
  mark();
})();
