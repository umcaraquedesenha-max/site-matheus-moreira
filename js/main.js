(function () {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.querySelector('.nav__menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('menu-open', open);
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
      });
    });
  }

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = 300; // 10) nada passa de 400ms

  // 6) fundo escurecido atrás do menu mobile
  var scrim = document.createElement('div');
  scrim.className = 'menu-scrim';
  document.body.appendChild(scrim);
  scrim.addEventListener('click', function () {
    if (!menu) return;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });

  // 2) expandir o cartão com altura animada, uma dúvida por vez
  var faqWrap = document.querySelector('.faq');
  var faqs = document.querySelectorAll('.faq__item');
  function animateBody(d, opening) {
    var body = d.querySelector('.faq__body');
    d.classList.remove('is-anim'); void d.offsetWidth; d.classList.add('is-anim'); // 3) ícone com desfoque
    if (!body || reduce) { d.open = opening; return; }
    if (opening) d.open = true;
    var full = body.scrollHeight;
    body.animate(
      [{ height: (opening ? 0 : full) + 'px', opacity: opening ? 0 : 1 },
       { height: (opening ? full : 0) + 'px', opacity: opening ? 1 : 0 }],
      { duration: DUR, easing: 'cubic-bezier(.22,1,.36,1)' }
    ).onfinish = function () { if (!opening) d.open = false; syncOpen(); };
  }
  function syncOpen() {
    if (faqWrap) faqWrap.classList.toggle('has-open', !!document.querySelector('.faq__item[open]'));
  }
  faqs.forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function (e) {
      e.preventDefault();
      var opening = !d.open;
      if (opening) faqs.forEach(function (o) { if (o !== d && o.open) animateBody(o, false); });
      animateBody(d, opening);
      syncOpen();
    });
  });

  // 1) pulsar pra confirmar
  document.querySelectorAll('.btn, .wa-float').forEach(function (b) {
    b.addEventListener('click', function () {
      b.classList.remove('is-pulse'); void b.offsetWidth; b.classList.add('is-pulse');
      setTimeout(function () { b.classList.remove('is-pulse'); }, 400);
    });
  });

  // 5) revelar com máscara (uma vez só)
  var heads = document.querySelectorAll('.section .display');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target._head.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.2 });
    // observa o pai: o próprio título fica 100% recortado e nunca "intersecta"
    heads.forEach(function (h) {
      var box = h.parentElement; box._head = h;
      h.classList.add('mask-reveal'); io.observe(box);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
