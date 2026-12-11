// Маркер на скриншотах отзывов: салатовая подсветка главных фраз.
// Координаты в процентах от картинки: [left, top, width, height].
(function () {
  var MARKS = {
    'aniima-zayavki':        [[24.2, 10.4, 55, 7], [23.5, 79.3, 44, 7.5]],
    'aniima-pol-lyama':      [[23.3, 3.2, 51, 10.5], [26.2, 82.6, 42, 9.5]],
    'aniima-video-otzyv':    [[7.1, 66.3, 85.7, 13.6]],
    'aniima-video':          [[19.5, 18.5, 47.5, 22], [5.6, 46, 50.4, 22]],
    'aniima-storitell':      [[39.3, 34, 51, 19.5]],
    'aniima-molodec':        [[5.6, 26, 24, 15]],
    'aquablast-otzyv-1':     [[35, 32.5, 30, 11.5], [2.3, 46, 91, 12]],
    'aquablast-otzyv-2':     [[4.8, 48.5, 67, 5.4], [4.8, 82.2, 76, 6.6], [4.8, 89.6, 19.5, 6.6]],
    'aquablast-otzyv-3':     [[61.5, 44.4, 26, 10.6], [7.8, 57, 24.3, 10.6]],
    'aquablast-otzyv-4':     [[40.3, 46, 27, 5]],
    'aquablast-otzyv-5':     [[5.1, 58.9, 18, 12.6], [5.1, 79, 11.5, 12.6]],
    'aquablast-otzyv-6':     [[10.7, 80.5, 24, 17]],
    'aquablast-otzyv-7':     [[14.8, 33.6, 21, 17.6]],
    'aquablast-otzyv-8':     [[26, 61, 71, 14], [7, 77.7, 53, 14.6]],
    'bogemica-otzyv-1':      [[25.4, 36.5, 37, 13], [43.6, 50.6, 21.2, 13]],
    'bogemica-otzyv-2':      [[52.5, 35.2, 43, 12.5], [11.3, 48.9, 34.6, 12.5], [40.5, 61.4, 23, 12.5]],
    'bogemica-otzyv-3':      [[21.3, 55, 52.6, 10.7]],
    'bogemica-otzyv-4':      [[13.3, 18.5, 7.4, 3.6], [13.3, 22.5, 27, 3.6]],
    'bogemica-otzyv-5':      [[26.5, 13.7, 55, 6.3], [5.6, 46.3, 66, 6.3]],
    'bogemica-otzyv-7':      [[11.7, 4.6, 32, 8.5], [85.5, 13.8, 12.5, 8.5], [4.3, 23, 10, 8.5], [13.5, 53.8, 81, 8.5], [5.5, 77.7, 27.4, 8.5]],
    'zeus-kreativy-1':       [[44.5, 34.8, 31.3, 5.2], [13.4, 49.2, 30.5, 5.8]],
    'zeus-kreativy-1-short': [[41, 72.7, 41.5, 14.3]],
    'zeus-kreativy-2':       [[13.4, 70.8, 27, 8.4]],
    'zeus-kreativy-3':       [[64.8, 60.6, 18.8, 6.6], [4.7, 70.8, 52.5, 6.6]]
  };

  var css = document.createElement('style');
  css.textContent = '.mk{position:absolute;background:#c6ff3d;opacity:.6;mix-blend-mode:multiply;border-radius:3px;pointer-events:none;z-index:1}';
  document.head.appendChild(css);

  function keyOf(img) {
    var m = (img.getAttribute('src') || '').match(/reviews\/([\w-]+)\.webp/);
    return m && MARKS[m[1]] ? m[1] : null;
  }

  function place(img) {
    var boxes = img._mk, p = img.offsetParent;
    if (!boxes || !p) { if (boxes) boxes.forEach(function (b) { b.style.display = 'none'; }); return; }
    var x = img.offsetLeft, y = img.offsetTop, w = img.offsetWidth, h = img.offsetHeight;
    // offsetLeft/Top считаются от offsetParent; ставим маркеры в тот же контейнер
    MARKS[img._mkKey].forEach(function (r, i) {
      var b = boxes[i];
      if (b.parentNode !== p) p.appendChild(b);
      b.style.display = w ? 'block' : 'none';
      b.style.left = (x + r[0] / 100 * w) + 'px';
      b.style.top = (y + r[1] / 100 * h) + 'px';
      b.style.width = (r[2] / 100 * w) + 'px';
      b.style.height = (r[3] / 100 * h) + 'px';
    });
  }

  var imgs = [];
  function scan() {
    document.querySelectorAll('img').forEach(function (img) {
      if (img._mk) return;
      var k = keyOf(img);
      if (!k) return;
      img._mkKey = k;
      img._mk = MARKS[k].map(function () { var b = document.createElement('i'); b.className = 'mk'; return b; });
      if (getComputedStyle(img.parentElement).position === 'static') img.parentElement.style.position = 'relative';
      img.addEventListener('load', function () { place(img); });
      if (window.ResizeObserver) new ResizeObserver(function () { place(img); }).observe(img);
      imgs.push(img);
      place(img);
    });
  }
  function all() { imgs.forEach(place); }

  window.addEventListener('resize', all);
  window.addEventListener('load', function () { scan(); all(); });
  document.addEventListener('DOMContentLoaded', scan);
  // отзывы на главной и «Обо мне» дорисовываются скриптом и меняются по фильтру
  new MutationObserver(function () { scan(); all(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
