(function () {
  var root = document.querySelector('.vpa');
  if (!root) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // снег в первом экране и в блоке цен
  root.querySelectorAll('.snow').forEach(function (box) {
    if (reduce) return;
    for (var i = 0; i < 34; i++) {
      var s = document.createElement('i'), z = 3 + Math.random() * 6;
      s.style.left = (Math.random() * 100) + '%';
      s.style.width = s.style.height = z + 'px';
      s.style.opacity = (.35 + Math.random() * .5).toFixed(2);
      s.style.animationDuration = (9 + Math.random() * 12) + 's';
      s.style.animationDelay = (-Math.random() * 20) + 's';
      box.appendChild(s);
    }
  });

  // снежинки на «коробке» календаря
  var fl = document.getElementById('flakes');
  if (fl) {
    var ns = 'http://www.w3.org/2000/svg', html = '';
    fl.setAttribute('viewBox', '0 0 1000 700');
    fl.setAttribute('preserveAspectRatio', 'none');
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var k = 0; k < 46; k++) {
      var sz = 10 + rnd() * 22, c = rnd() < .5 ? '#134dbe' : '#ec83db';
      html += '<use href="#i-flake" x="' + (rnd() * 980) + '" y="' + (rnd() * 680) + '" width="' + sz + '" height="' + sz + '" color="' + c + '" opacity=".22"/>';
    }
    fl.innerHTML = html;
  }

  // бегущая лента: дублируем содержимое для бесшовного цикла
  var tape = document.getElementById('tape');
  if (tape) { var h = tape.innerHTML; tape.innerHTML = h + h + h + h; }

  // попап «полный доступ в клуб»
  var dlg = document.getElementById('dlg-club'), last = null;
  function open(e) { e.preventDefault(); last = e.currentTarget; dlg.hidden = false; document.body.style.overflow = 'hidden'; dlg.querySelector('.dlg__x').focus(); }
  function close() { dlg.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  root.querySelectorAll('[data-dlg="club"]').forEach(function (b) { b.addEventListener('click', open); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.dlg__x')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dlg.hidden) close(); });

  // заглушка 390 ₽
  root.querySelectorAll('[data-todo]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  // UTM со страницы — на ссылки клуба
  var qs = location.search.replace(/^\?/, '');
  if (/utm_/.test(qs)) root.querySelectorAll('a[href*="club.dimafivex.ru"]').forEach(function (a) {
    a.href += (a.href.indexOf('?') < 0 ? '?' : '&') + qs;
  });

  // появление блоков
  var els = root.querySelectorAll('.rv');
  if (/shot/.test(location.hash)) setTimeout(function () { document.documentElement.setAttribute('data-h', document.body.scrollHeight); }, 300);
  if (!('IntersectionObserver' in window) || reduce || /shot/.test(location.hash)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12 });
  els.forEach(function (el) { io.observe(el); });
})();
