// Per-brand animated hero art. Each entry returns markup for .art; styles live in HERO_CSS.
window.HERO = {
  dextra() {
    // 9x9 mark: cyan where Manhattan distance from centre > 3, amber core in the middle
    let cells = '';
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      const d = Math.abs(r - 4) + Math.abs(c - 4);
      if (d > 0 && d <= 3) continue;
      const rx = (Math.random() * 2 - 1) * 46, ry = (Math.random() * 2 - 1) * 30;
      cells += `<i class="${d === 0 ? 'core' : ''}" style="grid-area:${r + 1}/${c + 1};--rx:${rx.toFixed(1)}vw;--ry:${ry.toFixed(1)}vh;--dl:${(d === 0 ? 2.1 : .3 + Math.random() * .9).toFixed(2)}s"></i>`;
    }
    const route = 'M-20 760 H260 V620 H520 V700 H860 V470 H1120 V330 H1380 V150 H1640';
    return `<div class="d-grid"></div>
      <svg class="d-route" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path class="d-path" d="${route}"/><circle class="d-dot" r="9" style="offset-path:path('${route}')"/></svg>
      <div class="d-lvl">// LEVEL 01 &nbsp;/&nbsp; ORDER FROM CHAOS</div>
      <div class="d-logo"><div class="d-mark">${cells}</div><span class="d-word">dextra</span></div>
      <div class="d-start">PRESS START ▸</div>`;
  },
  tamyr() {
    // root pattern: vertical waves whose neighbours cross, like the brandbook pattern
    let p = '';
    const W = 1600, H = 900, cols = 22, step = W / cols;
    for (let i = 0; i <= cols; i++) {
      const x = i * step, a = step * .55, s = i % 2 ? 1 : -1;
      let d = `M${x} -20`;
      for (let y = -20; y < H + 40; y += 150) d += ` C${x + s * a} ${y + 40} ${x + s * a} ${y + 110} ${x} ${y + 150}`;
      p += `<path d="${d}" style="animation-delay:${(Math.abs(i - cols / 2) * .09).toFixed(2)}s"/>`;
    }
    return `<svg class="t-roots" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${p}</svg>
      <div class="t-vign"></div>
      <div class="t-name"><span>TAMYR</span><em>Contemporary Kazakh cuisine</em></div>`;
  },
  beyne() {
    const n = 9;
    let s = '';
    for (let i = 0; i < n; i++) {
      const top = (i * 100 / n).toFixed(3), bot = (100 - (i + 1) * 100 / n).toFixed(3);
      s += `<div class="b-strip" style="clip-path:inset(${top}% 0 ${bot}% 0);--i:${i};--d:${i % 2 ? 1 : -1}">BEYNE</div>`;
    }
    return `<div class="b-word">${s}</div><div class="b-lbl">Optical shift — Look again.</div>`;
  },
  tynys() {
    return `<div class="y-fog f1"></div><div class="y-fog f2"></div>
      <div class="y-rings"><i></i><i></i><i></i></div>
      <div class="y-mark">
        <svg viewBox="-60 -80 120 160"><path d="M-44 -66 L0 -14 L44 -66 M0 -14 V14 M-44 66 L0 14 L44 66"/></svg>
        <span>TYNYS</span><em>The art of breathing</em>
      </div>`;
  },
  uzilis() {
    const letters = 'ÜZILIS'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
    let bars = '';
    for (let i = 0; i < 14; i++) bars += `<i style="--i:${i}"></i>`;
    return `<div class="u-sun"><svg class="u-cup" viewBox="-60 -80 120 160"><g fill="none" stroke="#2448FF" stroke-width="6" stroke-linecap="round"><ellipse rx="44" ry="62" fill="#FFF2DA" transform="rotate(-14)"/><path d="M8 -58 C-14 -30 18 -8 -2 18 C-16 36 -4 50 -10 60"/><path d="M-30 -10 q6 -7 12 0 M8 -16 q6 -7 12 0"/><path d="M-22 8 q12 12 26 0"/></g></svg></div>
      <div class="u-word">${letters}</div>
      <div class="u-bars">${bars}</div>
      <div class="u-say">Sip happens.</div>`;
  },
  zerde() {
    return `<div class="z-glow"></div><div class="z-glass"></div>
      <div class="z-focus"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><b></b></div>
      <div class="z-word">zerde</div>`;
  }
};

window.HERO_CSS = `
.art{--mx:0;--my:0}
/* Dextra */
.d-grid{position:absolute;inset:-40px;background-image:linear-gradient(rgba(0,229,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.07) 1px,transparent 1px);background-size:40px 40px;transform:translate(calc(var(--mx)*-20px),calc(var(--my)*-20px))}
.d-route{position:absolute;inset:0;width:100%;height:100%}
.d-path{fill:none;stroke:#00E5FF;stroke-width:3;stroke-dasharray:3200;stroke-dashoffset:3200;filter:drop-shadow(0 0 6px #00E5FF);animation:tdraw 3.2s steps(40) forwards .3s}
.d-dot{fill:#FFB800;filter:drop-shadow(0 0 10px #FFB800);offset-distance:0%;offset-rotate:0deg;animation:dmove 3.2s steps(40) forwards .3s,blink 1s steps(1) infinite 3.5s}
@keyframes dmove{to{offset-distance:100%}}
@keyframes blink{50%{opacity:.2}}
.d-lvl{position:absolute;left:var(--pad);top:96px;font:22px 'VT323',ui-monospace,monospace;letter-spacing:.06em;color:#00E5FF}
.d-logo{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:clamp(18px,2.4vw,40px)}
.d-mark{display:grid;grid-template:repeat(9,1fr)/repeat(9,1fr);gap:clamp(2px,.3vw,5px);width:clamp(120px,15vw,240px);aspect-ratio:1}
.d-mark i{background:#00E5FF;opacity:0;transform:translate(var(--rx),var(--ry)) rotate(90deg);animation:dfly 1.1s steps(8) forwards var(--dl)}
.d-mark i.core{background:#FFB800;box-shadow:0 0 24px #FFB800;transform:scale(0);animation:dcore .5s steps(4) forwards var(--dl)}
@keyframes dfly{to{opacity:1;transform:none}}
@keyframes dcore{to{opacity:1;transform:none}}
.d-word{font:700 clamp(64px,10vw,170px)/1 'Space Grotesk',var(--sans);letter-spacing:-.04em;color:#E6EAF2;opacity:0;animation:up 1s cubic-bezier(.22,1,.36,1) forwards 2.4s}
.d-start{position:absolute;left:0;right:0;top:calc(42% + clamp(90px,10vw,160px));text-align:center;font:clamp(24px,2.2vw,34px) 'VT323',ui-monospace,monospace;letter-spacing:.12em;color:#FFD400;visibility:hidden;animation:dvis 0s forwards 2.9s,blink 1.1s steps(1) infinite 2.9s}
@keyframes dvis{to{visibility:visible}}
/* Tamyr */
.t-roots{position:absolute;inset:0;width:100%;height:100%;opacity:.55;transform:translate(calc(var(--mx)*-14px),calc(var(--my)*-10px))}
.t-roots path{fill:none;stroke:#B9AA90;stroke-width:1;stroke-dasharray:1400;stroke-dashoffset:1400;animation:tdraw 3.6s cubic-bezier(.65,0,.35,1) forwards .4s}
@keyframes tdraw{to{stroke-dashoffset:0}}
.t-vign{position:absolute;inset:0;background:radial-gradient(ellipse 50% 45% at 50% 45%,#242820 30%,transparent 75%)}
.t-name{position:absolute;left:0;right:0;top:40%;transform:translateY(-50%);text-align:center;font-family:'Noto Serif',Georgia,serif}
.t-name span{display:block;font-size:clamp(64px,12vw,200px);letter-spacing:.6em;margin-right:-.6em;opacity:0;animation:ttrack 2.6s cubic-bezier(.22,1,.36,1) forwards .6s}
.t-name em{display:block;font-style:normal;font-family:var(--sans);font-size:13px;letter-spacing:.3em;text-transform:uppercase;opacity:0;animation:fade 1.4s forwards 2s}
@keyframes ttrack{to{letter-spacing:.08em;margin-right:-.08em;opacity:1}}
@keyframes fade{to{opacity:.65}}
/* Beyne */
.b-word{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:max-content}
.b-strip{font:900 clamp(120px,25vw,440px)/.8 var(--sans);letter-spacing:-.06em;color:#F4F3EE;white-space:nowrap;transform:translateX(calc(var(--d)*var(--off,0px)));animation:bshift 5s cubic-bezier(.7,0,.3,1) infinite;animation-delay:calc(var(--i)*.04s)}
.b-strip+.b-strip{position:absolute;inset:0}
@keyframes bshift{0%,38%,100%{transform:translateX(calc(var(--d)*(var(--mx)*40px)))}50%,88%{transform:translateX(calc(var(--d)*(6vw + var(--mx)*40px)))}}
.b-lbl{position:absolute;left:var(--pad);top:96px;font:500 13px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.04em;text-transform:uppercase}
/* Tynys */
.y-fog{position:absolute;border-radius:50%;filter:blur(60px);opacity:.75}
.y-fog.f1{width:60vw;height:60vw;left:-15vw;top:-20vw;background:#C6D3DC;animation:drift 16s ease-in-out infinite alternate}
.y-fog.f2{width:50vw;height:50vw;right:-12vw;bottom:-25vw;background:#8C9EA8;opacity:.35;animation:drift 20s ease-in-out infinite alternate-reverse}
@keyframes drift{to{transform:translate(8vw,6vw) scale(1.15)}}
.y-rings{position:absolute;left:50%;top:42%}
.y-rings i{position:absolute;left:0;top:0;width:200px;height:200px;margin:-100px;border:1px solid #243B48;border-radius:50%;opacity:0;animation:ring 8s ease-out infinite}
.y-rings i:nth-child(2){animation-delay:2.66s}.y-rings i:nth-child(3){animation-delay:5.33s}
@keyframes ring{0%{transform:scale(.6);opacity:0}15%{opacity:.25}100%{transform:scale(5);opacity:0}}
.y-mark{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);text-align:center;font-family:'Cormorant Garamond',Georgia,serif}
.y-mark svg{width:clamp(70px,8vw,120px);margin:0 auto 18px;overflow:visible;animation:breathe 8s ease-in-out infinite}
.y-mark path{fill:none;stroke:#243B48;stroke-width:5;stroke-linecap:square;stroke-dasharray:400;stroke-dashoffset:400;animation:tdraw 2.4s cubic-bezier(.65,0,.35,1) forwards .5s}
@keyframes breathe{0%,100%{transform:scale(1);filter:blur(0)}50%{transform:scale(1.08);filter:blur(.3px)}}
.y-mark span{display:block;font-size:clamp(56px,9vw,150px);font-weight:500;letter-spacing:.14em;margin-right:-.14em;line-height:1;opacity:0;filter:blur(14px);animation:clear 2.6s ease forwards 1.2s}
.y-mark em{display:block;font-style:normal;font-family:var(--sans);font-weight:300;font-size:13px;letter-spacing:.32em;text-transform:uppercase;margin-top:16px;opacity:0;animation:fade 2s forwards 2.4s}
@keyframes clear{to{opacity:1;filter:blur(0)}}
/* Uzilis */
.u-sun{position:absolute;right:8vw;top:16%;width:clamp(200px,30vw,460px);aspect-ratio:1;border-radius:50%;background:#FF7433;transform:translate(calc(var(--mx)*20px),calc(var(--my)*20px));animation:pop 1s cubic-bezier(.34,1.56,.64,1) both .2s}
.u-cup{position:absolute;left:25%;top:18%;width:50%;height:64%;overflow:visible;animation:wob 3s ease-in-out infinite}
@keyframes pop{from{transform:scale(0)}}
@keyframes wob{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg) translateY(-8px)}}
.u-word{position:absolute;left:var(--pad);top:24%;font:700 clamp(90px,17vw,300px)/.9 'Fredoka','Nunito',var(--sans);color:#2448FF;letter-spacing:-.02em;display:flex}
.u-word span{display:inline-block;animation:bounce 1s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(.35s + var(--i)*.08s)}
.u-word span:hover{animation:jig .6s}
@keyframes bounce{from{transform:translateY(120%) rotate(12deg);opacity:0}}
@keyframes jig{50%{transform:translateY(-18%) rotate(-8deg)}}
.u-bars{position:absolute;left:var(--pad);top:62%;display:flex;gap:10px;height:80px;align-items:flex-end}
.u-bars i{width:12px;height:100%;background:#2448FF;border-radius:6px;transform-origin:bottom;animation:eq 1.6s ease-in-out infinite;animation-delay:calc(var(--i)*-.12s)}
@keyframes eq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
.u-say{position:absolute;right:calc(8vw + 10px);top:calc(16% + clamp(200px,30vw,460px) + 10px);font:700 22px 'Fredoka',var(--sans);color:#FF7433;transform:rotate(-6deg)}
/* Zerde */
.z-glow{position:absolute;left:50%;top:42%;width:70vmax;height:70vmax;margin:-35vmax;border-radius:50%;background:conic-gradient(from 0deg,#5B3DF5,#A78BFA,#C9D7FF,#5B3DF5);filter:blur(120px);opacity:.35;animation:spin 18s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.z-glass{position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 80px,rgba(201,215,255,.05) 80px 82px);transform:translateX(calc(var(--mx)*-30px))}
.z-focus{position:absolute;left:50%;top:40%;width:clamp(110px,12vw,170px);aspect-ratio:1;transform:translate(-50%,-50%)}
.z-focus i{position:absolute;width:30%;height:30%;border:clamp(7px,.8vw,11px) solid #A78BFA;animation:conv 2s cubic-bezier(.16,1,.3,1) both .4s}
.z-focus .c1{left:0;top:0;border-right:0;border-bottom:0;--tx:-40vw;--ty:-30vh}
.z-focus .c2{right:0;top:0;border-left:0;border-bottom:0;--tx:40vw;--ty:-30vh}
.z-focus .c3{left:0;bottom:0;border-right:0;border-top:0;--tx:-40vw;--ty:30vh}
.z-focus .c4{right:0;bottom:0;border-left:0;border-top:0;--tx:40vw;--ty:30vh}
@keyframes conv{from{transform:translate(var(--tx),var(--ty));opacity:0}}
.z-focus b{position:absolute;left:50%;top:50%;width:18%;aspect-ratio:1;background:#F5F4FA;transform:translate(-50%,-50%) rotate(45deg) scale(0);animation:dot .8s cubic-bezier(.34,1.56,.64,1) forwards 2s;box-shadow:0 0 40px #A78BFA}
@keyframes dot{to{transform:translate(-50%,-50%) rotate(45deg) scale(1)}}
.z-word{position:absolute;left:0;right:0;top:calc(40% + clamp(80px,9vw,130px));text-align:center;font:400 clamp(48px,6vw,96px) var(--sans);letter-spacing:-.03em;opacity:0;animation:up 1.2s cubic-bezier(.22,1,.36,1) forwards 2.3s}
@keyframes up{from{transform:translateY(30px)}to{opacity:1;transform:none}}
`;
