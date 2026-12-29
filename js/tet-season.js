(function () {
  // Keep the gentle seasonal snowfall effect without injecting the promotional banner.
  var layer = document.createElement('div');
  layer.className = 'snowfall-layer';
  layer.setAttribute('aria-hidden', 'true');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var count = reducedMotion ? 0 : (window.innerWidth < 600 ? 8 : 14);
  for (var i = 0; i < count; i++) {
    var flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = ((i * 37 + 11) % 100) + '%';
    flake.style.setProperty('--fall-duration', (13 + (i % 7) * 2) + 's');
    flake.style.setProperty('--fall-delay', (-((i * 3) % 19)) + 's');
    flake.style.setProperty('--sway', ((i % 2 ? 1 : -1) * (28 + (i % 4) * 9)) + 'px');
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
})();
