// Общее для всех страниц: меню-«бургер» на телефоне и планшете.
(function () {
  var nav = document.querySelector('nav');
  var links = nav && nav.querySelector('.links');
  if (!links) return;

  var css = document.createElement('style');
  css.textContent =
    '.burger{display:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.2);' +
    'background:rgba(15,15,15,.6);cursor:pointer;place-items:center;padding:0;margin-left:10px}' +
    '.burger i,.burger i::before,.burger i::after{display:block;width:18px;height:2px;background:#f1f1ee;border-radius:2px;position:relative;transition:.25s}' +
    '.burger i::before,.burger i::after{content:"";position:absolute;left:0}' +
    '.burger i::before{top:-6px}.burger i::after{top:6px}' +
    'nav.open .burger i{background:transparent}nav.open .burger i::before{top:0;transform:rotate(45deg)}nav.open .burger i::after{top:0;transform:rotate(-45deg)}' +
    '.nav-right{display:flex;align-items:center}' +
    '@media (max-width:1080px){.burger{display:grid}nav .links{display:none}' +
    'nav.open .links{display:flex!important;flex-direction:column;gap:0;position:fixed;top:0;left:0;right:0;padding:88px 24px 28px;' +
    'background:rgba(11,12,12,.97);border-bottom:1px solid rgba(255,255,255,.1);z-index:-1;font-size:16px}' +
    'nav.open .links a{padding:16px 0;border-bottom:1px solid rgba(255,255,255,.08);color:#f1f1ee}}' +
    '@media (min-width:1081px){nav .links{display:flex!important}}';
  document.head.appendChild(css);

  var cta = nav.querySelector('.cta');
  var right = document.createElement('div');
  right.className = 'nav-right';
  var btn = document.createElement('button');
  btn.className = 'burger';
  btn.setAttribute('aria-label', 'Меню');
  btn.innerHTML = '<i></i>';
  if (cta) { cta.parentNode.insertBefore(right, cta); right.appendChild(cta); } else nav.appendChild(right);
  right.appendChild(btn);

  btn.addEventListener('click', function () { nav.classList.toggle('open'); });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });
})();
