(function () {
  var campaign = document.createElement('aside');
  campaign.className = 'tet-campaign';
  campaign.setAttribute('aria-label', 'Ưu đãi Tết APEX Motors');
  campaign.innerHTML = '<div class="tet-campaign-copy"><span class="tet-campaign-kicker">APEX MOTORS · XUÂN ĐINH MÙI 2027</span><strong>Ưu đãi Tết tới 5% <sup>*</sup></strong><span class="tet-campaign-note">Chương trình minh họa · Mức áp dụng cần xác nhận khi liên hệ</span></div><a href="sanpham.html">XEM XE &amp; NHẬN TƯ VẤN <span aria-hidden="true">↗</span></a>';
  var header = document.querySelector('.dau-trang');
  if (header) header.insertAdjacentElement('afterend', campaign);

  var layer = document.createElement('div');
  layer.className = 'tet-blossoms';
  layer.setAttribute('aria-hidden', 'true');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var count = reducedMotion ? 0 : (window.innerWidth < 600 ? 8 : 14);
  for (var i = 0; i < count; i++) {
    var petal = document.createElement('span');
    petal.className = 'tet-petal';
    petal.style.left = ((i * 37 + 11) % 100) + '%';
    petal.style.setProperty('--fall-duration', (13 + (i % 7) * 2) + 's');
    petal.style.setProperty('--fall-delay', (-((i * 3) % 19)) + 's');
    petal.style.setProperty('--sway', ((i % 2 ? 1 : -1) * (28 + (i % 4) * 9)) + 'px');
    layer.appendChild(petal);
  }
  document.body.appendChild(layer);
})();
