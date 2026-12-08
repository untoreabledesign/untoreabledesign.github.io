(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = window.CONTACT;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);

  // shared chrome
  document.body.insertAdjacentHTML('afterbegin',
    '<div class="curtain"></div><div class="cursor"></div>' +
    '<nav class="nav"><a class="logo" href="index.html">' + C.nick + '</a><ul>' +
    '<li><a href="index.html#cases">Кейсы</a></li><li><a href="works.html">Графический дизайн</a></li><li><a href="#contact">Контакты</a></li></ul></nav>');
  const foot = $('#contact');
  if (foot) foot.innerHTML =
    '<span style="font-size:13px;color:var(--mute);text-transform:uppercase;letter-spacing:.08em">Открыт к проектам</span><br>' +
    '<a class="big" href="https://t.me/' + C.tg + '" target="_blank" rel="noopener">Давайте<br>поговорим →</a>' +
    '<div class="grid"><div><span>Дизайнер</span>' + C.name + '</div><div><span>Город</span>Алматы</div>' +
    '<div><span>Телефон</span><a href="tel:' + C.tel + '">' + C.phone + '</a></div>' +
    '<div><span>Telegram</span><a href="https://t.me/' + C.tg + '" target="_blank" rel="noopener">@' + C.tg + '</a></div></div>';

  setTimeout(() => document.body.classList.add('ready'), 60);
  window.addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });

  // page transition on internal links
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('http')) return;
    const u = new URL(href, location.href);
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => (location.href = href), 520);
  });

  // cursor
  const cur = $('.cursor');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() {
    cx += (mx - cx) * .22; cy += (my - cy) * .22;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure')));

  // reveal
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  window.observeReveal = root => $$('.rv, .pages figure', root || document).forEach(el => io.observe(el));

  // lightbox
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<img alt=""><button class="x">Закрыть ✕</button><button class="p">←</button><button class="nx">→</button><div class="cnt"></div>';
  document.body.appendChild(lb);
  let list = [], idx = 0;
  const show = i => {
    idx = (i + list.length) % list.length;
    $('img', lb).src = list[idx];
    $('.cnt', lb).textContent = (idx + 1) + ' / ' + list.length;
  };
  window.openLightbox = (srcs, i) => { list = srcs; show(i); lb.classList.add('on'); };
  const close = () => lb.classList.remove('on');
  $('.x', lb).onclick = close;
  $('.p', lb).onclick = e => { e.stopPropagation(); show(idx - 1); };
  $('.nx', lb).onclick = e => { e.stopPropagation(); show(idx + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  window.$ = $; window.$$ = $$;
})();
