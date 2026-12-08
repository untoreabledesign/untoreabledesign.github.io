(function () {
  const intro = document.getElementById('intro'), stage = intro.querySelector('.stage');
  const photo = intro.querySelector('.photo'), copy = intro.querySelector('.intro-copy'), hint = intro.querySelector('.hint');
  const AR = 964 / 1139; // photo width / height
  let full, end, mx = 0, my = 0, cmx = 0, cmy = 0;

  function layout() {
    const vw = innerWidth, vh = innerHeight;
    // start: cover the viewport, face kept in upper third
    const w = Math.max(vw, vh * AR), h = w / AR;
    full = { w, h, x: (vw - w) / 2, y: Math.min(0, (vh - h) * .32) };
    photo.style.width = w + 'px'; photo.style.height = h + 'px';
    // end: card top-right on desktop, centred on top on mobile
    const mobile = vw < 820;
    const ew = mobile ? Math.min(vw * .62, 320) : Math.min(vw * .3, 440);
    end = { w: ew, x: mobile ? (vw - ew) / 2 : vw - ew - Math.max(20, Math.min(vw * .04, 64)), y: mobile ? 80 : Math.max(84, Math.min(vh * .09, 110)) };
  }

  const ease = t => 1 - Math.pow(1 - t, 3);
  function frame() {
    const r = intro.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (intro.offsetHeight - innerHeight)));
    const e = ease(Math.min(1, p / .75));
    cmx += (mx - cmx) * .08; cmy += (my - cmy) * .08;
    const s = 1 + (end.w / full.w - 1) * e;
    const par = (1 - e) * 18;
    const x = full.x + (end.x - full.x) * e - cmx * par;
    const y = full.y + (end.y - full.y) * e - cmy * par;
    photo.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    const c = Math.min(1, Math.max(0, (p - .45) / .4));
    copy.style.opacity = c; copy.style.transform = `translateY(${(1 - c) * 30}px)`;
    hint.style.opacity = p > .05 ? 0 : 1;
    requestAnimationFrame(frame);
  }
  addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  addEventListener('resize', layout);
  layout(); frame();

  // nick decodes letter by letter, then glitches now and then
  const word = 'untoreable', pool = '#%&/[]<>=+*?01ABXZ_';
  const box = intro.querySelector('.barname');
  box.innerHTML = word.split('').map(() => '<span class="sc"></span>').join('');
  const spans = [...box.children];
  function scramble(idx, dur, done) {
    const t0 = performance.now();
    (function tick(t) {
      let all = true;
      idx.forEach((i, k) => {
        const reveal = t - t0 > dur * (k + 1) / idx.length;
        spans[i].textContent = reveal ? word[i] : pool[Math.random() * pool.length | 0];
        spans[i].classList.toggle('sc', !reveal);
        if (!reveal) all = false;
      });
      all ? done && done() : requestAnimationFrame(tick);
    })(t0);
  }
  setTimeout(() => scramble([...word].map((_, i) => i), 1500, () => {
    setInterval(() => {
      const i = Math.random() * word.length | 0, j = (i + 3 + (Math.random() * 4 | 0)) % word.length;
      scramble([i, j], 380);
    }, 3200);
  }), 1500);
})();
