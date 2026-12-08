/* =====================================================================
   O'YINLAR KLUBI (Game Club): ikki kishilik o'yinlar, bitta qurilmada
   window.GameClub.open({ p1: 'Ism', p2: 'Ism' }) bilan ochiladi
   ===================================================================== */
(() => {
  'use strict';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
  // O'yin ichidagi tasodif: onlaynda ikkala telefonda bir xil urug'dan (seed) chiqadi
  const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let RND = Math.random;
  const shuffle = (a, rng) => { const r = rng || RND; for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo'sh */ } };

  /* ---------- Ko'rinish (CSS) ---------- */
  const style = el('style');
  style.textContent = `
.gc{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:calc(env(safe-area-inset-top) + 8px) 8px calc(env(safe-area-inset-bottom) + 8px);background:rgba(8,6,24,.74);opacity:0;pointer-events:none;transition:opacity .3s}
.gc.on{opacity:1;pointer-events:auto}
.gcbox{position:relative;width:min(880px,100%);height:100%;display:flex;flex-direction:column;background:#151130;border:1px solid rgba(255,255,255,.14);border-radius:24px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.gch{display:flex;align-items:center;gap:8px;padding:10px 10px 10px 12px;border-bottom:1px solid rgba(255,255,255,.12)}
.gch h2{flex:1;min-width:0;font:700 19px/1.2 Comfortaa,sans-serif;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gci{width:44px;height:44px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.09);color:inherit;cursor:pointer;display:grid;place-items:center}
.gci svg{width:18px;height:18px}
.gci.gcc{position:relative;width:auto;padding:0 14px 0 12px;border-radius:999px;gap:6px;display:flex;align-items:center;font-weight:700;font-size:14px}
.gci.gcc b{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#ff8fa3;color:#2b0f1b;font-size:11.5px;line-height:20px;text-align:center}
.gcline{display:flex;align-items:center;gap:8px;width:100%;min-height:38px;padding:6px 14px;border:0;border-bottom:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);color:inherit;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}
.gcline.new{background:rgba(255,143,163,.14)}
.gcline svg.ic{width:16px;height:16px;flex:none;opacity:.7}
.gcline b{flex:none;font-weight:700}
.gcline span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#ddd8f5}
.gcline.typ span{color:#8fe3a6}
.gcline i{flex:none;display:inline-flex;color:rgba(255,255,255,.55)}.gcline i.read{color:#7fd8ff}.gcline i svg{width:17px;height:12px}.gcline i.pend svg{width:12px}
.gc.hasline{--bs:min(92vw,calc(100vh - 290px),520px)}
.gcp{display:flex;gap:8px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.1)}
.pl{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:14px;background:rgba(255,255,255,.05);border:2px solid transparent;font-weight:700;font-size:14px;transition:border-color .2s,background .2s}
.pl.turn{border-color:var(--pc);background:rgba(255,255,255,.1)}
.pl i{flex:none;width:14px;height:14px;border-radius:50%;background:var(--pc)}
.pl span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pl b{margin-left:auto;font:700 18px Comfortaa,sans-serif}
.gcbody{position:relative;flex:1;min-height:0;overflow:auto;padding:14px 12px 18px;display:flex;flex-direction:column;align-items:center}
.gcmsg{min-height:22px;text-align:center;font-size:14.5px;color:#c9c3e6;margin:2px 0 10px}
.gcrow{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}
.gb{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;font-weight:700;font-size:14px;cursor:pointer}
.gb.pri{background:#ff8fa3;border-color:#ff8fa3;color:#2b0f1b}
.gclist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;width:100%}
.gcard{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02));color:inherit;text-align:left;cursor:pointer;transition:transform .15s,border-color .15s}
.gcard:hover{transform:translateY(-2px);border-color:rgba(255,143,163,.6)}
.gcard svg{width:46px;height:46px}
.gcard b{font:700 15px/1.2 Comfortaa,sans-serif}
.gcard span{font-size:12.5px;color:#c9c3e6;line-height:1.35}
.gcard em{position:absolute;top:10px;right:12px;font-style:normal;font-size:12px;color:#c9c3e6}
.ban{position:absolute;inset:0;z-index:5;display:grid;place-items:center;background:rgba(10,8,30,.72);padding:20px;animation:gcf .3s}
@keyframes gcf{from{opacity:0}}
.ban>div{max-width:340px;text-align:center;padding:24px 22px;border-radius:22px;background:#221d44;border:1px solid rgba(255,255,255,.14)}
.ban h3{font:700 24px/1.2 Comfortaa,sans-serif;margin:0 0 8px}
.ban p{margin:0;color:#c9c3e6}
.bd{--n:3;display:grid;grid-template-columns:repeat(var(--n),1fr);width:var(--bs);aspect-ratio:var(--ar,1);touch-action:manipulation;user-select:none;-webkit-user-select:none}
.bd>button{border:0;padding:0;margin:0;background:none;color:inherit;cursor:pointer;display:grid;place-items:center;position:relative}
.gc{--bs:min(92vw,calc(100vh - 250px),520px)}
.ttt{gap:8px}
.ttt>button{background:rgba(255,255,255,.07);border-radius:16px}
.ttt>button.w{background:rgba(255,143,163,.22)}
.ttt svg{width:62%;height:62%}
.c4{--n:7;--ar:7/6;background:#2c4fa3;border-radius:16px;padding:6px;gap:5px;box-sizing:border-box}
.c4>button{background:#151130;border-radius:50%;overflow:hidden}
.c4 i{position:absolute;inset:6%;border-radius:50%;animation:drop .35s ease-in}
.c4>button.w i{box-shadow:0 0 0 4px #fff}
@keyframes drop{from{transform:translateY(-380%)}}
.gm{--n:15;background:#d9a85b;border-radius:10px;padding:2%;box-sizing:border-box;background-image:linear-gradient(rgba(60,35,10,.55) 1px,transparent 1px),linear-gradient(90deg,rgba(60,35,10,.55) 1px,transparent 1px);background-size:calc(96%/15) calc(96%/15);background-position:calc(2% + 96%/30) calc(2% + 96%/30)}
.gm i,.rv i,.ck i{position:absolute;inset:9%;border-radius:50%;box-shadow:inset -3px -4px 0 rgba(0,0,0,.25)}
.gm>button.last i{outline:2px solid #fff;outline-offset:1px}
.gm>button.w i{box-shadow:0 0 0 3px #fff}
.sq{--n:8;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.sq>button.l{background:#f0d9b5}.sq>button.d{background:#b58863}
.sq.ck>button.l{background:#f3e3c3}.sq.ck>button.d{background:#6b4630}
.sq>button.sel{box-shadow:inset 0 0 0 4px #ffd36b}
.sq>button.mv::after{content:"";position:absolute;width:30%;height:30%;border-radius:50%;background:rgba(40,160,90,.75)}
.sq>button.cap::after{content:"";position:absolute;inset:6%;border-radius:50%;border:4px solid rgba(40,160,90,.85)}
.sq>button.last{box-shadow:inset 0 0 0 100px rgba(255,214,90,.28)}
.sq>button.chk{box-shadow:inset 0 0 18px 6px rgba(230,40,60,.9)}
.sq>button small{position:absolute;font-size:9px;font-weight:700;opacity:.65;color:#2b2346}
.sq>button small.f{right:3px;bottom:1px}.sq>button small.r{left:3px;top:1px}
.pc{font-size:calc(var(--bs)/8*.78);line-height:1;pointer-events:none}
.pc.w{color:#fffaf2;text-shadow:0 0 2px #2b2346,0 0 1px #2b2346,1px 1px 0 #2b2346,-1px -1px 0 #2b2346}
.pc.b{color:#2b2346;text-shadow:0 0 2px #fff6,0 1px 0 #fff4}
.ck i.k::after{content:"";position:absolute;inset:28%;border-radius:50%;border:3px solid #ffd36b}
.ck i.dead{opacity:.35}
.sq.flip{transform:rotate(180deg)}.sq.flip .pc{transform:rotate(180deg)}.sq.flip small{display:none}
.rv{background:#2f7a4f;border-radius:10px;gap:2px;padding:4px;box-sizing:border-box}
.rv>button{background:#3b8f5e;border-radius:3px}
.rv>button.mv::after{content:"";width:22%;height:22%;border-radius:50%;background:rgba(255,255,255,.35)}
.prom{display:flex;gap:8px;margin-top:10px}.prom button{font-size:32px;width:56px;height:56px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);cursor:pointer}
.db{width:var(--bs);aspect-ratio:1;touch-action:manipulation}
.db line.h{stroke:transparent;stroke-width:7;cursor:pointer;pointer-events:stroke}
.mem{--n:5;--ar:5/4;gap:8px}
.mem>button{perspective:600px}
.mem .cd{position:absolute;inset:0;transition:transform .35s;transform-style:preserve-3d}
.mem .on .cd{transform:rotateY(180deg)}
.mem .fr,.mem .bk{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center}
.mem .bk{background:linear-gradient(135deg,#3b2a7a,#7656ad);border:2px solid rgba(255,255,255,.2)}
.mem .bk::after{content:"";width:34%;height:34%;border-radius:50%;border:2px solid rgba(255,255,255,.35)}
.mem .fr{background:#fffaf2;transform:rotateY(180deg)}
.mem .fr svg{width:70%;height:70%}
.mem .got .fr{box-shadow:0 0 0 3px var(--pc) inset}
.mj{position:relative;width:var(--bs);touch-action:manipulation;user-select:none;-webkit-user-select:none}
.tile{position:absolute;border:0;padding:0;border-radius:6px;background:linear-gradient(160deg,#fffdf6,#efe6d2);box-shadow:3px 4px 0 #b9a888,4px 6px 6px rgba(0,0,0,.4);cursor:pointer;display:grid;place-items:center;transition:transform .1s}
.tile svg{width:82%;height:82%}
.tile.blk{filter:brightness(.72);cursor:default}
.tile.sel{transform:translateY(-4px);box-shadow:0 0 0 3px #ffd36b,3px 6px 8px rgba(0,0,0,.45)}
.tile.hint{box-shadow:0 0 0 3px #7cc96b,3px 6px 8px rgba(0,0,0,.45)}
.bs{--n:10;width:min(var(--bs),440px);gap:2px;background:#123a6b;padding:3px;border-radius:8px;box-sizing:border-box}
.bs>button{background:#2d6fb3;border-radius:2px}
.bs>button.ship{background:#c9ccd6}
.bs>button.hit{background:#e3304e}
.bs>button.hit::after{content:"";width:40%;height:40%;border-radius:50%;background:#ffd36b}
.bs>button.miss::after{content:"";width:22%;height:22%;border-radius:50%;background:rgba(255,255,255,.75)}
.bs>button.sunk{background:#6b1f2b}
.bs.small{width:min(calc(var(--bs)*.5),220px)}
.bs.small>button{pointer-events:none}
.cv{display:block;touch-action:none;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.ho{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:#0f0c26;padding:24px;text-align:center}
.ho h3{font:700 22px/1.3 Comfortaa,sans-serif;margin:0 0 8px}
.keys{font-size:12.5px;color:#c9c3e6;margin-top:8px;text-align:center}
.gcmode{display:flex;gap:6px;padding:4px;border-radius:999px;background:rgba(255,255,255,.06);margin:0 auto 12px;width:max-content;max-width:100%}
.gcmode button{min-height:40px;padding:0 16px;border-radius:999px;border:0;background:none;color:inherit;font-weight:700;font-size:14px;cursor:pointer}
.gcmode button[aria-pressed=true]{background:#ff8fa3;color:#2b0f1b}
.gcwait{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:40px 10px}
.gcwait .dots{display:flex;gap:8px}.gcwait .dots i{width:12px;height:12px;border-radius:50%;background:#ff8fa3;animation:gcb 1s infinite alternate}
.gcwait .dots i:nth-child(2){animation-delay:.2s;background:#c3b1e1}.gcwait .dots i:nth-child(3){animation-delay:.4s;background:#7fb2ff}
@keyframes gcb{to{transform:translateY(-10px);opacity:.5}}
.pl small{font-weight:600;color:#c9c3e6;font-size:12px}
.gcnet{font-size:12.5px;color:#c9c3e6;text-align:center;margin:-4px 0 8px}
`;
  document.head.appendChild(style);

  /* ---------- Asosiy oyna ---------- */
  const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const ICON_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  const root = el('div', 'gc'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-hidden', 'true'); root.setAttribute('aria-label', 'O‘yinlar klubi');
  const box = el('div', 'gcbox');
  const head = el('div', 'gch');
  const bBack = el('button', 'gci'); bBack.type = 'button'; bBack.innerHTML = ICON_BACK; bBack.setAttribute('aria-label', 'O‘yinlar ro‘yxati');
  const title = el('h2', '', 'O‘yinlar klubi');
  const bClose = el('button', 'gci'); bClose.type = 'button'; bClose.innerHTML = ICON_X; bClose.setAttribute('aria-label', 'Yopish');
  // Yozishma: tepada tugma va oxirgi xabar (sayt beradi: api.onChat, GameClub.chat(...))
  const ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12.5a7.5 7.5 0 0 1-11.1 6.6L4 20.5l1.4-4.6A7.5 7.5 0 1 1 20 12.5z"/></svg>';
  const bChat = el('button', 'gci gcc'); bChat.type = 'button'; bChat.hidden = true; bChat.setAttribute('aria-label', 'Yozishma');
  bChat.innerHTML = ICON_CHAT + '<span>Chat</span>'; const chBadge = el('b'); chBadge.hidden = true; bChat.append(chBadge);
  head.append(bBack, title, bChat, bClose);
  const line = el('button', 'gcline'); line.type = 'button'; line.hidden = true;
  const bar = el('div', 'gcp');
  const body = el('div', 'gcbody');
  box.append(head, line, bar, body); root.append(box);
  let chatInfo = null;
  const openChatFn = () => { if (api.onChat) api.onChat(); };
  bChat.addEventListener('click', openChatFn); line.addEventListener('click', openChatFn);
  const CK1 = '<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.6l3.4 3.4L12.5 2.4"/></svg>';
  const CK2 = '<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6.6l3.4 3.4L11.5 2.4"/><path d="M8.6 9.4l.6.6 7.1-7.6"/></svg>';
  const CLK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="6" cy="6" r="4.7"/><path d="M6 3.4V6l1.7 1.1"/></svg>';
  function drawChat() {
    const o = chatInfo, can = !!(o && api.onChat);
    bChat.hidden = !can;
    const show = can && !!(o.text || o.typing);
    line.hidden = !show; root.classList.toggle('hasline', show);
    if (!can) return;
    chBadge.hidden = !o.unread; chBadge.textContent = o.unread > 9 ? '9+' : String(o.unread);
    bChat.setAttribute('aria-label', 'Yozishma' + (o.unread ? ', ' + o.unread + ' ta yangi xabar' : ''));
    if (!show) return;
    line.textContent = ''; line.classList.toggle('new', o.unread > 0); line.classList.toggle('typ', !!o.typing);
    const ic = document.createElement('span'); ic.innerHTML = ICON_CHAT; const svg = ic.firstChild; svg.setAttribute('class', 'ic'); line.append(svg);
    if (o.typing) line.append(el('b', '', o.mateName), el('span', '', 'yozmoqda…'));
    else {
      line.append(el('b', '', o.who + ':'), el('span', '', o.text));
      if (o.st) { const i = el('i', o.st); i.innerHTML = o.st === 'read' ? CK2 : o.st === 'sent' ? CK1 : CLK; i.setAttribute('role', 'img'); i.setAttribute('aria-label', o.st === 'read' ? 'o‘qildi' : o.st === 'sent' ? 'yuborildi' : 'yuborilmoqda'); line.append(i); }
    }
  }
  const mount = () => { if (!root.isConnected) document.body.appendChild(root); };

  const P = [{ name: 'Men', color: '#ff8fa3' }, { name: 'Sherigim', color: '#7fb2ff' }];
  const plEls = [0, 1].map((i) => { const d = el('div', 'pl'); d.style.setProperty('--pc', P[i].color); const dot = el('i'); const n = el('span'); const s = el('b', '', '0'); d.append(dot, n, s); bar.append(d); return { d, n, s }; });
  let cur = null; // hozirgi o'yin: { id, stop() }
  let scores = [0, 0];
  const setTurn = (t) => plEls.forEach((p, i) => p.d.classList.toggle('turn', i === t));
  const setScore = (a, b) => { scores = [a, b]; plEls[0].s.textContent = a; plEls[1].s.textContent = b; };
  const msg = (text) => { const m = body.querySelector('.gcmsg'); if (m) m.textContent = text; };
  const tally = (id, w) => { const t = lsGet('sayyora-gc', {}) || {}; const v = Array.isArray(t[id]) ? t[id] : [0, 0]; if (w === 0 || w === 1) v[w]++; t[id] = v; lsSet('sayyora-gc', t); };

  // Ovoz
  let AC = null;
  const beep = (f = 660, len = .07, vol = .04, type = 'sine') => {
    try {
      if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); }
      if (AC.state === 'suspended') AC.resume();
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + .02);
    } catch (e) { /* bo'sh */ }
  };
  const fanfare = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .25, .05), i * 120));

  function banner(head2, text, again) {
    const b = el('div', 'ban'), c = el('div');
    c.append(el('h3', '', head2), el('p', '', text));
    const r = el('div', 'gcrow');
    if (again) r.append(btn('gb pri', 'Yana o‘ynash', () => { if (ON) { NETA.send({ k: 'restart', n: ON.n + 1 }); return; } b.remove(); again(); }));
    r.append(btn('gb', 'O‘yinlar', () => { leaveOnline(); menu(); }));
    c.append(r); b.append(c); body.append(b);
  }
  const turnMsg = (t, extra) => (ON ? (t === ON.me ? 'Sizning navbatingiz' : P[t].name + ' o‘ylayapti…') : 'Navbat: ' + P[t].name) + (extra || '');

  /* ---------- Onlayn: ikki telefondan o'ynash ----------
     Har bir yurish Firebase orqali ikkala telefonga keladi va ikkalasida bir xil tartibda bajariladi.
     NETA: sayt bergan ulanish (index.html), ON: hozirgi onlayn o'yin. */
  let NETA = null, ON = null, mode = 'local';
  // act(...) = yurish. Mahalliy o'yinda darhol bajariladi, onlaynda avval ikkala telefonga yuboriladi.
  function mkAct(exec, allow, busy) {
    if (!ON) return exec;
    ON.exec = exec; ON.allow = allow || null; ON.busy = busy || null;
    return (...a) => {
      if (!ON || ON.over) return;
      if (busy && busy()) return;
      if (allow && !allow(ON.me, ...a)) { msg(P[1 - ON.me].name + ' o‘ylayapti… Navbatingizni kuting.'); return; }
      NETA.send({ a, n: ON.n, w: ON.me });
    };
  }
  const mine = (getT) => (w) => getT() === w;
  function flushQ() {
    while (ON && ON.queue.length && !(ON.busy && ON.busy())) {
      const m = ON.queue.shift();
      if (ON.allow && !ON.allow(m.w, ...m.a)) continue; // navbati bo'lmagan yurish ikkala telefonda ham bekor
      try { if (ON.exec) ON.exec(...m.a); } catch (e) { /* bo'sh */ }
    }
  }
  function netMove(m) {
    if (!ON || !m) return;
    if (m.k === 'restart') { if (m.n === ON.n + 1) { ON.n = m.n; beginRound(); } return; }
    if (m.n !== ON.n || !Array.isArray(m.a)) return; // eski o'yinning yurishi
    ON.queue.push(m); flushQ();
  }
  function beginRound() {
    RND = mulberry(ON.seed + ON.n * 7919); ON.queue = []; ON.exec = null; ON.allow = null; ON.busy = null; ON.over = false; ON.rtIn = null; ON.rtNew = false;
    const g = GAMES.find((x) => x[0] === ON.g); if (g) g[3]();
  }
  function leaveOnline() {
    if (!ON) return; ON = null; RND = Math.random; mode = 'online';
    P[0].name = api.p1 || 'Men'; P[1].name = api.p2 || 'Sherigim';
    if (NETA) NETA.leave();
  }
  function waiting(gid) {
    stopCur(); body.textContent = ''; bar.style.display = 'none';
    const g = GAMES.find((x) => x[0] === gid); title.textContent = g ? g[1] : 'O‘yin';
    const box2 = el('div', 'gcwait'), dots = el('div', 'dots'); dots.append(el('i'), el('i'), el('i'));
    box2.append(dots, el('h3', '', (api.p2 || 'Sherigingiz') + 'ga taklif yuborildi'),
      el('p', 'gcmsg', NETA && NETA.mateOn() ? 'U qabul qilishi bilan o‘yin ikkala telefonda boshlanadi.' : 'Sherigingiz hozir saytda emas. Kirganda taklifni ko‘radi.'),
      btn('gb', 'Bekor qilish', menu));
    body.append(box2);
  }
  function finish(id, w, again, text) {
    tally(id, w); fanfare(); if (ON) ON.over = true;
    if (w === 0 || w === 1) banner(P[w].name + ' yutdi!', text || 'Tabriklaymiz!', again);
    else banner('Durang', text || 'Hech kim yutmadi. Yana bir bor?', again);
  }
  function frame(id, name, opts = {}) {
    stopCur(); body.textContent = ''; title.textContent = name; bar.style.display = '';
    plEls.forEach((p, i) => { p.n.textContent = P[i].name; p.d.style.setProperty('--pc', P[i].color); if (ON && ON.me === i) p.n.append(' ', el('small', '', '(siz)')); });
    setScore(0, 0); setTurn(0);
    if (ON) body.append(el('p', 'gcnet', 'Onlayn o‘yin: ' + P[0].name + ' va ' + P[1].name));
    body.append(el('p', 'gcmsg', opts.msg || ''));
    const wrap = el('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;width:100%';
    body.append(wrap);
    return wrap;
  }
  function stopCur() { if (cur && cur.stop) cur.stop(); cur = null; }

  /* ---------- O'yin belgilari (SVG) ---------- */
  const ic = {
    ttt: '<svg viewBox="0 0 48 48"><path d="M17 6v36M31 6v36M6 17h36M6 31h36" stroke="#c9c3e6" stroke-width="3" stroke-linecap="round"/><path d="M8 8l6 6M14 8l-6 6" stroke="#ff8fa3" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="none" stroke="#7fb2ff" stroke-width="3"/></svg>',
    c4: '<svg viewBox="0 0 48 48"><rect x="4" y="8" width="40" height="34" rx="6" fill="#2c4fa3"/><g fill="#151130"><circle cx="14" cy="18" r="4"/><circle cx="24" cy="18" r="4"/><circle cx="34" cy="18" r="4"/></g><circle cx="14" cy="32" r="4" fill="#ff8fa3"/><circle cx="24" cy="32" r="4" fill="#7fb2ff"/><circle cx="34" cy="32" r="4" fill="#ff8fa3"/></svg>',
    gm: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#d9a85b"/><path d="M4 16h40M4 28h40M16 4v40M28 4v40" stroke="#7a5236" stroke-width="1.5"/><circle cx="16" cy="16" r="4" fill="#2b2346"/><circle cx="28" cy="28" r="4" fill="#fffaf2"/><circle cx="28" cy="16" r="4" fill="#2b2346"/></svg>',
    ck: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="5" fill="#f3e3c3"/><path d="M4 4h10v10H4zM24 4h10v10H24zM14 14h10v10H14zM34 14h10v10H34zM4 24h10v10H4zM24 24h10v10H24zM14 34h10v10H14zM34 34h10v10H34z" fill="#6b4630"/><circle cx="19" cy="19" r="4" fill="#ff8fa3"/><circle cx="29" cy="29" r="4" fill="#7fb2ff"/></svg>',
    ch: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#b58863"/><text x="24" y="35" text-anchor="middle" font-size="30" fill="#fffaf2" stroke="#2b2346" stroke-width="1">&#9822;&#xFE0E;</text></svg>',
    rv: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#3b8f5e"/><circle cx="18" cy="18" r="6" fill="#ff8fa3"/><circle cx="30" cy="18" r="6" fill="#7fb2ff"/><circle cx="18" cy="30" r="6" fill="#7fb2ff"/><circle cx="30" cy="30" r="6" fill="#ff8fa3"/></svg>',
    db: '<svg viewBox="0 0 48 48"><g fill="#fffaf2"><circle cx="10" cy="10" r="3"/><circle cx="24" cy="10" r="3"/><circle cx="38" cy="10" r="3"/><circle cx="10" cy="24" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="38" cy="24" r="3"/><circle cx="10" cy="38" r="3"/><circle cx="24" cy="38" r="3"/><circle cx="38" cy="38" r="3"/></g><rect x="11" y="11" width="12" height="12" fill="#ff8fa3" opacity=".6"/><path d="M10 10h14v14M24 24h14" stroke="#ff8fa3" stroke-width="3"/><path d="M24 38h14v-14" stroke="#7fb2ff" stroke-width="3"/></svg>',
    mem: '<svg viewBox="0 0 48 48"><rect x="5" y="8" width="17" height="24" rx="4" fill="#7656ad" transform="rotate(-8 13 20)"/><rect x="24" y="14" width="17" height="24" rx="4" fill="#fffaf2"/><path d="M32.5 30s-6-3.6-6-7.4c0-2 1.6-3.4 3.3-3.4 1.2 0 2.2.6 2.7 1.6.5-1 1.5-1.6 2.7-1.6 1.7 0 3.3 1.4 3.3 3.4 0 3.8-6 7.4-6 7.4z" fill="#e3304e"/></svg>',
    mj: '<svg viewBox="0 0 48 48"><rect x="9" y="6" width="24" height="32" rx="4" fill="#b9a888"/><rect x="13" y="10" width="24" height="32" rx="4" fill="#fffdf6" stroke="#d8ccb2"/><circle cx="25" cy="20" r="4" fill="#2c4fa3"/><circle cx="25" cy="32" r="4" fill="#e3304e"/></svg>',
    bs: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#2d6fb3"/><path d="M10 28h28l-4 7H14z" fill="#c9ccd6"/><rect x="20" y="20" width="8" height="8" fill="#c9ccd6"/><circle cx="34" cy="14" r="4" fill="#e3304e"/><circle cx="34" cy="14" r="1.8" fill="#ffd36b"/></svg>',
    ah: '<svg viewBox="0 0 48 48"><rect x="8" y="3" width="32" height="42" rx="8" fill="#1f5f8a"/><path d="M8 24h32" stroke="#fff" stroke-width="1.5" opacity=".6"/><circle cx="24" cy="24" r="6" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/><circle cx="24" cy="12" r="5" fill="#7fb2ff"/><circle cx="24" cy="36" r="5" fill="#ff8fa3"/><circle cx="29" cy="26" r="3" fill="#ffd36b"/></svg>',
    pp: '<svg viewBox="0 0 48 48"><rect x="8" y="3" width="32" height="42" rx="6" fill="#2e7d6b"/><path d="M8 24h32" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><rect x="16" y="7" width="16" height="4" rx="2" fill="#7fb2ff"/><rect x="16" y="37" width="16" height="4" rx="2" fill="#ff8fa3"/><circle cx="27" cy="20" r="3" fill="#fffaf2"/></svg>',
  };
  const GAMES = [
    ['ttt', 'X-O', 'Uchta belgini bir qatorga tering', startTTT],
    ['c4', 'To‘rt qator', 'Tugmachalarni tushirib, to‘rttasini tering', startC4],
    ['gm', 'Besh qator', 'Katta taxtada beshtasini tering', startGomoku],
    ['ck', 'Shashka', 'Klassik shashka, urish majburiy', startCheckers],
    ['ch', 'Shaxmat', 'To‘liq qoidali shaxmat', startChess],
    ['rv', 'Reversi', 'Raqib toshlarini o‘z rangingizga aylantiring', startReversi],
    ['db', 'Nuqta va katak', 'Chiziq torting, kataklarni yoping', startDots],
    ['mem', 'Xotira', 'Juft kartalarni toping', startMemory],
    ['mj', 'Mahjong', 'Qimmat juftlarni birinchi bo‘lib oling', startMahjong],
    ['bs', 'Dengiz jangi', 'Raqib kemalarini cho‘ktiring', startBattleship],
    ['ah', 'Air hockey', 'Bir ekranda, ikki tomondan', startAirHockey],
    ['pp', 'Ping-pong', 'Bir ekranda, ikki tomondan', startPong],
  ];

  function menu() {
    dropInvite();
    if (ON) leaveOnline();
    stopCur(); body.textContent = ''; title.textContent = 'O‘yinlar klubi'; bar.style.display = 'none';
    const can = !!(NETA && NETA.can());
    if (!can) mode = 'local';
    if (can) {
      const sw = el('div', 'gcmode'), b1 = btn('', 'Shu telefonda'), b2 = btn('', 'Sherigim bilan (onlayn)');
      const sync = () => { b1.setAttribute('aria-pressed', String(mode === 'local')); b2.setAttribute('aria-pressed', String(mode === 'online')); hint.textContent = mode === 'online' ? 'O‘yinni tanlang: sherigingizga taklif boradi va har biringiz o‘z telefoningizda o‘ynaysiz.' : 'Bitta telefonda navbatma-navbat yoki ikki tomondan o‘ynaysiz.'; };
      const hint = el('p', 'gcmsg', '');
      b1.addEventListener('click', () => { mode = 'local'; sync(); }); b2.addEventListener('click', () => { mode = 'online'; sync(); });
      sw.append(b1, b2); body.append(sw, hint); sync();
    } else body.append(el('p', 'gcmsg', 'Ikki kishilik o‘yinlar. Bitta qurilmada navbatma-navbat yoki ikki tomondan o‘ynaysiz.'));
    const list = el('div', 'gclist'), t = lsGet('sayyora-gc', {}) || {};
    for (const [id, name, desc, fn] of GAMES) {
      const c = el('button', 'gcard'); c.type = 'button'; c.insertAdjacentHTML('afterbegin', ic[id]);
      c.append(el('b', '', name), el('span', '', desc));
      const v = Array.isArray(t[id]) ? t[id] : null; if (v && (v[0] || v[1])) c.append(el('em', '', v[0] + ' : ' + v[1]));
      c.addEventListener('click', () => { beep(520); if (mode === 'online' && NETA && NETA.can()) { NETA.invite(id); waiting(id); } else fn(); });
      list.append(c);
    }
    body.append(list);
  }

  const markSVG = (p) => p === 0
    ? '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#ff8fa3" stroke-width="3.4" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" fill="none" stroke="#7fb2ff" stroke-width="3.4"/></svg>';
  const disc = (p) => { const i = el('i'); i.style.background = P[p].color; return i; };

  /* ---------- 1. X-O ---------- */
  function startTTT() {
    const w = frame('ttt', 'X-O', { msg: P[0].name + ' boshlaydi' });
    const b = Array(9).fill(-1); let t = 0, over = false;
    const g = el('div', 'bd ttt'); g.style.setProperty('--n', 3);
    const act = mkAct(play, mine(() => t));
    const cells = b.map((_, i) => { const c = btn('', ''); c.setAttribute('aria-label', 'Katak ' + (i + 1)); c.addEventListener('click', () => { if (!over && b[i] < 0) act(i); }); g.append(c); return c; });
    w.append(g);
    const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function play(i) {
      if (over || b[i] >= 0) return;
      b[i] = t; cells[i].innerHTML = markSVG(t); beep(t ? 520 : 660);
      const line = L.find((l) => l.every((k) => b[k] === t));
      if (line) { over = true; line.forEach((k) => cells[k].classList.add('w')); setScore(...scores.map((s, k) => s + (k === t ? 1 : 0))); return finish('ttt', t, startTTT); }
      if (b.every((v) => v >= 0)) { over = true; return finish('ttt', -1, startTTT); }
      t ^= 1; setTurn(t); msg(turnMsg(t));
    }
  }

  /* ---------- 2. To'rt qator ---------- */
  function startC4() {
    const C = 7, R = 6, w = frame('c4', 'To‘rt qator', { msg: 'Ustunni bosing. ' + P[0].name + ' boshlaydi' });
    const b = Array.from({ length: R }, () => Array(C).fill(-1)); let t = 0, over = false;
    const g = el('div', 'bd c4'); const cells = [];
    const act = mkAct(play, mine(() => t));
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const x = btn('', ''); x.setAttribute('aria-label', (c + 1) + '-ustun'); x.addEventListener('click', () => { if (over) return; if (b[0][c] >= 0) { msg('Bu ustun to‘la'); return; } act(c); }); g.append(x); cells.push(x); }
    w.append(g);
    const at = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? b[r][c] : -2);
    function play(c) {
      if (over) return;
      let r = R - 1; while (r >= 0 && b[r][c] >= 0) r--;
      if (r < 0) { msg('Bu ustun to‘la'); return; }
      b[r][c] = t; cells[r * C + c].append(disc(t)); beep(300 + r * 60);
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const line = [[r, c]];
        for (const s of [1, -1]) { let k = 1; while (at(r + dr * k * s, c + dc * k * s) === t) { line.push([r + dr * k * s, c + dc * k * s]); k++; } }
        if (line.length >= 4) { over = true; line.forEach(([a, d]) => cells[a * C + d].classList.add('w')); setTurn(t); return finish('c4', t, startC4); }
      }
      if (b[0].every((v) => v >= 0)) { over = true; return finish('c4', -1, startC4); }
      t ^= 1; setTurn(t); msg(turnMsg(t));
    }
  }

  /* ---------- 3. Besh qator ---------- */
  function startGomoku() {
    const N = 15, w = frame('gm', 'Besh qator', { msg: 'Beshta toshni bir qatorga tering' });
    const b = Array(N * N).fill(-1); let t = 0, over = false, last = null;
    const g = el('div', 'bd gm'); g.style.setProperty('--n', N);
    const act = mkAct(play, mine(() => t));
    const cells = b.map((_, i) => { const x = btn('', ''); x.setAttribute('aria-label', 'Nuqta ' + (i + 1)); x.addEventListener('click', () => { if (!over && b[i] < 0) act(i); }); g.append(x); return x; });
    w.append(g);
    const col = ['#2b2346', '#fffaf2'];
    function play(i) {
      if (over || b[i] >= 0) return;
      b[i] = t; const d = el('i'); d.style.background = col[t]; d.style.border = '2px solid ' + P[t].color; cells[i].append(d); beep(700 - t * 120, .05);
      if (last != null) cells[last].classList.remove('last'); last = i; cells[i].classList.add('last');
      const r = (i / N) | 0, c = i % N;
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const line = [i];
        for (const s of [1, -1]) { let k = 1; for (;;) { const rr = r + dr * k * s, cc = c + dc * k * s; if (rr < 0 || rr >= N || cc < 0 || cc >= N || b[rr * N + cc] !== t) break; line.push(rr * N + cc); k++; } }
        if (line.length >= 5) { over = true; line.forEach((k) => cells[k].classList.add('w')); return finish('gm', t, startGomoku); }
      }
      if (b.every((v) => v >= 0)) { over = true; return finish('gm', -1, startGomoku); }
      t ^= 1; setTurn(t); msg(turnMsg(t));
    }
  }

  /* ---------- 4. Shashka (rus qoidalari: urish majburiy, damka uzoqqa yuradi) ---------- */
  function startCheckers() {
    const w = frame('ck', 'Shashka', { msg: P[0].name + (ON ? '' : ' (pastda)') + ' boshlaydi. Urish majburiy.' });
    // b[r][c]: 0 bo'sh; 1/2 — 1-o'yinchi oddiy/damka; -1/-2 — 2-o'yinchi
    const b = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => ((r + c) % 2 === 1 ? (r < 3 ? -1 : r > 4 ? 1 : 0) : 0)));
    let t = 0, sel = null, chain = null, over = false, opts = [];
    const side = (v) => (v > 0 ? 0 : v < 0 ? 1 : -1), king = (v) => Math.abs(v) === 2, inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const D = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    const g = el('div', 'bd sq ck' + (ON && ON.me === 1 ? ' flip' : '')); const cells = []; // onlaynda har kim o'z toshlarini pastda ko'radi
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const x = btn((r + c) % 2 ? 'd' : 'l', ''); x.addEventListener('click', () => tap(r, c)); g.append(x); cells.push(x); }
    w.append(g);
    function caps(r, c, v, dead) { // bitta urish qadamlari
      const out = [], s = side(v);
      for (const [dr, dc] of D) {
        if (!king(v)) {
          const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
          if (inb(r2, c2) && side(b[r1][c1]) === 1 - s && !dead.has(r1 * 8 + c1) && b[r2][c2] === 0) out.push({ r: r2, c: c2, cap: [r1, c1] });
        } else {
          let rr = r + dr, cc = c + dc;
          while (inb(rr, cc) && b[rr][cc] === 0) { rr += dr; cc += dc; }
          if (!inb(rr, cc) || side(b[rr][cc]) !== 1 - s || dead.has(rr * 8 + cc)) continue;
          let lr = rr + dr, lc = cc + dc;
          while (inb(lr, lc) && b[lr][lc] === 0) { out.push({ r: lr, c: lc, cap: [rr, cc] }); lr += dr; lc += dc; }
        }
      }
      return out;
    }
    function steps(r, c, v) {
      const out = [], s = side(v);
      for (const [dr, dc] of D) {
        if (!king(v)) { if (dr !== (s === 0 ? -1 : 1)) continue; const r1 = r + dr, c1 = c + dc; if (inb(r1, c1) && b[r1][c1] === 0) out.push({ r: r1, c: c1 }); }
        else { let rr = r + dr, cc = c + dc; while (inb(rr, cc) && b[rr][cc] === 0) { out.push({ r: rr, c: cc }); rr += dr; cc += dc; } }
      }
      return out;
    }
    const mustCap = (s) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (side(b[r][c]) === s && caps(r, c, b[r][c], new Set()).length) return true; return false; };
    const anyMove = (s) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (side(b[r][c]) === s && (caps(r, c, b[r][c], new Set()).length || steps(r, c, b[r][c]).length)) return true; return false; };
    function draw() {
      cells.forEach((x, i) => {
        const r = (i / 8) | 0, c = i % 8, v = b[r][c]; x.className = (r + c) % 2 ? 'd' : 'l'; x.textContent = '';
        if (v) { const d = el('i', king(v) ? 'k' : ''); d.style.background = P[side(v)].color; if (chain && chain.dead.has(i)) d.classList.add('dead'); x.append(d); }
      });
      if (sel) cells[sel[0] * 8 + sel[1]].classList.add('sel');
      opts.forEach((o) => cells[o.r * 8 + o.c].classList.add(o.cap ? 'cap' : 'mv'));
      setTurn(t);
    }
    function pick(r, c) {
      const v = b[r][c]; const forced = mustCap(t);
      opts = forced ? caps(r, c, v, new Set()) : steps(r, c, v);
      sel = [r, c];
      if (!opts.length) msg(forced ? 'Urish majburiy: boshqa tosh bilan uring' : 'Bu tosh yura olmaydi');
      else msg('Qayerga yurasiz?');
    }
    function tap(r, c) {
      if (over) return;
      if (ON && t !== ON.me) { msg(turnMsg(t)); return; }
      const o = opts.find((x) => x.r === r && x.c === c);
      if (o && sel) return mvAct(sel[0], sel[1], r, c);
      if (chain) return;
      if (side(b[r][c]) === t) { pick(r, c); draw(); }
    }
    function execMv(r0, c0, r, c) {
      if (over) return;
      if (!chain) { if (side(b[r0][c0]) !== t) return; pick(r0, c0); }
      const o = opts.find((x) => x.r === r && x.c === c); if (o) move(o); else draw();
    }
    const mvAct = mkAct(execMv, mine(() => t));
    function move(o) {
      const [r0, c0] = sel; let v = b[r0][c0]; b[r0][c0] = 0;
      const promote = (rr) => !king(v) && ((t === 0 && rr === 0) || (t === 1 && rr === 7));
      if (o.cap) {
        if (!chain) chain = { dead: new Set() };
        chain.dead.add(o.cap[0] * 8 + o.cap[1]);
        if (promote(o.r)) v = v > 0 ? 2 : -2;
        b[o.r][o.c] = v; beep(440, .09, .05, 'triangle');
        const more = caps(o.r, o.c, v, chain.dead);
        if (more.length) { sel = [o.r, o.c]; opts = more; msg('Yana urish kerak!'); draw(); return; }
        chain.dead.forEach((k) => { b[(k / 8) | 0][k % 8] = 0; }); chain = null;
      } else { if (promote(o.r)) v = v > 0 ? 2 : -2; b[o.r][o.c] = v; beep(620, .05); }
      sel = null; opts = []; t ^= 1;
      const left = (s) => b.flat().filter((x) => side(x) === s).length;
      setScore(12 - left(1), 12 - left(0));
      if (!left(t) || !anyMove(t)) { over = true; draw(); return finish('ck', 1 - t, startCheckers); }
      msg(turnMsg(t, mustCap(t) ? ' — urish majburiy' : '')); draw();
    }
    draw();
  }

  /* ---------- 5. Shaxmat ---------- */
  function startChess() {
    const w = frame('ch', 'Shaxmat', { msg: P[0].name + ' oq toshlar bilan boshlaydi' });
    const GL = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
    const S = { b: 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR', turn: 'w', cr: { K: 1, Q: 1, k: 1, q: 1 }, ep: -1 };
    let sel = -1, opts = [], last = null, over = false, pend = null;
    const isW = (p) => p !== '.' && p === p.toUpperCase(), col = (p) => (p === '.' ? null : isW(p) ? 'w' : 'b');
    const rc = (i) => [(i / 8) | 0, i % 8], ix = (r, c) => r * 8 + c, inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    function attacked(bd, sq, by) { // 'by' rangidagi toshlar sq ni uradimi
      const [r, c] = rc(sq);
      const P2 = by === 'w' ? 'P' : 'p', dr = by === 'w' ? 1 : -1;
      for (const dc of [-1, 1]) if (inb(r + dr, c + dc) && bd[ix(r + dr, c + dc)] === P2) return true;
      const N = by === 'w' ? 'N' : 'n';
      for (const [a, b2] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) if (inb(r + a, c + b2) && bd[ix(r + a, c + b2)] === N) return true;
      const K = by === 'w' ? 'K' : 'k';
      for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) if ((a || b2) && inb(r + a, c + b2) && bd[ix(r + a, c + b2)] === K) return true;
      const lines = [[[1, 0], [-1, 0], [0, 1], [0, -1]], by === 'w' ? 'RQ' : 'rq'], diag = [[[1, 1], [1, -1], [-1, 1], [-1, -1]], by === 'w' ? 'BQ' : 'bq'];
      for (const [dirs, set] of [lines, diag]) for (const [a, b2] of dirs) { let rr = r + a, cc = c + b2; while (inb(rr, cc)) { const p = bd[ix(rr, cc)]; if (p !== '.') { if (set.includes(p)) return true; break; } rr += a; cc += b2; } }
      return false;
    }
    function pseudo(st, i) {
      const bd = st.b, p = bd[i], me = col(p), out = [], [r, c] = rc(i), t = p.toLowerCase();
      const add = (j, extra) => out.push(Object.assign({ f: i, t: j }, extra || {}));
      const slide = (dirs, one) => { for (const [a, b2] of dirs) { let rr = r + a, cc = c + b2; while (inb(rr, cc)) { const q = bd[ix(rr, cc)]; if (q === '.') add(ix(rr, cc)); else { if (col(q) !== me) add(ix(rr, cc)); break; } if (one) break; rr += a; cc += b2; } } };
      if (t === 'p') {
        const d = me === 'w' ? -1 : 1, start = me === 'w' ? 6 : 1, endR = me === 'w' ? 0 : 7;
        if (inb(r + d, c) && bd[ix(r + d, c)] === '.') { add(ix(r + d, c), r + d === endR ? { promo: 1 } : null); if (r === start && bd[ix(r + 2 * d, c)] === '.') add(ix(r + 2 * d, c), { dbl: 1 }); }
        for (const dc of [-1, 1]) { if (!inb(r + d, c + dc)) continue; const j = ix(r + d, c + dc), q = bd[j]; if (q !== '.' && col(q) !== me) add(j, r + d === endR ? { promo: 1 } : null); else if (j === st.ep) add(j, { epc: ix(r, c + dc) }); }
      } else if (t === 'n') { for (const [a, b2] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) { if (!inb(r + a, c + b2)) continue; const j = ix(r + a, c + b2); if (col(bd[j]) !== me) add(j); } }
      else if (t === 'b') slide([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
      else if (t === 'r') slide([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      else if (t === 'q') slide([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]);
      else if (t === 'k') {
        slide([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]], true);
        const opp = me === 'w' ? 'b' : 'w', R0 = me === 'w' ? 7 : 0;
        if (i === ix(R0, 4) && !attacked(bd, i, opp)) {
          const kS = me === 'w' ? 'K' : 'k', qS = me === 'w' ? 'Q' : 'q', rook = me === 'w' ? 'R' : 'r';
          if (st.cr[kS] && bd[ix(R0, 7)] === rook && bd[ix(R0, 5)] === '.' && bd[ix(R0, 6)] === '.' && !attacked(bd, ix(R0, 5), opp) && !attacked(bd, ix(R0, 6), opp)) add(ix(R0, 6), { castle: [ix(R0, 7), ix(R0, 5)] });
          if (st.cr[qS] && bd[ix(R0, 0)] === rook && bd[ix(R0, 1)] === '.' && bd[ix(R0, 2)] === '.' && bd[ix(R0, 3)] === '.' && !attacked(bd, ix(R0, 3), opp) && !attacked(bd, ix(R0, 2), opp)) add(ix(R0, 2), { castle: [ix(R0, 0), ix(R0, 3)] });
        }
      }
      return out;
    }
    function apply(st, m, promoTo) {
      const bd = st.b.split(''), p = bd[m.f], me = col(p);
      bd[m.t] = p; bd[m.f] = '.';
      if (m.epc != null) bd[m.epc] = '.';
      if (m.castle) { bd[m.castle[1]] = bd[m.castle[0]]; bd[m.castle[0]] = '.'; }
      if (m.promo) bd[m.t] = me === 'w' ? (promoTo || 'Q').toUpperCase() : (promoTo || 'q').toLowerCase();
      const cr = Object.assign({}, st.cr);
      if (p === 'K') cr.K = cr.Q = 0; if (p === 'k') cr.k = cr.q = 0;
      for (const [sq, k] of [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']]) if (m.f === sq || m.t === sq) cr[k] = 0;
      return { b: bd.join(''), turn: me === 'w' ? 'b' : 'w', cr, ep: m.dbl ? (m.f + m.t) / 2 : -1 };
    }
    const kingSq = (bd, side) => bd.indexOf(side === 'w' ? 'K' : 'k');
    function legal(st, i) { return pseudo(st, i).filter((m) => { const n = apply(st, m); return !attacked(n.b, kingSq(n.b, st.turn), n.turn); }); }
    function allLegal(st) { const out = []; for (let i = 0; i < 64; i++) if (col(st.b[i]) === st.turn) out.push(...legal(st, i)); return out; }
    const g = el('div', 'bd sq' + (ON && ON.me === 1 ? ' flip' : '')); const cells = [];
    for (let i = 0; i < 64; i++) { const [r, c] = rc(i); const x = btn((r + c) % 2 ? 'd' : 'l', ''); x.addEventListener('click', () => tap(i)); g.append(x); cells.push(x); }
    const promoBox = el('div', 'prom'); promoBox.hidden = true;
    w.append(g, promoBox);
    let st = S;
    function draw() {
      const inCheck = attacked(st.b, kingSq(st.b, st.turn), st.turn === 'w' ? 'b' : 'w');
      cells.forEach((x, i) => {
        const [r, c] = rc(i), p = st.b[i]; x.className = (r + c) % 2 ? 'd' : 'l'; x.textContent = '';
        if (p !== '.') { const s = el('span', 'pc ' + (isW(p) ? 'w' : 'b'), GL[p.toLowerCase()] + '︎'); x.append(s); x.setAttribute('aria-label', (isW(p) ? 'oq ' : 'qora ') + p.toLowerCase()); } else x.removeAttribute('aria-label');
        if (c === 0) x.append(el('small', 'r', String(8 - r)));
        if (r === 7) x.append(el('small', 'f', 'abcdefgh'[c]));
      });
      if (last) { cells[last.f].classList.add('last'); cells[last.t].classList.add('last'); }
      if (inCheck) cells[kingSq(st.b, st.turn)].classList.add('chk');
      if (sel >= 0) cells[sel].classList.add('sel');
      opts.forEach((m) => cells[m.t].classList.add(st.b[m.t] !== '.' || m.epc != null ? 'cap' : 'mv'));
      setTurn(st.turn === 'w' ? 0 : 1);
      return inCheck;
    }
    const sideNow = () => (st.turn === 'w' ? 0 : 1);
    function tap(i) {
      if (over || pend) return;
      if (ON && sideNow() !== ON.me) { msg(turnMsg(sideNow())); return; }
      const m = opts.find((o) => o.t === i);
      if (m) { if (!ON) return doMove(m); if (m.promo) return askPromo((k) => mvAct(m.f, m.t, k)); return mvAct(m.f, m.t); }
      if (col(st.b[i]) === st.turn) { sel = i; opts = legal(st, i); draw(); } else { sel = -1; opts = []; draw(); }
    }
    function askPromo(cb) {
      pend = true; promoBox.textContent = ''; promoBox.hidden = false; msg('Piyoda nimaga aylansin?');
      for (const k of ['q', 'r', 'b', 'n']) promoBox.append(btn('', GL[k] + '\uFE0E', () => { promoBox.hidden = true; pend = null; cb(k); }));
    }
    function execMv(f, to, k) { if (over) return; const m = legal(st, f).find((x) => x.t === to); if (m) { sel = -1; opts = []; doMove(m, m.promo ? (k || 'q') : undefined); } }
    const mvAct = mkAct(execMv, mine(sideNow));
    function doMove(m, promoTo) {
      if (m.promo && !promoTo) {
        pend = m; promoBox.textContent = ''; promoBox.hidden = false; msg('Piyoda nimaga aylansin?');
        for (const k of ['q', 'r', 'b', 'n']) { const b2 = btn('', GL[k] + '︎', () => { promoBox.hidden = true; pend = null; doMove(m, k); }); promoBox.append(b2); }
        return;
      }
      const capture = st.b[m.t] !== '.' || m.epc != null;
      st = apply(st, m, promoTo); last = m; sel = -1; opts = []; beep(capture ? 420 : 600, .07, .05, capture ? 'triangle' : 'sine');
      const inCheck = draw(), moves = allLegal(st), side = st.turn === 'w' ? 0 : 1;
      const left = (w2) => st.b.split('').filter((p) => p !== '.' && isW(p) === w2).length;
      setScore(16 - left(false), 16 - left(true));
      if (!moves.length) { over = true; return inCheck ? finish('ch', 1 - side, startChess, 'Mot! O‘yin tugadi.') : finish('ch', -1, startChess, 'Pat: yurishga joy yo‘q.'); }
      if (st.b.replace(/[.Kk]/g, '') === '') { over = true; return finish('ch', -1, startChess, 'Faqat shohlar qoldi.'); }
      msg((inCheck ? 'Shoh! ' : '') + turnMsg(side, side ? ' (qora)' : ' (oq)'));
    }
    draw();
    cur = { id: 'ch', test: { get st() { return st; }, tap, legal: () => allLegal(st) } };
  }

  /* ---------- 6. Reversi ---------- */
  function startReversi() {
    const N = 8, w = frame('rv', 'Reversi', { msg: P[0].name + ' boshlaydi' });
    const b = Array(N * N).fill(-1); b[27] = 1; b[28] = 0; b[35] = 0; b[36] = 1;
    let t = 0, over = false;
    const g = el('div', 'bd rv'); g.style.setProperty('--n', N);
    const act = mkAct(play, mine(() => t));
    const cells = b.map((_, i) => { const x = btn('', ''); x.addEventListener('click', () => { if (!over && flips(i, t).length) act(i); }); g.append(x); return x; });
    w.append(g);
    const D = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    function flips(i, s) {
      if (b[i] >= 0) return [];
      const r = (i / N) | 0, c = i % N, out = [];
      for (const [dr, dc] of D) { const run = []; let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < N && cc >= 0 && cc < N && b[rr * N + cc] === 1 - s) { run.push(rr * N + cc); rr += dr; cc += dc; } if (run.length && rr >= 0 && rr < N && cc >= 0 && cc < N && b[rr * N + cc] === s) out.push(...run); }
      return out;
    }
    const moves = (s) => b.map((_, i) => i).filter((i) => flips(i, s).length);
    function draw() {
      const mv = moves(t);
      cells.forEach((x, i) => { x.textContent = ''; x.className = ''; if (b[i] >= 0) x.append(disc(b[i])); else if (mv.includes(i)) x.classList.add('mv'); });
      setScore(b.filter((v) => v === 0).length, b.filter((v) => v === 1).length); setTurn(t);
    }
    function play(i) {
      if (over) return;
      const f = flips(i, t); if (!f.length) return;
      b[i] = t; f.forEach((k) => { b[k] = t; }); beep(500 + f.length * 30);
      t ^= 1;
      if (!moves(t).length) {
        t ^= 1;
        if (!moves(t).length) { over = true; draw(); const a = b.filter((v) => v === 0).length, c = b.filter((v) => v === 1).length; return finish('rv', a === c ? -1 : a > c ? 0 : 1, startReversi, a + ' : ' + c); }
        msg(P[1 - t].name + ' yura olmaydi, navbat yana ' + P[t].name + 'da');
      } else msg(turnMsg(t));
      draw();
    }
    draw();
  }

  /* ---------- 7. Nuqta va katak ---------- */
  function startDots() {
    const n = 5, w = frame('db', 'Nuqta va katak', { msg: 'Ikki nuqta orasini bosing. Katakni yopsangiz, yana yurasiz.' });
    const H = Array.from({ length: n + 1 }, () => Array(n).fill(-1)), V = Array.from({ length: n }, () => Array(n + 1).fill(-1)), B = Array.from({ length: n }, () => Array(n).fill(-1));
    let t = 0, sc = [0, 0], over = false;
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'db');
    const sp = 84 / n, o = 8, P2 = (k) => o + k * sp;
    const mk = (tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; };
    const boxes = B.map((row, r) => row.map((_, c) => mk('rect', { x: P2(c) + 1, y: P2(r) + 1, width: sp - 2, height: sp - 2, rx: 2, fill: 'transparent' })));
    const shown = [], hits = [], lineEl = new Map();
    const act = mkAct((kind, r, c) => play(kind, r, c, lineEl.get(kind + r + '_' + c)), mine(() => t));
    const line = (kind, r, c, x1, y1, x2, y2) => {
      const vis = mk('line', { x1, y1, x2, y2, stroke: 'rgba(255,255,255,.12)', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
      const hit = mk('line', { x1, y1, x2, y2, class: 'h' }); hit.addEventListener('click', () => { if (!over && (kind === 'h' ? H : V)[r][c] < 0) act(kind, r, c); });
      shown.push(vis); hits.push(hit); lineEl.set(kind + r + '_' + c, vis);
    };
    for (let r = 0; r <= n; r++) for (let c = 0; c < n; c++) line('h', r, c, P2(c), P2(r), P2(c + 1), P2(r));
    for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) line('v', r, c, P2(c), P2(r), P2(c), P2(r + 1));
    for (let r = 0; r <= n; r++) for (let c = 0; c <= n; c++) mk('circle', { cx: P2(c), cy: P2(r), r: 1.6, fill: '#fffaf2' });
    w.append(svg);
    const done = (r, c) => H[r][c] >= 0 && H[r + 1][c] >= 0 && V[r][c] >= 0 && V[r][c + 1] >= 0;
    function play(kind, r, c, vis) {
      if (over) return;
      const A = kind === 'h' ? H : V; if (A[r][c] >= 0) return;
      A[r][c] = t; vis.setAttribute('stroke', P[t].color); vis.setAttribute('stroke-width', 2.8); beep(600, .05);
      let got = 0;
      const check = (rr, cc) => { if (rr >= 0 && rr < n && cc >= 0 && cc < n && B[rr][cc] < 0 && done(rr, cc)) { B[rr][cc] = t; boxes[rr][cc].setAttribute('fill', P[t].color); boxes[rr][cc].setAttribute('fill-opacity', .45); got++; } };
      if (kind === 'h') { check(r - 1, c); check(r, c); } else { check(r, c - 1); check(r, c); }
      if (got) { sc[t] += got; setScore(sc[0], sc[1]); beep(880, .12); }
      if (sc[0] + sc[1] === n * n) { over = true; return finish('db', sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1, startDots, sc[0] + ' : ' + sc[1]); }
      if (!got) t ^= 1;
      setTurn(t); msg(turnMsg(t, got ? ' (yana yuradi)' : ''));
    }
  }

  /* ---------- 8. Xotira ---------- */
  const PICS = [
    '<path d="M24 40s-14-8-14-17c0-5 4-8 8-8 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 8 0 9-14 17-14 17z" fill="#e3304e"/>',
    '<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f2c14e"/>',
    '<path d="M30 8a16 16 0 1 0 10 26A13 13 0 0 1 30 8z" fill="#7656ad"/>',
    '<circle cx="24" cy="24" r="9" fill="#ff9124"/><g stroke="#ff9124" stroke-width="3" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M10 38l4-4"/></g>',
    '<circle cx="24" cy="26" r="12" fill="#7cc96b"/><ellipse cx="24" cy="26" rx="19" ry="5" fill="none" stroke="#f2c14e" stroke-width="2.5" transform="rotate(-15 24 26)"/>',
    '<path d="M24 44V22" stroke="#3e7d3b" stroke-width="3"/><circle cx="24" cy="16" r="9" fill="#e3304e"/><circle cx="24" cy="16" r="4" fill="#a8152e"/>',
    '<path d="M10 20h24v12a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8z" fill="#47aeb0"/><path d="M34 24h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#47aeb0" stroke-width="3"/><path d="M16 8c0 4 4 4 4 8M24 6c0 4 4 4 4 8" stroke="#c9c3e6" stroke-width="2" fill="none"/>',
    '<path d="M8 24L24 10l16 14" fill="#d4574e"/><rect x="12" y="24" width="24" height="16" fill="#f7e8d0"/><rect x="21" y="30" width="6" height="10" fill="#4f6fb3"/>',
    '<circle cx="18" cy="24" r="10" fill="#ff9124"/><circle cx="30" cy="26" r="10" fill="#ffad4d"/><path d="M28 14l4-4" stroke="#3e7d3b" stroke-width="3"/>',
    '<path d="M10 30c4-10 14-14 26-10-4 8-12 14-26 10z" fill="#dfe3ea"/><circle cx="34" cy="20" r="4" fill="#9099ae"/><path d="M37 20l5 1-5 2" fill="#f2a25c"/>',
  ];
  function startMemory() {
    const w = frame('mem', 'Xotira', { msg: 'Ikkita kartani oching. Juftini topsangiz, yana yurasiz.' });
    const deck = shuffle([...PICS.keys(), ...PICS.keys()]);
    let t = 0, open = [], lock = false, sc = [0, 0], found = 0;
    const g = el('div', 'bd mem');
    const cards = deck.map((k, i) => {
      const x = btn('', ''); x.setAttribute('aria-label', 'Karta ' + (i + 1));
      const cd = el('div', 'cd'), fr = el('div', 'fr'), bk = el('div', 'bk');
      fr.innerHTML = '<svg viewBox="0 0 48 48">' + PICS[k] + '</svg>'; cd.append(bk, fr); x.append(cd);
      x.addEventListener('click', () => { if (!lock && !open.includes(i) && !cards[i].classList.contains('got')) act(i); }); g.append(x); return x;
    });
    const act = mkAct(flip, mine(() => t), () => lock);
    w.append(g);
    function flip(i) {
      if (lock || open.includes(i) || cards[i].classList.contains('got')) return;
      cards[i].classList.add('on'); open.push(i); beep(700, .04);
      if (open.length < 2) return;
      const [a, b2] = open;
      if (deck[a] === deck[b2]) {
        [a, b2].forEach((k) => { cards[k].classList.add('got'); cards[k].style.setProperty('--pc', P[t].color); });
        open = []; sc[t]++; found++; setScore(sc[0], sc[1]); beep(880, .15);
        if (found === PICS.length) return finish('mem', sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1, startMemory, sc[0] + ' : ' + sc[1]);
        msg(P[t].name + ' topdi! Yana yuradi.');
      } else {
        lock = true;
        setTimeout(() => { cards[a].classList.remove('on'); cards[b2].classList.remove('on'); open = []; lock = false; t ^= 1; setTurn(t); msg(turnMsg(t)); flushQ(); }, 900);
      }
    }
  }

  /* ---------- 9. Mahjong (juftlab olish, navbat bilan) ---------- */
  const MJ_COL = ['#2c4fa3', '#e3304e', '#2e7d4f'];
  function mjFace(k) { // 0-8 nuqtalar, 9-17 bambuk, 18 gul, 19 yulduz, 20 oy
    if (k < 9) {
      const n = k + 1, pos = { 1: [[12, 16]], 2: [[12, 8], [12, 24]], 3: [[6, 6], [12, 16], [18, 26]], 4: [[7, 8], [17, 8], [7, 24], [17, 24]], 5: [[7, 8], [17, 8], [12, 16], [7, 24], [17, 24]], 6: [[7, 6], [17, 6], [7, 16], [17, 16], [7, 26], [17, 26]], 7: [[6, 5], [12, 9], [18, 13], [7, 20], [17, 20], [7, 27], [17, 27]], 8: [[7, 4], [17, 4], [7, 12], [17, 12], [7, 20], [17, 20], [7, 28], [17, 28]], 9: [[5, 6], [12, 6], [19, 6], [5, 16], [12, 16], [19, 16], [5, 26], [12, 26], [19, 26]] }[n];
      return '<svg viewBox="0 0 24 32">' + pos.map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="' + (n === 1 ? 7 : n > 6 ? 2.6 : 3.2) + '" fill="' + MJ_COL[(i + n) % 3] + '"/>').join('') + '</svg>';
    }
    if (k < 18) {
      const n = k - 8, cols = n <= 3 ? n : 3, rows = Math.ceil(n / 3); let s = '';
      for (let i = 0; i < n; i++) { const c = i % cols, r = (i / cols) | 0, x = 12 + (c - (Math.min(cols, n - r * cols) - 1) / 2) * 7, y = 16 + (r - (rows - 1) / 2) * 10; s += '<rect x="' + (x - 2) + '" y="' + (y - 4.5) + '" width="4" height="9" rx="1.5" fill="' + (i === 0 && n === 1 ? '#e3304e' : '#2e7d4f') + '"/>'; }
      return '<svg viewBox="0 0 24 32">' + s + '<text x="22" y="30" font-size="6" text-anchor="end" fill="#8a7b5e" font-weight="700">' + n + '</text></svg>';
    }
    if (k === 18) return '<svg viewBox="0 0 24 32"><g fill="#ff8fa3"><circle cx="12" cy="10" r="4.5"/><circle cx="7" cy="15" r="4.5"/><circle cx="17" cy="15" r="4.5"/><circle cx="9" cy="21" r="4.5"/><circle cx="15" cy="21" r="4.5"/></g><circle cx="12" cy="16" r="3" fill="#f2c14e"/></svg>';
    if (k === 19) return '<svg viewBox="0 0 24 32"><path d="M12 5l2.6 5.6 6 .7-4.5 4 1.3 6L12 18.3 6.6 21.3l1.3-6-4.5-4 6-.7z" fill="#f2c14e" stroke="#c9a14a"/></svg>';
    return '<svg viewBox="0 0 24 32"><path d="M15 6a10 10 0 1 0 5 17A8 8 0 0 1 15 6z" fill="#7656ad"/></svg>';
  }
  const mjVal = (k) => (k < 9 ? k + 1 : k < 18 ? k - 8 : 10); // gul, yulduz, oy: 10 ochko
  function mjLayout() {
    const pos = [];
    for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) pos.push([x, y, 0]);
    for (let y = 1; y < 5; y++) for (let x = 1; x < 7; x++) pos.push([x, y, 1]);
    for (let y = 2; y < 4; y++) for (let x = 2; x < 6; x++) pos.push([x, y, 2]);
    return pos; // 80 ta tosh = 40 juft: har o'yinchiga teng yurish
  }
  function startMahjong() {
    const w = frame('mj', 'Mahjong', { msg: 'Navbat bilan bir xil ochiq juftni oling. Ochko tosh raqamiga teng, gul, yulduz va oy 10 ochko. Ochiq tosh: ustida tosh yo‘q va bir yoni bo‘sh.' });
    const pos = mjLayout();
    let tiles = null;
    const freeIn = (list, alive) => list.filter((a) => alive.has(a) && isFree(a, alive));
    function isFree(a, alive) {
      const [x, y, z] = pos[a];
      for (const b2 of alive) { if (b2 === a) continue; const [bx, by, bz] = pos[b2]; if (bz === z + 1 && Math.abs(bx - x) < 1 && Math.abs(by - y) < 1) return false; }
      let L = false, Rr = false;
      for (const b2 of alive) { if (b2 === a) continue; const [bx, by, bz] = pos[b2]; if (bz === z && Math.abs(by - y) < 1) { if (Math.abs(bx - (x - 1)) < .01) L = true; if (Math.abs(bx - (x + 1)) < .01) Rr = true; } }
      return !(L && Rr);
    }
    function deal(ids, kinds) { // teskari yig'ish: har doim yechimi bor
      for (let tries = 0; tries < 80; tries++) {
        const ks = shuffle(kinds.slice()), left = new Set(ids), out = new Map(); let ok = true;
        for (const k of ks) {
          const fr = freeIn([...left], left); if (fr.length < 2) { ok = false; break; }
          shuffle(fr); const a = fr[0], b2 = fr[1]; // ikkalasi bir vaqtda ochiq bo'lishi shart
          left.delete(a); left.delete(b2); out.set(a, k); out.set(b2, k);
        }
        if (ok) return out;
      }
      return null;
    }
    const kindOf = Array(pos.length).fill(0);
    { const ks = []; for (let k = 0; k < 21; k++) ks.push(k); for (let k = 0; k < 19; k++) ks.push(k); // 40 juft
      const m = deal(pos.map((_, i) => i), ks);
      if (m) m.forEach((k, i) => { kindOf[i] = k; }); else pos.forEach((_, i) => { kindOf[i] = (i >> 1) % 21; }); }
    const alive = new Set(pos.map((_, i) => i));
    let t = 0, sel = -1, sc = [0, 0];
    const board = el('div', 'mj'); w.append(board);
    const tw = () => board.clientWidth / 8.6, th = () => tw() * 1.3;
    tiles = pos.map((p, i) => { const x = btn('tile', ''); x.innerHTML = mjFace(kindOf[i]); x.addEventListener('click', () => pickTile(i)); board.append(x); return x; });
    const online = !!ON;
    function pickTile(i) {
      if (!online) return tap(i);
      if (!ON) return;
      if (t !== ON.me) { msg(turnMsg(t)); return; }
      if (!alive.has(i) || !isFree(i, alive)) { msg('Bu tosh yopiq'); return; }
      if (sel < 0 || sel === i) { sel = sel === i ? -1 : i; beep(640, .04); draw(); return; }
      const a = sel; sel = -1; draw(); mjAct('pair', a, i);
    }
    const mjAct = mkAct((k, a, b2) => {
      if (k === 'shuffle') { reshuffle(); msg('Aralashtirildi. ' + turnMsg(t)); return; }
      if (!alive.has(a) || !isFree(a, alive) || a === b2) return;
      sel = a; tap(b2); if (sel === a) { sel = -1; draw(); }
    }, mine(() => t));
    function layout() {
      const W = tw(), Ht = th();
      board.style.height = (6 * Ht + 14) + 'px';
      tiles.forEach((x, i) => { const [px, py, pz] = pos[i]; x.style.width = (W - 2) + 'px'; x.style.height = (Ht - 2) + 'px'; x.style.left = (px * W + 10 - pz * 4) + 'px'; x.style.top = (py * Ht + 10 - pz * 5) + 'px'; x.style.zIndex = pz * 100 + Math.round(py * 10) + px; });
    }
    function draw() {
      tiles.forEach((x, i) => { x.hidden = !alive.has(i); x.classList.toggle('blk', alive.has(i) && !isFree(i, alive)); x.classList.toggle('sel', i === sel); x.classList.remove('hint'); });
      setScore(sc[0], sc[1]); setTurn(t);
    }
    function pairs() { const fr = freeIn([...alive], alive), out = []; for (let i = 0; i < fr.length; i++) for (let j = i + 1; j < fr.length; j++) if (kindOf[fr[i]] === kindOf[fr[j]]) out.push([fr[i], fr[j]]); return out; }
    function tap(i) {
      if (!alive.has(i) || !isFree(i, alive)) { msg('Bu tosh yopiq'); return; }
      if (sel < 0 || sel === i) { sel = sel === i ? -1 : i; beep(640, .04); draw(); return; }
      if (kindOf[sel] === kindOf[i]) {
        const v = mjVal(kindOf[i]); alive.delete(sel); alive.delete(i); sc[t] += v; sel = -1; beep(880, .1);
        if (!alive.size) { draw(); return finish('mj', sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1, startMahjong, sc[0] + ' : ' + sc[1]); }
        t ^= 1; draw();
        if (pairs().length) msg(P[1 - t].name + ' +' + v + ' ochko. ' + turnMsg(t)); else { reshuffle(); msg('Ochiq juft qolmagan edi, toshlar aralashtirildi. ' + turnMsg(t)); }
      } else { sel = -1; beep(220, .12, .05, 'square'); t ^= 1; draw(); msg('Bir xil emas! ' + turnMsg(t)); }
    }
    const row = el('div', 'gcrow');
    row.append(btn('gb', 'Yordam', () => { const p = pairs(); if (p.length) p[0].forEach((k) => tiles[k].classList.add('hint')); else msg('Ochiq juft yo‘q. «Aralashtirish»ni bosing.'); }),
      btn('gb', 'Aralashtirish', () => { if (ON) { mjAct('shuffle'); return; } reshuffle(); msg('Aralashtirildi. ' + turnMsg(t)); }));
    function reshuffle() { // qolgan toshlarni yechimi bor holda qayta tarqatish
      const ids = [...alive], ks = []; const seen = new Map();
      ids.forEach((i) => seen.set(kindOf[i], (seen.get(kindOf[i]) || 0) + 1));
      seen.forEach((n, k) => { for (let j = 0; j < n / 2; j++) ks.push(k); });
      const m = deal(ids, ks);
      if (m) m.forEach((k, i) => { kindOf[i] = k; }); else { const all = shuffle(ids.map((i) => kindOf[i])); ids.forEach((i, j) => { kindOf[i] = all[j]; }); }
      ids.forEach((i) => { tiles[i].innerHTML = mjFace(kindOf[i]); }); sel = -1; draw();
    }
    w.append(row);
    layout(); draw();
    const ro = new ResizeObserver(layout); ro.observe(board);
    cur = { id: 'mj', stop: () => ro.disconnect(), test: { alive, kindOf, pairs, tap } };
  }

  /* ---------- 10. Dengiz jangi ---------- */
  function startBattleship() {
    const N = 10, SHIPS = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
    const w = frame('bs', 'Dengiz jangi', { msg: '' });
    const rngFor = (p, k) => (ON ? mulberry(ON.seed * 31 + ON.n * 997 + p * 7 + k * 131) : Math.random);
    function place(rng) { // kemalar bir-biriga tegmaydi
      const rr0 = rng || Math.random;
      for (let tries = 0; tries < 200; tries++) {
        const g = Array(N * N).fill(-1), ships = []; let ok = true;
        for (const L of SHIPS) {
          let put = false;
          for (let k = 0; k < 300 && !put; k++) {
            const hz = rr0() < .5, r = (rr0() * (hz ? N : N - L + 1)) | 0, c = (rr0() * (hz ? N - L + 1 : N)) | 0, cells = [];
            for (let j = 0; j < L; j++) cells.push((r + (hz ? 0 : j)) * N + c + (hz ? j : 0));
            const clear = cells.every((q) => { const qr = (q / N) | 0, qc = q % N; for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) { const rr = qr + a, cc = qc + b2; if (rr >= 0 && rr < N && cc >= 0 && cc < N && g[rr * N + cc] >= 0) return false; } return true; });
            if (clear) { cells.forEach((q) => { g[q] = ships.length; }); ships.push({ cells, hits: 0 }); put = true; }
          }
          if (!put) { ok = false; break; }
        }
        if (ok) return { g, ships, shots: Array(N * N).fill(0) };
      }
      return null;
    }
    const rc = [0, 0], ready = [false, false];
    const F = [place(rngFor(0, 0)), place(rngFor(1, 0))];
    let t = 0, phase = 'place', over = false;
    function grid(f, own, small, onTap) {
      const g = el('div', 'bd bs' + (small ? ' small' : ''));
      for (let i = 0; i < N * N; i++) {
        const x = btn('', ''), s = f.shots[i];
        if (own && f.g[i] >= 0) x.classList.add('ship');
        if (s === 1) x.classList.add('miss');
        if (s === 2) { x.classList.add('hit'); if (f.ships[f.g[i]].hits === f.ships[f.g[i]].cells.length) x.classList.add('sunk'); }
        if (onTap) x.addEventListener('click', () => onTap(i));
        g.append(x);
      }
      return g;
    }
    const sunk = (f) => f.ships.filter((s) => s.hits === s.cells.length).length;
    function handover(text, next) {
      const h = el('div', 'ho'), c = el('div');
      c.append(el('h3', '', text), el('p', 'gcmsg', 'Ekranni raqibingiz ko‘rmasin.'), btn('gb pri', 'Tayyorman', () => { h.remove(); next(); }));
      h.append(c); body.append(h);
    }
    // onlayn: har kim faqat o'z kemalarini ko'radi
    const bsAct = mkAct((k, a) => {
      if (k === 'reroll' && phase === 'place' && !ready[a]) { rc[a]++; F[a] = place(rngFor(a, rc[a])); }
      else if (k === 'ready' && phase === 'place') { ready[a] = true; if (ready[0] && ready[1]) { phase = 'fight'; t = 0; beep(520, .2); } }
      else if (k === 'shot' && phase === 'fight') { shoot(a); return; }
      render();
    }, (w, k, a) => (k === 'shot' ? phase === 'fight' && t === w : phase === 'place' && a === w));
    function renderOnline() {
      const me = ON.me;
      w.textContent = ''; setTurn(phase === 'fight' ? t : -1); setScore(sunk(F[1]), sunk(F[0]));
      if (phase === 'place') {
        if (ready[me]) { msg(ready[1 - me] ? '' : P[1 - me].name + ' kemalarini joylashtirmoqda…'); w.append(grid(F[me], true, false)); return; }
        msg('Kemalaringiz joylashuvi. Yoqmasa, qayta joylang. ' + (ready[1 - me] ? P[1 - me].name + ' tayyor.' : ''));
        w.append(grid(F[me], true, false));
        const row = el('div', 'gcrow');
        row.append(btn('gb', 'Boshqacha joylash', () => bsAct('reroll', me)), btn('gb pri', 'Tayyor', () => bsAct('ready', me)));
        w.append(row);
      } else {
        msg(t === me ? 'Raqib maydoniga o‘q uzing. Tegsa, yana otasiz.' : P[t].name + ' o‘q uzmoqda…');
        w.append(grid(F[1 - me], false, false, (i) => { if (!over && !F[1 - me].shots[i]) bsAct('shot', i); }), el('p', 'keys', 'Sizning kemalaringiz:'), grid(F[me], true, true));
      }
    }
    function render() {
      if (ON) return renderOnline();
      w.textContent = ''; setTurn(t); setScore(sunk(F[1]), sunk(F[0]));
      if (phase === 'place') {
        msg(P[t].name + ', kemalaringiz joylashuvi. Yoqmasa, qayta joylang.');
        w.append(grid(F[t], true, false));
        const row = el('div', 'gcrow');
        row.append(btn('gb', 'Boshqacha joylash', () => { F[t] = place(); render(); }), btn('gb pri', 'Tayyor', () => {
          if (t === 0) { t = 1; handover('Telefonni ' + P[1].name + 'ga bering', render); } else { t = 0; phase = 'fight'; handover('Jang boshlanadi! Telefon ' + P[0].name + 'da', render); }
        }));
        w.append(row);
      } else {
        msg(P[t].name + ', raqib maydoniga o‘q uzing. Tegsa, yana otasiz.');
        const foe = F[1 - t];
        w.append(grid(foe, false, false, shoot), el('p', 'keys', 'Sizning kemalaringiz:'), grid(F[t], true, true));
      }
    }
    function shoot(i) {
      if (over) return;
      const foe = F[1 - t]; if (foe.shots[i]) return;
      if (foe.g[i] >= 0) {
        foe.shots[i] = 2; const s = foe.ships[foe.g[i]]; s.hits++; beep(300, .2, .06, 'sawtooth');
        if (s.hits === s.cells.length) { // cho'kkan kema atrofi ochiladi
          s.cells.forEach((q) => { const qr = (q / N) | 0, qc = q % N; for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) { const rr = qr + a, cc = qc + b2; if (rr >= 0 && rr < N && cc >= 0 && cc < N && foe.shots[rr * N + cc] === 0) foe.shots[rr * N + cc] = 1; } });
        }
        render();
        if (sunk(foe) === foe.ships.length) { over = true; return finish('bs', t, startBattleship, 'Barcha kemalar cho‘kdi!'); }
        msg((s.hits === s.cells.length ? 'Kema cho‘kdi! ' : 'Tegdi! ') + (ON && t !== ON.me ? P[t].name + ' yana otadi.' : 'Yana oting.'));
      } else {
        foe.shots[i] = 1; beep(200, .1);
        if (ON) { t ^= 1; render(); return; }
        render(); msg('Yaqin emas...');
        setTimeout(() => { t ^= 1; handover('Telefonni ' + P[t].name + 'ga bering', render); }, 650);
      }
    }
    render();
  }

  /* ---------- 11-12. Air hockey va Ping-pong (jonli, bir ekranda) ---------- */
  function realtime(id, name, cfg) {
    const w = frame(id, name, { msg: cfg.help });
    const cv = el('canvas', 'cv'), ctx = cv.getContext('2d'); w.append(cv, el('p', 'keys', cfg.keys));
    const WN = 1, HN = 1.6; let scale = 1, raf = 0, last = 0, sc = [0, 0], over = false, pause = 0;
    function fit() {
      const r = body.getBoundingClientRect(), maxH = r.height - 110, maxW = r.width - 24;
      const wpx = Math.max(160, Math.min(maxW, maxH / HN, 460)), dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      cv.style.width = wpx + 'px'; cv.style.height = wpx * HN + 'px'; cv.width = Math.round(wpx * dpr); cv.height = Math.round(wpx * HN * dpr); scale = cv.width;
    }
    const ptr = new Map(), keys = new Set();
    const net = ON, host = !net || net.me === 0, flip = !!net && net.me === 1; // ikkinchi telefonda maydon aylantirib ko'rsatiladi
    const toN = (e) => { const r = cv.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * WN, y = (e.clientY - r.top) / r.height * HN; return flip ? [WN - x, HN - y] : [x, y]; };
    const own = (y) => (net ? net.me : y > HN / 2 ? 0 : 1);
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* bo'sh */ } const p = toN(e); ptr.set(e.pointerId, { who: own(p[1]), p }); });
    cv.addEventListener('pointermove', (e) => { const q = ptr.get(e.pointerId); if (q) q.p = toN(e); else if (e.pointerType === 'mouse') { const p = toN(e); ptr.set('m', { who: net ? net.me : 0, p }); } });
    const up = (e) => ptr.delete(e.pointerId); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    const kd = (e) => { if (e.target && e.target.closest && e.target.closest('input,textarea')) return; if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyA', 'KeyD', 'KeyW', 'KeyS'].includes(e.code)) { keys.add(e.code); e.preventDefault(); } };
    const ku = (e) => keys.delete(e.code);
    addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
    const st = cfg.init();
    // onlayn: klaviatura doim o'z to'qmog'imni boshqaradi (ikkinchi telefonda yo'nalish teskari)
    const ARROWS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], WASD = ['KeyA', 'KeyD', 'KeyW', 'KeyS'];
    const myKeys = () => { const k = new Set(); for (const c of keys) { const i = ARROWS.indexOf(c) >= 0 ? ARROWS.indexOf(c) : WASD.indexOf(c); if (i >= 0) k.add((net && net.me === 1 ? WASD : ARROWS)[flip ? [1, 0, 3, 2][i] : i]); } return k; };
    let sendT = 0, gpos = null;
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(.033, (ts - (last || ts)) / 1000); last = ts;
      if (!over) {
        const target = [null, null];
        for (const q of ptr.values()) target[q.who] = q.p;
        if (host) {
          if (net && net.rtIn && Array.isArray(net.rtIn.t)) target[1] = net.rtIn.t;
          if (pause > 0) pause -= dt; else { const g = cfg.step(st, dt, target, net ? myKeys() : keys); if (g === 0 || g === 1) { sc[g]++; setScore(sc[0], sc[1]); beep(g ? 330 : 660, .25, .06); pause = .8; cfg.reset(st, g); if (sc[g] >= 7) { over = true; if (net) NETA.sendRt({ s: cfg.pack(st), sc, ov: g }); finish(id, g, () => realtime(id, name, cfg)); } } }
          if (net && !over && (sendT -= dt) <= 0) { sendT = .05; NETA.sendRt({ s: cfg.pack(st), sc, ov: -1 }); }
        } else {
          // ikkinchi telefon: o'z to'qmog'ini darhol ko'radi, qolganini birinchi telefondan oladi
          const k = myKeys(), km = keyMove(k, 'KeyA', 'KeyD', 'KeyW', 'KeyS');
          if (!gpos) gpos = cfg.mine(st).slice();
          if (target[1]) gpos = target[1].slice(); else if (km[0] || km[1]) { gpos[0] += km[0] * dt * 1.4; gpos[1] += km[1] * dt * 1.4; }
          gpos = cfg.clampMine(gpos);
          const R0 = net.rtIn;
          if (R0 && R0.s && net.rtNew) { net.rtNew = false; cfg.unpack(st, R0.s); if (Array.isArray(R0.sc)) { sc = R0.sc.slice(); setScore(sc[0], sc[1]); } if (R0.ov === 0 || R0.ov === 1) { over = true; finish(id, R0.ov, () => realtime(id, name, cfg)); } }
          else cfg.drift(st, dt);
          cfg.setMine(st, gpos);
          if ((sendT -= dt) <= 0) { sendT = .05; NETA.sendRt({ t: gpos.map((v) => Math.round(v * 1000) / 1000) }); }
        }
      }
      if (flip) ctx.setTransform(-scale, 0, 0, -scale, scale * WN, scale * HN); else ctx.setTransform(scale, 0, 0, scale, 0, 0);
      cfg.draw(ctx, st, WN, HN);
    }
    fit(); const ro = new ResizeObserver(fit); ro.observe(body);
    raf = requestAnimationFrame(loop); setTurn(-1);
    cur = { id, test: { st, sc: () => sc, over: () => over }, stop: () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); } };
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function keyMove(keys, l, r, u, d) { return [(keys.has(r) ? 1 : 0) - (keys.has(l) ? 1 : 0), (keys.has(d) ? 1 : 0) - (keys.has(u) ? 1 : 0)]; }
  function startAirHockey() {
    const HN = 1.6, MR = .075, PR = .045, GW = .34;
    realtime('ah', 'Air hockey', {
      help: ON ? 'Barmog‘ingiz bilan pastdagi to‘qmog‘ingizni suring. 7 ta gol kiritgan yutadi.' : 'Barmog‘ingiz bilan o‘z yarmingizdagi to‘qmoqni suring. 7 ta gol kiritgan yutadi.',
      keys: ON ? 'Kompyuterda: sichqoncha yoki strelkalar.' : 'Kompyuterda: pastki o‘yinchi sichqoncha yoki strelkalar, yuqoridagi W A S D.',
      init: () => ({ m: [{ x: .5, y: HN - .2, vx: 0, vy: 0 }, { x: .5, y: .2, vx: 0, vy: 0 }], p: { x: .5, y: HN / 2, vx: 0, vy: 0 } }),
      pack: (s) => [s.m[0].x, s.m[0].y, s.m[1].x, s.m[1].y, s.p.x, s.p.y, s.p.vx, s.p.vy].map((v) => Math.round(v * 1000) / 1000),
      unpack: (s, a) => { if (!Array.isArray(a)) return; s.m[0].x = a[0]; s.m[0].y = a[1]; s.p.x = a[4]; s.p.y = a[5]; s.p.vx = a[6]; s.p.vy = a[7]; },
      drift: (s, dt) => { const p = s.p; p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < PR || p.x > 1 - PR) { p.vx = -p.vx; p.x = clamp(p.x, PR, 1 - PR); } },
      mine: (s) => [s.m[1].x, s.m[1].y],
      clampMine: (g) => [clamp(g[0], MR, 1 - MR), clamp(g[1], MR, HN / 2 - MR)],
      setMine: (s, g) => { s.m[1].x = g[0]; s.m[1].y = g[1]; },
      reset: (s, scorer) => { s.p = { x: .5, y: scorer === 0 ? HN / 2 - .2 : HN / 2 + .2, vx: 0, vy: 0 }; },
      step: (s, dt, target, keys) => {
        s.m.forEach((m, i) => {
          const ox = m.x, oy = m.y, km = i === 0 ? keyMove(keys, 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown') : keyMove(keys, 'KeyA', 'KeyD', 'KeyW', 'KeyS');
          if (target[i]) { m.x += (target[i][0] - m.x) * Math.min(1, dt * 25); m.y += (target[i][1] - m.y) * Math.min(1, dt * 25); }
          else { m.x += km[0] * dt * 1.4; m.y += km[1] * dt * 1.4; }
          m.x = clamp(m.x, MR, 1 - MR); m.y = i === 0 ? clamp(m.y, HN / 2 + MR, HN - MR) : clamp(m.y, MR, HN / 2 - MR);
          m.vx = (m.x - ox) / Math.max(dt, 1e-3); m.vy = (m.y - oy) / Math.max(dt, 1e-3);
        });
        const p = s.p; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(.6, dt); p.vy *= Math.pow(.6, dt);
        if (p.x < PR) { p.x = PR; p.vx = Math.abs(p.vx); } if (p.x > 1 - PR) { p.x = 1 - PR; p.vx = -Math.abs(p.vx); }
        const inGoal = Math.abs(p.x - .5) < GW / 2;
        if (p.y < PR && !inGoal) { p.y = PR; p.vy = Math.abs(p.vy); } if (p.y > HN - PR && !inGoal) { p.y = HN - PR; p.vy = -Math.abs(p.vy); }
        if (p.y < -PR) return 0; if (p.y > HN + PR) return 1;
        for (const m of s.m) {
          const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
          if (d < MR + PR && d > 0) {
            const nx = dx / d, ny = dy / d; p.x = m.x + nx * (MR + PR); p.y = m.y + ny * (MR + PR);
            const rv = (p.vx - m.vx) * nx + (p.vy - m.vy) * ny;
            if (rv < 0) { p.vx -= 1.9 * rv * nx; p.vy -= 1.9 * rv * ny; beep(900, .03, .03); }
            const sp = Math.hypot(p.vx, p.vy); if (sp > 3.2) { p.vx *= 3.2 / sp; p.vy *= 3.2 / sp; }
          }
        }
        return -1;
      },
      draw: (c, s, W, H) => {
        c.fillStyle = '#1f5f8a'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = .006; c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
        c.beginPath(); c.arc(W / 2, H / 2, .14, 0, 7); c.stroke();
        c.fillStyle = '#0f0c26'; c.fillRect(.5 - GW / 2, 0, GW, .02); c.fillRect(.5 - GW / 2, H - .02, GW, .02);
        c.strokeStyle = '#ff8fa3'; c.beginPath(); c.arc(.5, H, .18, Math.PI, 0); c.stroke(); c.strokeStyle = '#7fb2ff'; c.beginPath(); c.arc(.5, 0, .18, 0, Math.PI); c.stroke();
        s.m.forEach((m, i) => { c.fillStyle = P[i].color; c.beginPath(); c.arc(m.x, m.y, MR, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(m.x, m.y, MR * .45, 0, 7); c.fill(); });
        c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(s.p.x, s.p.y, PR, 0, 7); c.fill();
      },
    });
  }
  function startPong() {
    const HN = 1.6, PW = .24, PH = .025, BR = .02;
    realtime('pp', 'Ping-pong', {
      help: ON ? 'Barmog‘ingizni chapga-o‘ngga suring: pastdagi raketka sizniki. 7 ochko olgan yutadi.' : 'O‘z yarmingizda barmog‘ingizni chapga-o‘ngga suring. 7 ochko olgan yutadi.',
      keys: ON ? 'Kompyuterda: sichqoncha yoki ← →.' : 'Kompyuterda: pastki o‘yinchi sichqoncha yoki ← →, yuqoridagi A va D.',
      init: () => ({ x: [.5, .5], b: { x: .5, y: HN / 2, vx: .35, vy: .75 } }),
      reset: (s, scorer) => { s.b = { x: .5, y: HN / 2, vx: (RND() - .5) * .6, vy: scorer === 0 ? -.75 : .75 }; },
      pack: (s) => [s.x[0], s.x[1], s.b.x, s.b.y, s.b.vx, s.b.vy].map((v) => Math.round(v * 1000) / 1000),
      unpack: (s, a) => { if (!Array.isArray(a)) return; s.x[0] = a[0]; s.b.x = a[2]; s.b.y = a[3]; s.b.vx = a[4]; s.b.vy = a[5]; },
      drift: (s, dt) => { const b = s.b; b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < BR || b.x > 1 - BR) { b.vx = -b.vx; b.x = clamp(b.x, BR, 1 - BR); } },
      mine: (s) => [s.x[1], .08],
      clampMine: (g) => [clamp(g[0], PW / 2, 1 - PW / 2), .08],
      setMine: (s, g) => { s.x[1] = g[0]; },
      step: (s, dt, target, keys) => {
        for (const i of [0, 1]) {
          const k = i === 0 ? keyMove(keys, 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown') : keyMove(keys, 'KeyA', 'KeyD', 'KeyW', 'KeyS');
          if (target[i]) s.x[i] += (target[i][0] - s.x[i]) * Math.min(1, dt * 20); else s.x[i] += k[0] * dt * 1.3;
          s.x[i] = clamp(s.x[i], PW / 2, 1 - PW / 2);
        }
        const b = s.b; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < BR) { b.x = BR; b.vx = Math.abs(b.vx); } if (b.x > 1 - BR) { b.x = 1 - BR; b.vx = -Math.abs(b.vx); }
        const pys = [HN - .08, .08];
        for (const i of [0, 1]) {
          const py = pys[i], dir = i === 0 ? 1 : -1;
          if (dir * b.vy > 0 && Math.abs(b.y - py) < PH / 2 + BR && Math.abs(b.x - s.x[i]) < PW / 2 + BR) {
            const off = (b.x - s.x[i]) / (PW / 2), sp = Math.min(2.6, Math.hypot(b.vx, b.vy) * 1.06);
            b.vx = off * sp * .75; b.vy = -dir * Math.sqrt(Math.max(.2, sp * sp - b.vx * b.vx)); b.y = py - dir * (PH / 2 + BR); beep(760, .03, .03);
          }
        }
        if (b.y < -BR) return 0; if (b.y > HN + BR) return 1;
        return -1;
      },
      draw: (c, s, W, H) => {
        c.fillStyle = '#2e7d6b'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = .006; c.strokeRect(.01, .01, W - .02, H - .02);
        c.setLineDash([.02, .02]); c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); c.setLineDash([]);
        [[0, H - .08], [1, .08]].forEach(([i, py]) => { c.fillStyle = P[i].color; c.fillRect(s.x[i] - PW / 2, py - PH / 2, PW, PH); });
        c.fillStyle = '#fffaf2'; c.beginPath(); c.arc(s.b.x, s.b.y, BR, 0, 7); c.fill();
      },
    });
  }

  /* ---------- Ochish va yopish ---------- */
  const dropInvite = () => { if (NETA && body.querySelector('.gcwait')) NETA.cancel(); };
  function close() { dropInvite(); leaveOnline(); stopCur(); root.classList.remove('on'); root.setAttribute('aria-hidden', 'true'); if (api.onClose) api.onClose(); }
  let api = {};
  bBack.addEventListener('click', () => { leaveOnline(); menu(); });
  bClose.addEventListener('click', close);
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  window.GameClub = {
    open(o = {}) {
      if (ON && root.classList.contains('on')) return; // onlayn o'yin davom etyapti
      api = o; NETA = o.net || null; mount(); drawChat();
      mode = NETA && NETA.can() && NETA.mateOn() ? 'online' : 'local';
      P[0].name = (o.p1 || 'Men').slice(0, 16); P[1].name = (o.p2 || 'Sherigim').slice(0, 16);
      root.classList.add('on'); root.setAttribute('aria-hidden', 'false'); menu();
      const gg = o.game && GAMES.find((x) => x[0] === o.game);
      if (gg) { if (NETA && NETA.can()) mode === 'online' ? (NETA.invite(gg[0]), waiting(gg[0])) : gg[3](); else gg[3](); }
      setTimeout(() => bClose.focus(), 50);
    },
    // Sayt chaqiradi: sherigingiz taklifni qabul qildi yoki sahifa qayta ochildi
    startOnline(o) {
      if (o.net) NETA = o.net;
      if (!NETA) return;
      if (ON && ON.seed === o.seed && ON.g === o.g) return;
      if (o.p1) api = Object.assign({}, api, { p1: o.p1, p2: o.p2 });
      if (o.onChat) api = Object.assign({}, api, { onChat: o.onChat });
      P[0].name = (o.names[0] || 'O‘yinchi 1').slice(0, 16); P[1].name = (o.names[1] || 'O‘yinchi 2').slice(0, 16);
      ON = { g: o.g, me: o.me, seed: o.seed | 0, n: 0, queue: [], over: false, rtIn: null, rtNew: false };
      mount(); root.classList.add('on'); root.setAttribute('aria-hidden', 'false');
      beginRound();
    },
    move: netMove,
    rt(o) { if (ON && o) { ON.rtIn = o; ON.rtNew = true; } },
    ended(text) {
      if (!ON) { if (root.classList.contains('on') && body.querySelector('.gcwait')) { menu(); banner('Taklif qabul qilinmadi', text, null); } return; }
      const wasOver = ON.over; ON = null; RND = Math.random; stopCur();
      P[0].name = api.p1 || 'Men'; P[1].name = api.p2 || 'Sherigim';
      const old = body.querySelector('.ban');
      if (wasOver && old) { const a = old.querySelector('.gb.pri'); if (a) a.remove(); const p = old.querySelector('p'); if (p) p.textContent = text; }
      else banner('O‘yin to‘xtadi', text, null);
    },
    close,
    inOnline: () => !!ON,
    chat(o) { chatInfo = o || null; drawChat(); },
    isOpen: () => root.classList.contains('on'),
    games: GAMES.map((g) => g[0]),
    names: Object.fromEntries(GAMES.map((g) => [g[0], g[1]])),
    note(text) { const n = body.querySelector('.gcnet'); if (n && ON) n.textContent = text || 'Onlayn o‘yin: ' + P[0].name + ' va ' + P[1].name; },
    _start: (id) => { const g = GAMES.find((x) => x[0] === id); if (g) g[3](); },
    _cur: () => cur,
  };
})();
