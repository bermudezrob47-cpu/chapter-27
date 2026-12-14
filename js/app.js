/* =====================================================================
   THE MULTIVERSE OF YOU · CHAPTER 27 · app
   Renders the story from content.js and runs every interaction.
   ===================================================================== */
(() => {
  'use strict';

  const C = window.MOY;
  const P = window.MOY_PHOTOS || {};
  const SND = window.SND;
  const FX = window.FX;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const has = (slug) => !!(slug && P[slug]);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ------------------------------------------------------------------ state */
  const KEY = 'moy27.v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  const S = Object.assign({ done: {}, orders: {}, sound: true, sfx: true, calm: false, codename: 0 }, saved);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };

  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const calm = () => S.calm || mqReduce.matches;
  const applyCalm = () => {
    document.documentElement.classList.toggle('calm', calm());
    FX && FX.setCalm(calm());
  };

  const sfx = (name) => { if (S.sfx && SND) SND.sfx(name); };

  /* ------------------------------------------------------------------ icons */
  const svg = (p, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
  const ICON = {
    note: svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
    mute: svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/>'),
    lips: svg('<path d="M2 12c3-4 6-5 8-3 1-1 3-1 4 0 2-2 5-1 8 3-3 4-7 6-10 6S5 16 2 12z"/><path d="M2 12h20"/>'),
    shield: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    peace: svg('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 12l-6.4 6.4M12 12l6.4 6.4"/>'),
    drop: svg('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),
    eye: svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    aura: svg('<circle cx="12" cy="13" r="4.5"/><path d="M5.5 7.5a9 9 0 0 1 13 0M3 4.8a12.5 12.5 0 0 1 18 0"/><path d="M10.4 12.4h.01M13.6 12.4h.01"/>'),
    spark: svg('<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M19 5l-3.5 3.5M8.5 15.5L5 19"/>'),
    ff: svg('<path d="M4 6l8 6-8 6zM12 6l8 6-8 6z"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    replay: svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')
  };

  /* ------------------------------------------------------------------ progress */
  const MILESTONES = new Set();
  const addMs = (id) => MILESTONES.add(id);
  C.chapters.forEach((c) => addMs('seen:' + c.id));
  addMs('seen:cake');
  C.ch1.universes.forEach((u) => addMs('uni:' + u.id)); addMs('uni:prime');
  C.ch2.abilities.forEach((a) => addMs('ab:' + a.id));
  addMs('codename'); addMs('redact');
  addMs('film:' + C.ch3.featured.id);
  C.ch3.saga.films.forEach((f) => addMs('film:' + f.id));
  C.ch3.also.forEach((f) => addMs('film:' + f.id));
  addMs('quiz'); addMs('passport'); addMs('boarding');
  C.ch4.postcards.forEach((p, i) => addMs('card:' + i));
  addMs('check'); addMs('hold');
  C.ch7.reasons.forEach((r, i) => addMs('reason:' + i));
  addMs('cake'); addMs('letter'); addMs('credits'); addMs('post');
  C.stones.forEach((s) => addMs('stone:' + s.id));

  function pct() {
    let n = 0;
    MILESTONES.forEach((m) => { if (S.done[m]) n++; });
    return Math.round((n / MILESTONES.size) * 100);
  }
  function mark(id) {
    if (S.done[id]) return;
    S.done[id] = 1;
    save();
    updateProgress();
  }
  function updateProgress() {
    const p = pct();
    const fill = $('#progressFill'); if (fill) fill.style.width = p + '%';
    const ring = $('.hud-menu .ring-fg'); if (ring) ring.style.strokeDashoffset = String(100 - p);
    const hp = $('.hud-pct'); if (hp) hp.textContent = p;
    const bp = $('#bigPct'); if (bp) bp.textContent = p;
    const bb = $('#bigBar'); if (bb) bb.style.width = p + '%';
    $$('.scene-list [data-go]').forEach((b) => {
      const id = b.dataset.go;
      const ok = id === 'credits' ? S.done.credits : S.done['seen:' + id];
      b.classList.toggle('seen', !!ok);
    });
  }

  /* ------------------------------------------------------------------ photos */
  // Frames a photo inside a box of a given ratio, keeping the face (fx, fy) in view, with optional zoom.
  function ph(slug, o = {}) {
    const m = P[slug];
    if (!m) return '';
    const meta = C.photos[slug] || {};
    const A = m.w / m.h;
    const R = o.ratio || A;
    const z = o.z || 1;
    let w, h;
    if (A < R) { w = 100; h = (R / A) * 100; } else { h = 100; w = (A / R) * 100; }
    w *= z; h *= z;
    const fx = o.fx ?? meta.fx ?? 0.5;
    const fy = o.fy ?? meta.fy ?? 0.5;
    let l = 50 - fx * w;
    let t = 50 - fy * h;
    l = Math.min(0, Math.max(100 - w, l));
    t = Math.min(0, Math.max(100 - h, t));
    const px = Math.round((o.px || 420) * Math.max(w, h) / 100);
    let hot = '';
    if (o.hot && meta.hot) {
      hot = meta.hot.map((hp) => {
        const hx = l + hp.x * w, hy = t + hp.y * h;
        if (hx < 5 || hx > 95 || hy < 5 || hy > 95) return '';
        return `<button class="hot" type="button" style="left:${hx.toFixed(1)}%;top:${hy.toFixed(1)}%" data-say="${esc(hp.text)}" aria-label="Hidden note"><i></i></button>`;
      }).join('');
    }
    const alt = o.alt ?? meta.alt ?? '';
    const load = o.eager ? 'decoding="async"' : 'loading="lazy" decoding="async"';
    return `<span class="ph ${o.cls || ''}" style="aspect-ratio:${R.toFixed(4)}"><img src="assets/photos/${slug}-sm.webp" srcset="assets/photos/${slug}-sm.webp 640w, assets/photos/${slug}.webp 1400w" sizes="${px}px" alt="${esc(alt)}" ${load} draggable="false" style="width:${w.toFixed(2)}%;height:${h.toFixed(2)}%;left:${l.toFixed(2)}%;top:${t.toFixed(2)}%">${hot}</span>`;
  }

  /* ------------------------------------------------------------------ small UI helpers */
  let toastTimer = null;
  function toast(html, ms = 3000) {
    const t = $('#toast');
    t.innerHTML = html;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), ms);
  }

  const words = (text) => text.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
  const chapterMeta = (id) => C.chapters.find((c) => c.id === id);
  function head(id, lede, opts = {}) {
    const ch = chapterMeta(id);
    const eyebrow = opts.eyebrow || (ch.num === '·' ? ch.title : `Chapter ${ch.num}`);
    const title = opts.title || ch.title;
    return `<header class="ch-head">
      <p class="eyebrow rv">${eyebrow}</p>
      <h2 class="ch-title rv">${words(title)}</h2>
      ${lede ? `<p class="lede rv">${lede}</p>` : ''}
    </header>`;
  }

  const stoneBtn = (id, cls = '') => {
    const s = C.stones.find((x) => x.id === id);
    if (S.done['stone:' + id]) return '';
    return `<button class="stone ${cls}" type="button" data-stone="${id}" style="--sc:${s.color}" aria-label="Something is glowing here"><i></i></button>`;
  };

  /* ------------------------------------------------------------------ sheets (overlays) */
  function openSheet(html, { cls = '', origin = null, onClose = null, label = '' } = {}) {
    const root = $('#sheet-root');
    const el = document.createElement('div');
    el.className = `sheet ${cls}`;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    if (label) el.setAttribute('aria-label', label);
    el.innerHTML = `<div class="sheet-bg" data-close></div><div class="sheet-panel" tabindex="-1"><button class="sheet-x" type="button" data-close aria-label="${C.ui.close}">×</button>${html}</div>`;
    if (origin) {
      el.style.setProperty('--ox', origin.x + 'px');
      el.style.setProperty('--oy', origin.y + 'px');
    }
    root.appendChild(el);
    const prev = document.activeElement;
    document.body.classList.add('sheet-open');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add('open');
      $('.sheet-panel', el).focus({ preventScroll: true });
    }));
    const close = () => {
      if (el.classList.contains('closing')) return;
      el.classList.add('closing');
      el.classList.remove('open');
      setTimeout(() => {
        el.remove();
        if (!root.children.length) document.body.classList.remove('sheet-open');
        if (prev && prev.focus) prev.focus({ preventScroll: true });
        if (onClose) onClose();
      }, calm() ? 20 : 560);
    };
    el.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
    el._close = close;
    return el;
  }

  /* ------------------------------------------------------------------ reveal on scroll */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      revealIO.unobserve(el);
      if (el._onReveal) el._onReveal(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  const observeReveals = (root = document) => $$('.rv:not(.in)', root).forEach((n) => revealIO.observe(n));
  const onReveal = (el, fn) => { if (el) el._onReveal = fn; };

  /* ================================================================== HUD */
  function renderHUD() {
    $('#hud').innerHTML = `
      <button class="hud-logo" type="button" aria-label="${esc(C.opening.title)}, ${esc(C.opening.chapter)}"><span>MoY</span><b>27</b></button>
      <div class="hud-right">
        <button class="hud-stones" type="button" aria-label="${C.gauntlet.title}">${C.stones.map((s) => `<i class="sock ${S.done['stone:' + s.id] ? 'got' : ''}" data-sock="${s.id}" style="--sc:${s.color}"></i>`).join('')}</button>
        <button class="hud-btn hud-sound" type="button" aria-pressed="${S.sound}" aria-label="Soundtrack">${S.sound ? ICON.note : ICON.mute}</button>
        <button class="hud-btn hud-menu" type="button" aria-label="${C.ui.scenes}">
          <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="ring-bg"/><circle cx="18" cy="18" r="15.5" class="ring-fg" pathLength="100"/></svg>
          <span class="hud-pct">0</span>
        </button>
      </div>`;
    let taps = [];
    $('.hud-logo').addEventListener('click', (e) => {
      const now = Date.now();
      taps = taps.filter((t) => now - t < 1400).concat(now);
      if (taps.length >= 3) {
        taps = [];
        const r = e.currentTarget.getBoundingClientRect();
        FX.burst(r.left + r.width / 2, r.top + r.height / 2, ['#f2c46d', '#ff5d7d', '#fff']);
        sfx('chime');
        toast(C.ui.titleTap);
      } else if (taps.length === 1) {
        setTimeout(() => { if (taps.length === 1) $('#ch1').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }, 420);
      }
    });
    $('.hud-sound').addEventListener('click', () => setSound(!S.sound));
    $('.hud-menu').addEventListener('click', openScenes);
    $('.hud-stones').addEventListener('click', openGauntlet);
  }

  function setSound(on) {
    S.sound = on; save();
    if (on) { SND.init(); SND.startMusic(); toast(C.ui.soundOn, 1600); } else { SND.stopMusic(); toast(C.ui.soundOff, 1600); }
    syncSoundUI();
  }
  function syncSoundUI() {
    const on = S.sound;
    const b = $('.hud-sound');
    if (b) { b.setAttribute('aria-pressed', on); b.innerHTML = on ? ICON.note : ICON.mute; }
    const o = $('#optSound'); if (o) o.checked = on;
  }

  /* ================================================================== GATE (ticket) */
  function renderGate() {
    const g = C.gate;
    const seen = S.done['seen:ch1'];
    $('#gate').innerHTML = `
      <div class="gate-inner">
        <p class="preshow">${g.preshow}</p>
        <div class="ticket" id="ticket" role="button" tabindex="0" aria-label="${esc(g.tear)}">
          <div class="ticket-main">
            <span class="t-admit">${g.admit}</span>
            <span class="t-film">${g.film}</span>
            <dl class="t-rows">${g.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
            <span class="t-serial">No. 000027${C.herName ? ' · ' + esc(C.herName) : ''}</span>
          </div>
          <div class="ticket-stub" id="stub"><span class="t-stub-27">27</span><span class="t-stub-v">${g.admit}</span></div>
        </div>
        <button class="btn btn-gold" id="tearBtn" type="button">${g.tear}</button>
        <label class="switch"><input type="checkbox" id="soundChk" ${S.sound ? 'checked' : ''}><span class="switch-ui" aria-hidden="true"></span><span>${g.sound}</span></label>
        <p class="gate-note">${g.note}</p>
        ${seen ? `<button class="link-btn" id="skipOpening" type="button">Seen the opening? Skip to the story</button>` : ''}
      </div>`;
  }

  function bindGate() {
    const ticket = $('#ticket');
    const stub = $('#stub');
    let torn = false;
    const tear = (skip = false) => {
      if (torn) return;
      torn = true;
      S.sound = $('#soundChk').checked; save();
      SND.init();
      SND.setSfx(S.sfx);
      if (!S.sound) SND.stopMusic();
      // Ask YouTube to start the theme inside this tap (works on computers; iPhone needs a tap on the player itself)
      const theme = S.sound && SND.hasTheme() ? SND.tryTheme(calm() ? 1600 : 1400) : Promise.resolve(false);
      sfx('tear');
      ticket.classList.add('torn');
      setTimeout(() => $('#gate').classList.add('leaving'), calm() ? 40 : 650);
      const go = () => { if (skip === true) { if (S.sound) SND.startMusic(); enterStory(); } else playOpening(); };
      Promise.all([theme, wait(calm() ? 120 : 1450)]).then(([playing]) => {
        $('#gate').hidden = true;
        if (!S.sound || !SND.hasTheme()) { go(); return; }
        if (playing) { SND.ytMode('dock'); go(); return; }
        // the phone blocked it: show the player and let her press play
        let went = false;
        const once = (withMusic) => {
          if (went) return;
          went = true;
          if (withMusic) SND.ytMode('dock');
          else { SND.ytMode('hide'); S.sound = false; save(); syncSoundUI(); SND.stopMusic(); }
          go();
        };
        document.body.classList.add('is-booth');
        SND.ytMode('stage', () => { document.body.classList.remove('is-booth'); once(false); });
        SND.whenThemePlays().then((ok) => { document.body.classList.remove('is-booth'); once(ok); });
      });
    };
    $('#tearBtn').addEventListener('click', () => tear());
    ticket.addEventListener('click', () => tear());
    ticket.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tear(); } });
    const sk = $('#skipOpening'); if (sk) sk.addEventListener('click', () => tear(true));
    // drag the stub to tear it off
    let sx = null;
    stub.addEventListener('pointerdown', (e) => { sx = e.clientX; try { stub.setPointerCapture(e.pointerId); } catch (err) { /* ok */ } });
    stub.addEventListener('pointermove', (e) => {
      if (sx === null || torn) return;
      const dx = Math.max(0, e.clientX - sx);
      stub.style.transform = `translateX(${dx}px) rotate(${dx / 7}deg)`;
      if (dx > 70) { sx = null; tear(); }
    });
    const up = () => { sx = null; if (!torn) stub.style.transform = ''; };
    stub.addEventListener('pointerup', up);
    stub.addEventListener('pointercancel', up);
  }

  /* ================================================================== OPENING CREDITS */
  let opTimers = [];
  function renderOpening() {
    const o = C.opening;
    const frames = o.flipbook.filter(has);
    let k = 0;
    const letters = o.title.split(' ').map((word) => `<span class="op-word">${[...word].map((ch) => `<span class="op-l" style="--i:${k++}">${ch}</span>`).join('')}</span>`).join(' ');
    $('#opening').innerHTML = `
      <div class="op-lines${C.herName ? ' has-name' : ''}">${o.lines.map((l, i) => `<p class="op-line op-line-${i}">${i === 3 && C.herName ? `<span class="op-name">${esc(C.herName)}</span>` : ''}${l}</p>`).join('')}</div>
      <div class="op-flip" aria-hidden="true">${frames.map((f) => `<img src="assets/photos/${f}-sm.webp" alt="">`).join('')}</div>
      <div class="op-title">
        <h1 class="op-h1" aria-label="${esc(o.title)}">${letters}</h1>
        <div class="op-rule"></div>
        <p class="op-ch">${o.chapter}</p>
        <p class="op-tag">${o.tagline}</p>
        <button class="btn btn-gold op-begin" type="button">${o.begin} ${ICON.arrow}</button>
      </div>
      <button class="op-skip" type="button">${o.skip} ${ICON.ff}</button>`;
    $('.op-skip').addEventListener('click', () => showTitle(true));
    $('.op-begin').addEventListener('click', enterStory);
  }

  function playOpening() {
    renderOpening();
    const op = $('#opening');
    op.hidden = false;
    op.className = 'opening playing';
    document.body.classList.add('is-opening');
    opTimers.forEach(clearTimeout); opTimers = [];
    const T = (ms, fn) => opTimers.push(setTimeout(fn, ms));
    if (calm()) { showTitle(true); return; }
    const lines = $$('.op-line', op);
    if (!SND.isThemePlaying()) sfx('riser');
    T(500, () => lines[0].classList.add('on'));
    T(2700, () => lines[0].classList.add('off'));
    T(3200, () => lines[1].classList.add('on'));
    T(5400, () => lines[1].classList.add('off'));
    T(5900, () => lines[2].classList.add('on'));
    T(6800, () => lines[3].classList.add('on'));
    T(9900, () => { lines[2].classList.add('off'); lines[3].classList.add('off'); });
    T(10500, flipbook);
  }

  function flipbook() {
    const imgs = $$('.op-flip img');
    const op = $('#opening');
    if (!imgs.length) { showTitle(); return; }
    op.classList.add('flipping');
    let i = 0;
    let delay = 250;
    const next = () => {
      imgs.forEach((im) => im.classList.remove('on'));
      if (i >= imgs.length) { showTitle(); return; }
      imgs[i].classList.add('on');
      if (i % 2 === 0) sfx('tick');
      i++;
      delay = Math.max(62, delay * 0.86);
      opTimers.push(setTimeout(next, delay));
    };
    next();
  }

  function showTitle(instant) {
    opTimers.forEach(clearTimeout); opTimers = [];
    const op = $('#opening');
    if (op.classList.contains('titled')) return;
    op.classList.remove('flipping');
    $$('.op-line', op).forEach((l) => l.classList.add('off'));
    $$('.op-flip img', op).forEach((im) => im.classList.remove('on'));
    op.classList.add('titled');
    if (instant === true) op.classList.add('instant');
    if (!SND.isThemePlaying()) sfx('boom');
    if (S.sound) SND.startMusic();
    $('.op-skip', op).hidden = true;
    setTimeout(() => { const b = $('.op-begin'); if (b) b.focus({ preventScroll: true }); }, instant === true ? 300 : 2800);
  }

  function enterStory() {
    const op = $('#opening');
    op.classList.add('leaving');
    $('#story').hidden = false;
    $('#hud').hidden = false;
    document.body.classList.remove('is-gated', 'is-opening');
    window.scrollTo(0, 0);
    sfx('whoosh');
    if (SND.playerMode() === 'dock') setTimeout(() => SND.ytMode('pill'), 2500);
    setTimeout(() => { op.hidden = true; op.className = 'opening'; }, 900);
    observeReveals($('#story'));
    if (!S.done['hint:stones']) {
      S.done['hint:stones'] = 1; save();
      setTimeout(() => toast('Psst: six Infinity Stones are hidden in this story. Keep your eyes open. <span class="toast-gem"></span>', 5200), 2600);
    }
  }

  /* ================================================================== CHAPTER I · multiverse */
  const UCOLOR = { aunt: '#ffb547', daughter: '#ff9cc0', sister: '#41e3cf', girlfriend: '#ff4f6d', prime: '#f2c46d' };
  const EMBLEM = {
    sister: `<svg class="emb6" viewBox="0 0 340 140" role="img" aria-label="Player 4 of 6: three older siblings, two younger brothers">`
      + [[30, 22, '1P'], [82, 22, '2P'], [134, 22, '3P'], [196, 32, '4P'], [258, 22, '5P'], [310, 22, '6P']]
        .map(([x, r, t]) => `<g class="pl${t === '4P' ? ' p4' : ''}" style="--d:${(x / 60).toFixed(2)}s"><circle cx="${x}" cy="66" r="${r}"/><text x="${x}" y="${t === '4P' ? 75 : 72}">${t}</text></g>`).join('')
      + `<path class="em-heart" d="M196 26c-6-5-10-8-10-12.5a5 5 0 0 1 10-1.2 5 5 0 0 1 10 1.2c0 4.5-4 7.5-10 12.5z"/>`
      + `<path class="em-brk" d="M10 104v6h146v-6M238 104v6h92v-6"/><text class="em-lbl" x="83" y="130">OLDER</text><text class="em-lbl" x="284" y="130">YOUNGER</text></svg>`
  };

  function renderCh1() {
    const d = C.ch1;
    const portal = (u, prime) => `
      <button class="portal ${prime ? 'portal-prime' : ''} ${S.done['uni:' + u.id] ? 'visited' : ''}" type="button" data-u="${u.id}" style="--pc:${UCOLOR[u.id]}" ${prime ? 'hidden' : ''}>
        <span class="portal-ring" aria-hidden="true"></span>
        <span class="portal-core">
          <span class="portal-code">${u.code}</span>
          <span class="portal-name">${u.name}</span>
          <span class="portal-tag">${u.tagline}</span>
        </span>
        <span class="portal-check" aria-hidden="true">✓</span>
      </button>`;
    $('#ch1').innerHTML = `
      ${head('ch1', d.lede)}
      <div class="portals rv">${d.universes.map((u) => portal(u)).join('')}${portal(d.prime, true)}</div>
      <p class="portal-count rv"><b>0</b> / 4 ${d.visitedHint}</p>
      <div class="converge" hidden>
        <p class="converge-unlock">${d.unlockFifth}</p>
        <blockquote class="converge-quote">${d.converge}</blockquote>
      </div>`;
    $$('#ch1 .portal').forEach((b) => b.addEventListener('click', () => openUniverse(b.dataset.u, b)));
    updatePortals(true);
  }

  function updatePortals(silent) {
    const n = C.ch1.universes.filter((u) => S.done['uni:' + u.id]).length;
    const c = $('#ch1 .portal-count b'); if (c) c.textContent = n;
    if (n >= 4) {
      const prime = $('#ch1 .portal-prime');
      const conv = $('#ch1 .converge');
      if (prime.hidden) {
        prime.hidden = false;
        conv.hidden = false;
        if (!silent) {
          prime.classList.add('appear');
          requestAnimationFrame(() => conv.classList.add('in'));
          sfx('chime');
          const r = prime.getBoundingClientRect();
          FX.burst(r.left + r.width / 2, r.top + r.height / 2, ['#f2c46d', '#fff3d1', '#ff9cc0']);
          setTimeout(() => conv.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' }), 500);
        } else conv.classList.add('in');
      }
    }
  }

  function openUniverse(id, btn) {
    const u = id === 'prime' ? C.ch1.prime : C.ch1.universes.find((x) => x.id === id);
    const r = btn.getBoundingClientRect();
    const origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    let media;
    if (u.photos) {
      const list = u.photos.filter(([s]) => has(s));
      media = `<div class="uni-duo n${list.length}">${list.map(([s, cap], i) => `<figure class="polaroid tilt-${i}">${ph(s, { ratio: 0.8, hot: true, px: 300 })}<figcaption>${cap}</figcaption></figure>`).join('')}</div>`;
    } else if (has(u.photo)) {
      const ratio = P[u.photo].w > P[u.photo].h ? 1.3 : 0.82;
      media = `<figure class="polaroid">${ph(u.photo, { ratio, hot: true, px: 380 })}<figcaption>${u.caption}</figcaption></figure>`;
      if (u.emblem && EMBLEM[id]) media = `<div class="uni-emblem uni-emblem-sm">${EMBLEM[id]}</div>` + media;
    } else {
      media = `<div class="uni-emblem">${EMBLEM[id] || `<span class="uni-emblem-txt">${u.code}</span>`}</div>`;
    }
    const html = `
      <div class="uni u-${id}" style="--uc:${UCOLOR[id]}">
        <div class="uni-deco" aria-hidden="true"></div>
        <div class="uni-wrap">
          <p class="uni-code">${u.code}</p>
          <h3 class="uni-name">${u.name}</h3>
          <p class="uni-tag">${u.tagline}</p>
          ${media}
          <div class="uni-body">${u.body.map((p, i) => `<p style="--i:${i}">${p}</p>`).join('')}</div>
          <ul class="chips">${u.chips.map((c) => `<li>${c}</li>`).join('')}</ul>
          ${id === 'prime' ? stoneBtn('power', 'uni-stone') : ''}
          <button class="btn btn-ghost uni-back" type="button" data-close>${C.ch1.back}</button>
        </div>
      </div>`;
    sfx('portal');
    openSheet(html, { cls: 'sheet-full sheet-uni', origin, label: u.name, onClose: () => updatePortals(false) });
    mark('uni:' + id);
    btn.classList.add('visited');
  }

  /* ================================================================== CHAPTER II · dossier */
  function renderCh2() {
    const d = C.ch2;
    const realName = C.herName ? esc(C.herName) : d.nameFallback;
    const stats = d.stats.map((s, i) => {
      const numeric = /^\d+ \/ \d+$/.test(s.display);
      return `<div class="stat rv ${s.overflow ? 'stat-over' : ''}" style="--v:${s.value};--d:${i * 70}ms">
        <div class="stat-top"><span class="stat-label">${s.label}</span><b class="stat-val" data-final="${esc(s.display)}" ${numeric ? `data-num="${s.value}"` : ''}>${numeric ? '0 / 100' : '···'}</b></div>
        <div class="bar"><i></i></div>
        ${s.note ? `<small class="stat-note">${s.note}</small>` : ''}
      </div>`;
    }).join('');
    const abilities = d.abilities.map((a) => {
      let evidence = '';
      if (a.fan) {
        const items = a.fan.filter(([s]) => has(s));
        const step = items.length > 5 ? 108 / (items.length - 1) : 30;
        evidence = `<span class="fan">${items.map(([s, fx, fy, z], i) => `<span class="fan-item" style="--r:${((i - (items.length - 1) / 2) * (step * 0.3)).toFixed(1)}deg;--x:${((i - (items.length - 1) / 2) * step).toFixed(0)}px;--i:${i}">${ph(s, { ratio: 1, fx, fy, z, px: 110 })}</span>`).join('')}</span>`;
      } else if (has(a.photo)) {
        evidence = `<span class="ab-photo">${ph(a.photo, { ratio: 1.5, px: 300 })}</span>`;
      }
      return `<button class="ability rv ${S.done['ab:' + a.id] ? 'seen' : ''}" type="button" data-ab="${a.id}" aria-expanded="false">
        <span class="ab-inner">
          <span class="ab-face ab-front">
            <span class="ab-icon">${ICON[a.icon] || ICON.spark}</span>
            <span class="ab-kicker">${a.kicker}</span>
            <span class="ab-name">${a.name}</span>
            <span class="ab-tap">Tap for evidence</span>
          </span>
          <span class="ab-face ab-back">
            ${evidence}
            <span class="ab-name ab-name-sm">${a.name}</span>
            <span class="ab-text">${a.back}</span>
          </span>
        </span>
      </button>`;
    }).join('');
    const origin = d.origin.map((o, i) => `
      <article class="phase-card rv" style="--d:${i * 110}ms">
        <span class="phase-tag">${o.phase}</span>
        ${has(o.photo) ? ph(o.photo, { ratio: 0.78, px: 260, hot: true }) : ''}
        <h4>${o.name}</h4>
        <p>${o.text}</p>
      </article>`).join('');

    $('#ch2').innerHTML = `
      ${head('ch2', d.lede)}
      <article class="dossier rv">
        <div class="dossier-top"><span>${d.dept}</span><span>${d.file}</span><span class="dossier-clear">${d.clearance}</span></div>
        <div class="dossier-grid">
          <figure class="dossier-photo">
            ${ph(d.heroPhoto, { ratio: 0.78, px: 360 })}
            <span class="stamp stamp-ok">${d.heroStamp}</span>
            <span class="stamp stamp-classified">Classified</span>
          </figure>
          <div class="dossier-fields">
            <div class="field field-codename">
              <span class="f-label">${d.codenameLabel}</span>
              <span class="f-val f-codename" id="codename">${d.codenames[S.codename % d.codenames.length]}</span>
              <button class="reroll" type="button" aria-label="${d.reroll} codename">${ICON.replay}<span>${d.reroll}</span></button>
            </div>
            <div class="field"><span class="f-label">Real name</span><span class="f-val">${realName}</span></div>
            ${d.fields.map(([k, v]) => `<div class="field"><span class="f-label">${k}</span><span class="f-val">${v}</span></div>`).join('')}
            <div class="field field-weak">
              <span class="f-label">${d.weaknessLabel}</span>
              <button class="redact ${S.done.redact ? 'revealed' : ''}" type="button" aria-label="Redacted. Tap to reveal.">
                <span class="redact-bar" aria-hidden="true"></span><span class="redact-text">${d.weaknessReveal}</span>
              </button>
              <span class="weak-stone">${S.done.redact ? stoneBtn('mind') : ''}</span>
            </div>
          </div>
        </div>
      </article>

      <h3 class="sub-title rv">${d.statsTitle}</h3>
      <div class="stats">${stats}</div>

      <h3 class="sub-title rv">${d.abilitiesTitle}</h3>
      <p class="sub-hint rv">${d.abilitiesHint}</p>
      <div class="abilities">${abilities}</div>

      <h3 class="sub-title rv">${d.originTitle}</h3>
      <p class="sub-hint rv">${d.originSub}</p>
      <div class="origin hscroll">${origin}</div>`;

    // codename reroll with a little scramble
    $('#ch2 .reroll').addEventListener('click', () => {
      S.codename = (S.codename + 1) % d.codenames.length; save();
      scramble($('#codename'), d.codenames[S.codename]);
      sfx('tick');
      mark('codename');
    });
    // redaction
    $('#ch2 .redact').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (b.classList.contains('revealed')) return;
      b.classList.add('revealed');
      sfx('pop');
      mark('redact');
      const slot = $('#ch2 .weak-stone');
      slot.innerHTML = stoneBtn('mind');
    });
    // abilities flip
    $$('#ch2 .ability').forEach((b) => b.addEventListener('click', () => {
      const on = !b.classList.contains('flipped');
      b.classList.toggle('flipped', on);
      b.setAttribute('aria-expanded', on);
      sfx('flip');
      mark('ab:' + b.dataset.ab);
    }));
    // stats count-up
    $$('#ch2 .stat').forEach((st) => onReveal(st, () => animateStat(st)));
  }

  function scramble(el, text) {
    if (calm()) { el.textContent = text; return; }
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*';
    let f = 0;
    const total = 16;
    const tick = () => {
      f++;
      el.textContent = [...text].map((c, i) => (c === ' ' || i < (f / total) * text.length) ? c : chars[(Math.random() * chars.length) | 0]).join('');
      if (f < total) requestAnimationFrame(tick); else el.textContent = text;
    };
    tick();
  }

  function animateStat(st) {
    const val = $('.stat-val', st);
    const final = val.dataset.final;
    const num = val.dataset.num ? +val.dataset.num : null;
    const delay = parseInt(getComputedStyle(st).getPropertyValue('--d'), 10) || 0;
    if (calm()) { val.textContent = final; st.classList.add('done'); return; }
    setTimeout(() => {
      if (num !== null) {
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / 1200);
          val.textContent = `${Math.round(num * (1 - Math.pow(1 - p, 3)))} / 100`;
          if (p < 1) requestAnimationFrame(step); else st.classList.add('done');
        };
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          if (st.classList.contains('stat-over')) { st.classList.add('glitch'); sfx('glitch'); }
          scramble(val, final);
          st.classList.add('done');
        }, 1150);
      }
    }, delay);
  }

  /* ================================================================== CHAPTER III · cinema */
  const FILMS = {};
  function indexFilms() {
    const d = C.ch3;
    FILMS[d.featured.id] = Object.assign({}, d.featured, { group: d.featured.kicker });
    d.saga.films.forEach((f) => { FILMS[f.id] = Object.assign({}, f, { group: `${f.part} · ${d.saga.title}` }); });
    d.also.forEach((f) => { FILMS[f.id] = Object.assign({}, f, { group: f.kicker }); });
  }

  function poster(f) {
    const art = has(f.photo) ? ph(f.photo, { ratio: 2 / 3, px: 230 }) : `<span class="poster-fallback ${f.soon ? 'is-soon' : ''}" aria-hidden="true"><span>${f.soon ? '?' : '✦'}</span></span>`;
    return `<button class="poster rv ${f.soon ? 'poster-soon' : ''} ${S.done['film:' + f.id] ? 'seen' : ''}" type="button" data-film="${f.id}" aria-label="${esc(f.title)}. ${esc(f.tagline)}">
      <span class="poster-art">${art}</span>
      <span class="poster-shade" aria-hidden="true"></span>
      ${f.part ? `<span class="poster-part">${f.part}</span>` : `<span class="poster-part">${f.kicker || ''}</span>`}
      <span class="poster-title">${f.title}</span>
      <span class="poster-tag">${f.tagline}</span>
      <span class="poster-billing" aria-hidden="true">A Multiverse of You production · Starring you · and me · Music by your laugh · In theaters near us</span>
    </button>`;
  }

  function renderCh3() {
    indexFilms();
    const d = C.ch3;
    const f = d.featured;
    $('#ch3').innerHTML = `
      ${head('ch3', d.lede)}
      <div class="marquee rv" aria-hidden="true"><span>Now Showing</span><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <button class="featured rv" type="button" data-film="${f.id}">
        <span class="featured-art">${ph(f.photo, { ratio: 16 / 10, px: 1000, fy: 0.3 })}</span>
        <span class="featured-shade" aria-hidden="true"></span>
        <span class="featured-copy">
          <span class="featured-kicker">${f.kicker}</span>
          <span class="featured-title">${f.title}</span>
          <span class="featured-tag">${f.tagline}</span>
          <span class="featured-meta">${f.meta.map((m) => `<span>${m}</span>`).join('')}</span>
          <span class="btn btn-gold btn-sm featured-cta">Details ${ICON.arrow}</span>
        </span>
      </button>

      <div class="row-head rv"><h3 class="sub-title">${d.saga.title}</h3><p class="sub-hint">${d.saga.sub}</p></div>
      <div class="posters hscroll">${d.saga.films.map(poster).join('')}</div>

      <div class="row-head rv"><h3 class="sub-title">${d.alsoTitle}</h3></div>
      <div class="posters hscroll">${d.also.map(poster).join('')}</div>`;
    $$('#ch3 [data-film]').forEach((b) => b.addEventListener('click', () => openFilm(b.dataset.film)));
  }

  function openFilm(id) {
    const f = FILMS[id];
    if (!f) return;
    let hero = '';
    if (has(f.photo)) {
      const A = P[f.photo].w / P[f.photo].h;
      hero = ph(f.photo, { ratio: Math.min(1.5, Math.max(0.8, A)), hot: true, px: 720 });
    } else hero = `<span class="poster-fallback film-fallback ${f.soon ? 'is-soon' : ''}"><span>${f.soon ? '?' : '✦'}</span></span>`;
    const html = `
      <article class="film">
        <div class="film-hero">${hero}</div>
        <div class="film-body">
          <p class="film-kicker">${f.group}</p>
          <h3 class="film-title">${f.title}</h3>
          <ul class="film-meta">${f.meta.map((m) => `<li>${m}</li>`).join('')}</ul>
          <p class="film-tagline">${f.tagline}</p>
          <p class="film-synopsis">${f.synopsis}</p>
          ${f.reviews ? `<div class="film-reviews">${f.reviews.map(([s, q]) => `<p><b>${s}</b> ${q}</p>`).join('')}</div>` : ''}
          ${f.note ? `<button class="director" type="button"><span class="director-label">${C.ch3.noteTap}</span><span class="director-note">${C.ch3.noteLabel}: <em>${f.note}</em></span></button>` : ''}
          ${f.soon ? `<div class="soon-stone">${stoneBtn('reality')}</div>` : ''}
        </div>
      </article>`;
    sfx('projector');
    const el = openSheet(html, { cls: 'sheet-film', label: f.title });
    const dn = $('.director', el);
    if (dn) dn.addEventListener('click', () => { dn.classList.add('open'); sfx('pop'); });
    mark('film:' + id);
    $$(`[data-film="${id}"]`).forEach((b) => b.classList.add('seen'));
  }

  /* ================================================================== INTERMISSION · quiz */
  let quiz = { i: 0, score: 0 };
  function renderIntermission() {
    const d = C.intermission;
    $('#intermission').innerHTML = `
      ${head('intermission', d.lede, { eyebrow: 'Intermission', title: 'Pop Quiz' })}
      <div class="quiz rv">
        <div class="quiz-top" aria-hidden="true"><span class="popcorn"></span><span class="quiz-brand">Concession Stand Quiz</span></div>
        <div class="quiz-screen" id="quizScreen">
          <div class="quiz-start">
            <p class="quiz-intro">${d.questions.length} questions. One of them is a trick.</p>
            <button class="btn btn-gold" type="button" id="quizStart">${d.start}</button>
          </div>
        </div>
      </div>`;
    $('#quizStart').addEventListener('click', () => { quiz = { i: 0, score: 0 }; renderQuestion(); });
  }

  function renderQuestion() {
    const d = C.intermission;
    const q = d.questions[quiz.i];
    const scr = $('#quizScreen');
    scr.innerHTML = `
      <div class="quiz-q">
        <div class="quiz-dots" aria-hidden="true">${d.questions.map((_, i) => `<i class="${i < quiz.i ? 'done' : i === quiz.i ? 'now' : ''}"></i>`).join('')}</div>
        <p class="quiz-num">Question ${quiz.i + 1} of ${d.questions.length}</p>
        <h4 class="quiz-text">${q.q}</h4>
        <div class="quiz-opts">${q.a.map((a, i) => `<button class="quiz-opt" type="button" data-i="${i}"><span class="qo-letter">${'ABCD'[i]}</span><span>${a}</span></button>`).join('')}</div>
        <div class="quiz-react" aria-live="polite"></div>
      </div>`;
    $$('.quiz-opt', scr).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.i)));
  }

  function answer(i) {
    const d = C.intermission;
    const q = d.questions[quiz.i];
    const scr = $('#quizScreen');
    const opts = $$('.quiz-opt', scr);
    if (scr.querySelector('.quiz-opt[disabled]')) return;
    opts.forEach((b) => { b.disabled = true; });
    const trick = q.correct === -1;
    const right = trick || i === q.correct;
    if (trick) opts.forEach((b) => b.classList.add('right'));
    else {
      opts[q.correct].classList.add('right');
      if (!right) opts[i].classList.add('wrong');
    }
    if (right) quiz.score++;
    sfx(right ? 'right' : 'wrong');
    const img = right
      ? (has('poncho') ? ph('poncho', { ratio: 1, fx: 0.44, fy: 0.5, z: 1.35, px: 140 }) : '')
      : (has('sideeye') ? ph('sideeye', { ratio: 1, fx: 0.53, fy: 0.57, z: 1.5, px: 140 }) : '');
    const msg = trick ? d.allRight : right ? (d.right) : (q.quips[i] || 'Not quite.');
    const last = quiz.i === d.questions.length - 1;
    $('.quiz-react', scr).innerHTML = `
      <div class="react ${right ? 'is-right' : 'is-wrong'}">
        ${img ? `<span class="react-img">${img}</span>` : ''}
        <p>${msg}</p>
        <button class="btn btn-sm ${last ? 'btn-gold' : 'btn-ghost'}" type="button" id="quizNext">${last ? 'See my score' : 'Next'} ${ICON.arrow}</button>
      </div>`;
    if (trick) {
      const r = scr.getBoundingClientRect();
      FX.confetti({ x: r.left + r.width / 2, y: r.top + 80, n: 70 });
    }
    $('#quizNext').addEventListener('click', () => {
      quiz.i++;
      if (quiz.i < d.questions.length) renderQuestion(); else quizResult();
    });
    $('#quizNext').focus({ preventScroll: true });
  }

  function quizResult() {
    const d = C.intermission;
    const n = d.questions.length;
    const line = d.results.find(([min]) => quiz.score >= min)[1];
    $('#quizScreen').innerHTML = `
      <div class="quiz-result">
        <p class="quiz-score"><b>${quiz.score}</b>/${n}</p>
        <p class="quiz-line">${line}</p>
        <button class="btn btn-ghost btn-sm" type="button" id="quizRetry">${ICON.replay} ${d.retry}</button>
      </div>`;
    $('#quizRetry').addEventListener('click', () => { quiz = { i: 0, score: 0 }; renderQuestion(); });
    if (quiz.score === n) {
      const r = $('#quizScreen').getBoundingClientRect();
      FX.confetti({ x: r.left + r.width / 2, y: r.top + 40, n: 120 });
      sfx('chime');
    }
    mark('quiz');
  }

  /* ================================================================== CHAPTER IV · travel */
  function renderCh4() {
    const d = C.ch4;
    const q = d.quote;
    const pp = d.passport;
    const bp = d.boarding;
    $('#ch4').innerHTML = `
      ${head('ch4', d.lede)}

      <figure class="quote-card rv">
        ${has(q.photo) ? `<span class="quote-bg" aria-hidden="true">${ph(q.photo, { ratio: 1.4, px: 600, fy: 0.3 })}</span>` : ''}
        <p class="q-lead">${q.lead}</p>
        <p class="q-es" lang="es"><span>${q.es}</span></p>
        <p class="q-en">${q.en}</p>
        <figcaption>${q.after}</figcaption>
      </figure>

      <div class="travel-grid">
        <div class="passport rv ${S.done.passport ? '' : ''}" id="passport">
          <button class="pp-cover" type="button" aria-expanded="false" aria-controls="ppPage">
            <span class="pp-emblem" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30"/><ellipse cx="50" cy="50" rx="13" ry="30"/><path d="M20 50h60M24 35h52M24 65h52"/></svg></span>
            <span class="pp-title">${pp.cover}</span>
            <span class="pp-series">${pp.series}</span>
            <span class="pp-tap">${pp.tap}</span>
          </button>
          <span class="pp-stone">${stoneBtn('space')}</span>
          <div class="pp-page" id="ppPage">
            <dl class="pp-fields">${pp.fields.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
            <div class="pp-stamps">${pp.stamps.map((s, i) => `<span class="pp-stamp" style="--c:${s.c};--i:${i};--r:${[-8, 6, -3, 9, -6][i % 5]}deg"><b>${s.t}</b><small>${s.s}</small></span>`).join('')}</div>
            <button class="link-btn pp-close" type="button">Close passport</button>
          </div>
        </div>

        <div class="boarding rv" id="boarding" role="button" tabindex="0" aria-label="Boarding pass">
          <div class="bp-main">
            <div class="bp-head"><span>${bp.airline}</span><span>${bp.flight}</span></div>
            <div class="bp-route"><b>${bp.rows[1][1]}</b><span class="bp-plane">✈</span><b>${bp.rows[2][1]}</b></div>
            <dl class="bp-rows">${bp.rows.filter((r, i) => i !== 1 && i !== 2).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
            <span class="bp-barcode" aria-hidden="true"></span>
          </div>
          <div class="bp-stub">
            ${has(bp.photo) ? ph(bp.photo, { ratio: 0.8, fx: 0.53, fy: 0.58, z: 1.25, px: 160 }) : ''}
            <span class="bp-cap">${bp.caption}</span>
          </div>
          <span class="bp-boarded" aria-hidden="true">Boarded ✓</span>
        </div>
      </div>

      <p class="sub-hint rv center">${d.postcardsHint}</p>
      <div class="postcards">${d.postcards.map((p, i) => `
        <button class="postcard rv" type="button" data-card="${i}" aria-expanded="false" style="--d:${i * 120}ms;--tilt:${[-2.5, 1.8, -1.2][i % 3]}deg">
          <span class="pc-inner">
            <span class="pc-face pc-front">
              ${ph(p.photo, { ratio: 1.45, px: 420 })}
              <span class="pc-label">${p.front}</span>
            </span>
            <span class="pc-face pc-back">
              <span class="pc-msg">${p.back}</span>
              <span class="pc-side">
                <span class="pc-stampbox"><span>${p.stamp}</span></span>
                <span class="pc-postmark" aria-hidden="true">27</span>
                <span class="pc-to">To: The Main Character<br>Every universe</span>
              </span>
            </span>
          </span>
        </button>`).join('')}
      </div>

      <blockquote class="big-quote rv">${d.message}</blockquote>

      <div class="board rv" id="board">
        <div class="board-head"><span class="board-icon">✈</span><span>${d.board.title}</span><span class="board-sub">${d.board.sub}</span></div>
        <div class="board-cols" aria-hidden="true">${d.board.cols.map((c) => `<span>${c}</span>`).join('')}</div>
        ${d.board.rows.map((r) => `
          <div class="board-row">
            <span class="b-time">${r[0]}</span>
            <span class="b-dest flap" data-text="${esc(r[1])}" aria-label="${esc(r[1])}"></span>
            <span class="b-gate">${r[2]}</span>
            <span class="b-status flap ${/NOW|BOARDING/.test(r[3]) ? 'blink' : ''}" data-text="${esc(r[3])}" aria-label="${esc(r[3])}"></span>
          </div>`).join('')}
        <p class="board-note">${d.board.note}</p>
      </div>`;

    // passport
    const passport = $('#passport');
    const setPass = (open) => {
      passport.classList.toggle('open', open);
      $('.pp-cover', passport).setAttribute('aria-expanded', open);
      if (open) {
        sfx('paper');
        mark('passport');
        if (!passport._stamped) {
          passport._stamped = true;
          $$('.pp-stamp', passport).forEach((s, i) => setTimeout(() => { s.classList.add('on'); sfx('stamp'); }, 450 + i * 330));
        }
      }
    };
    $('.pp-cover', passport).addEventListener('click', () => setPass(true));
    $('.pp-close', passport).addEventListener('click', () => setPass(false));
    // boarding pass
    const bpEl = $('#boarding');
    const board = () => { if (!bpEl.classList.contains('boarded')) { bpEl.classList.add('boarded'); sfx('stamp'); mark('boarding'); } };
    bpEl.addEventListener('click', board);
    bpEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); board(); } });
    // postcards
    $$('#ch4 .postcard').forEach((b) => b.addEventListener('click', () => {
      const on = !b.classList.contains('flipped');
      b.classList.toggle('flipped', on);
      b.setAttribute('aria-expanded', on);
      sfx('flip');
      mark('card:' + b.dataset.card);
    }));
    // departures board
    onReveal($('#board'), runBoard);
  }

  function runBoard(board) {
    const cells = $$('.flap', board);
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    cells.forEach((cell, ci) => {
      const text = cell.dataset.text;
      cell.innerHTML = [...text].map((c) => `<i>${c === ' ' ? '&nbsp;' : ' '}</i>`).join('');
      const slots = $$('i', cell);
      if (calm()) { slots.forEach((s, i) => { s.textContent = text[i] === ' ' ? ' ' : text[i]; }); return; }
      slots.forEach((s, i) => {
        if (text[i] === ' ') return;
        let n = 6 + ((Math.random() * 10) | 0) + i;
        const startAt = ci * 90;
        setTimeout(function spin() {
          if (n-- <= 0) { s.textContent = text[i]; s.classList.add('set'); return; }
          s.textContent = CH[(Math.random() * CH.length) | 0];
          setTimeout(spin, 45);
        }, startAt);
      });
    });
    if (!calm()) { let k = 0; const t = setInterval(() => { sfx('flap'); if (++k > 14) clearInterval(t); }, 80); }
  }

  /* ================================================================== CHAPTER V · menu */
  function renderCh5() {
    const d = C.ch5;
    $('#ch5').innerHTML = `
      ${head('ch5', d.lede)}
      <div class="menu rv">
        <div class="menu-head">
          <span class="menu-orn" aria-hidden="true">✦ ✦ ✦</span>
          <h3 class="menu-name">${d.name}</h3>
          <p class="menu-est">${d.est}</p>
          <p class="menu-hint">${d.hint}</p>
        </div>
        ${d.sections.map((sec) => `
          <section class="menu-sec ${sec.special ? 'menu-special' : ''}">
            <h4 class="menu-sec-title">${sec.title}</h4>
            ${sec.items.map((it) => `
              <div class="menu-item">
                ${has(it.photo) ? `<span class="menu-thumb">${ph(it.photo, { ratio: 1, px: 90 })}</span>` : ''}
                <div class="menu-copy">
                  <div class="menu-line"><span class="menu-dish">${it.name}</span><span class="menu-dots" aria-hidden="true"></span><span class="menu-price">${it.price}</span></div>
                  <p class="menu-desc">${it.desc}</p>
                </div>
                <button class="order ${S.orders[it.id] ? 'on' : ''}" type="button" data-order="${it.id}" aria-pressed="${!!S.orders[it.id]}"><span class="o-add">+ ${d.order}</span><span class="o-on">✓ ${d.ordered}</span></button>
              </div>`).join('')}
          </section>`).join('')}
        <div class="menu-foot"><button class="btn btn-dark" type="button" id="checkBtn">${d.check}</button></div>
        <div class="receipt" id="receipt" hidden></div>
      </div>
      <blockquote class="big-quote rv">${d.message}</blockquote>`;

    $$('#ch5 .order').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.order;
      S.orders[id] = !S.orders[id]; save();
      b.classList.toggle('on', !!S.orders[id]);
      b.setAttribute('aria-pressed', !!S.orders[id]);
      sfx(S.orders[id] ? 'pop' : 'tick');
    }));
    $('#checkBtn').addEventListener('click', printReceipt);
  }

  function printReceipt() {
    const d = C.ch5;
    const r = d.receipt;
    const items = [];
    d.sections.forEach((s) => s.items.forEach((it) => { if (S.orders[it.id]) items.push(it); }));
    const now = new Date();
    const stamp = now.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    const el = $('#receipt');
    el.innerHTML = `
      <div class="rc-paper">
        <p class="rc-head">${r.head}</p>
        <p class="rc-sub">${stamp} · ${r.server} · ${r.guests}</p>
        <p class="rc-rule">--------------------------------</p>
        ${items.length ? items.map((it) => `<p class="rc-line"><span>1 × ${it.name}</span><span>${it.price}</span></p>`).join('') : `<p class="rc-line rc-empty">${r.empty}</p>`}
        <p class="rc-rule">--------------------------------</p>
        ${r.lines.map(([k, v]) => `<p class="rc-line rc-total"><span>${k}</span><span>${v}</span></p>`).join('')}
        <p class="rc-rule">--------------------------------</p>
        ${r.foot.map((f) => `<p class="rc-foot">${f}</p>`).join('')}
        <p class="rc-barcode" aria-hidden="true"></p>
      </div>`;
    el.hidden = false;
    el.classList.remove('printing');
    void el.offsetWidth;
    el.classList.add('printing');
    if (!calm()) { let k = 0; const t = setInterval(() => { sfx('tick'); if (++k > 18) clearInterval(t); }, 85); }
    mark('check');
    setTimeout(() => el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }), 200);
  }

  /* ================================================================== CHAPTER VI · learning */
  function renderCh6() {
    const d = C.ch6;
    $('#ch6').innerHTML = `
      ${head('ch6', '')}
      <p class="slow-big rv">${d.slow}</p>
      ${has(d.photo) ? `<figure class="soft-photo rv">${ph(d.photo, { ratio: 0.8, px: 420 })}<figcaption>${d.photoCaption}</figcaption></figure>` : ''}
      <p class="slow-p rv">${d.p1}</p>
      <div class="book-row rv">
        ${has('book') ? `<span class="book-img">${ph('book', { px: 360 })}</span>` : ''}
        <p class="slow-p slow-left">${d.book}</p>
      </div>
      <div class="hold-wrap rv">
        <button class="hold ${S.done.hold ? 'done' : ''}" type="button" id="holdBtn" aria-describedby="holdSub">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="h-bg"/><circle cx="60" cy="60" r="54" class="h-fg" pathLength="100"/></svg>
          <span class="hold-label">${d.holdLabel}</span>
        </button>
        <p class="hold-sub" id="holdSub">${d.holdSub}</p>
      </div>
      <div class="held ${S.done.hold ? 'in' : ''}" id="held">
        <p class="slow-p held-p">${d.hidden}</p>
        <p class="slow-p held-multi">${d.multiverse}</p>
        <span class="soul-slot">${S.done.hold ? stoneBtn('soul', 'soul-stone') : ''}</span>
      </div>
      <p class="slow-p rv">${d.p2}</p>
      <p class="slow-big slow-mid rv">${d.p3}</p>
      <p class="slow-last rv">${d.last}</p>`;
    bindHold();
  }

  function bindHold() {
    const hb = $('#holdBtn');
    if (!hb) return;
    const DUR = 2300;
    let raf = 0, t0 = 0, done = !!S.done.hold;
    if (done) hb.style.setProperty('--p', 1);
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / DUR);
      hb.style.setProperty('--p', p.toFixed(3));
      if (p >= 1) { complete(); return; }
      raf = requestAnimationFrame(step);
    };
    const start = (e) => {
      if (done) return;
      if (e && e.cancelable) e.preventDefault();
      if (calm()) { complete(); return; }
      t0 = performance.now();
      hb.classList.add('holding');
      sfx('hum');
      raf = requestAnimationFrame(step);
    };
    const cancel = () => {
      if (done) return;
      cancelAnimationFrame(raf);
      hb.classList.remove('holding');
      hb.style.setProperty('--p', 0);
    };
    const complete = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      hb.classList.remove('holding');
      hb.classList.add('done');
      hb.style.setProperty('--p', 1);
      $('#held').classList.add('in');
      sfx('chime');
      mark('hold');
      setTimeout(() => { $('.soul-slot').innerHTML = stoneBtn('soul', 'soul-stone'); }, 2600);
    };
    hb.addEventListener('pointerdown', start);
    hb.addEventListener('pointerup', cancel);
    hb.addEventListener('pointerleave', cancel);
    hb.addEventListener('pointercancel', cancel);
    hb.addEventListener('contextmenu', (e) => e.preventDefault());
    hb.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); start(); } });
    hb.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') cancel(); });
  }

  /* ================================================================== CHAPTER VII · 27 reasons */
  const bez = (p0, p1, p2, p3) => (t) => {
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
  };
  const lin = (a, b) => (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  function samplePath(segs, n) {
    const pts = [];
    segs.forEach((f) => { for (let i = 0; i <= 200; i++) pts.push(f(i / 200)); });
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = L[L.length - 1];
    const out = [];
    let j = 0;
    for (let k = 0; k < n; k++) {
      const target = (total * k) / (n - 1);
      while (j < L.length - 1 && L[j + 1] < target) j++;
      out.push(pts[j]);
    }
    return out;
  }

  let skyPts = [];
  function renderCh7() {
    const d = C.ch7;
    const two = samplePath([bez([26, 112], [26, 34], [132, 22], [128, 104]), bez([128, 104], [125, 164], [62, 234], [22, 372]), lin([22, 372], [140, 372])], 14);
    const seven = samplePath([lin([166, 44], [286, 44]), lin([286, 44], [208, 372])], 13);
    skyPts = two.concat(seven);
    const lines = [];
    for (let i = 0; i < skyPts.length - 1; i++) {
      if (i === 13) continue; // no line between the 2 and the 7
      const [x1, y1] = skyPts[i], [x2, y2] = skyPts[i + 1];
      lines.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" data-a="${i}" data-b="${i + 1}" pathLength="1"/>`);
    }
    const stars = skyPts.map(([x, y], i) => `
      <button class="star ${S.done['reason:' + i] ? 'lit' : ''} ${i === 26 ? 'star-final' : ''}" type="button" data-i="${i}" style="left:${(x / 3).toFixed(2)}%;top:${(y / 4).toFixed(2)}%;--tw:${(i * 0.37) % 3}s" aria-label="Reason ${i + 1}"><i></i></button>`).join('');
    const odd = S.done['stone:time'] ? '' : `<button class="star star-odd" type="button" data-stone="time" style="left:${(151 / 3).toFixed(2)}%;top:${(232 / 4).toFixed(2)}%;--sc:#3ee08f" aria-label="A star that looks different"><i></i></button>`;
    $('#ch7').innerHTML = `
      ${head('ch7', d.lede)}
      <div class="sky-wrap">
        <div class="sky rv" id="sky">
          <svg class="sky-lines" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>
          ${stars}${odd}
        </div>
        <div class="sky-side">
          <p class="sky-count rv"><b id="skyN">0</b> / 27 ${d.counter}</p>
          <div class="reason-card" id="reasonCard" aria-live="polite">
            <p class="rc-empty-hint">Tap any star.</p>
          </div>
        </div>
      </div>
      <p class="sky-complete" id="skyDone" hidden>${d.complete}</p>`;
    $$('#sky .star:not(.star-odd)').forEach((b) => b.addEventListener('click', () => openReason(+b.dataset.i, b)));
    updateSky(true);
  }

  function litCount() { return C.ch7.reasons.filter((r, i) => S.done['reason:' + i]).length; }

  function updateSky(silent) {
    const n = litCount();
    $('#skyN').textContent = n;
    $$('#sky line').forEach((l) => {
      const on = S.done['reason:' + l.dataset.a] && S.done['reason:' + l.dataset.b];
      l.classList.toggle('on', !!on);
    });
    const sky = $('#sky');
    if (n === 27 && !sky.classList.contains('complete')) {
      sky.classList.add('complete');
      $('#skyDone').hidden = false;
      if (!silent) {
        sfx('stone');
        const r = sky.getBoundingClientRect();
        FX.confetti({ x: r.left + r.width / 2, y: r.top + r.height * 0.4, n: 160 });
      }
    }
  }

  function openReason(i, btn) {
    const d = C.ch7;
    const r = d.reasons[i];
    if (r.final && litCount() < 26 && !S.done['reason:' + i]) {
      toast(d.lockedLast);
      sfx('wrong');
      return;
    }
    const first = !S.done['reason:' + i];
    btn.classList.add('lit');
    $$('#sky .star').forEach((s) => s.classList.remove('current'));
    btn.classList.add('current');
    mark('reason:' + i);
    sfx(r.final ? 'stone' : 'chime');
    if (r.final) {
      const html = `
        <div class="final-reason">
          <p class="eyebrow">Reason No. 27</p>
          ${has(r.photo) ? `<figure class="polaroid">${ph(r.photo, { ratio: 1.3, px: 480 })}</figure>` : ''}
          <p class="final-text">${r.t}</p>
          <button class="btn btn-gold" type="button" data-close>Keep going ${ICON.arrow}</button>
        </div>`;
      openSheet(html, { cls: 'sheet-final', label: 'Reason 27' });
      setTimeout(() => FX.confetti({ n: 180 }), 350);
    }
    const card = $('#reasonCard');
    card.classList.remove('show');
    void card.offsetWidth;
    card.innerHTML = `
      <span class="rc-n">No. ${String(i + 1).padStart(2, '0')}</span>
      ${has(r.photo) ? `<span class="rc-thumb">${ph(r.photo, { ratio: 1, px: 110 })}</span>` : ''}
      <p class="rc-t">${r.t}</p>`;
    card.classList.add('show');
    if (first && !r.final) {
      const b = btn.getBoundingClientRect();
      FX.burst(b.left + b.width / 2, b.top + b.height / 2, ['#fff', '#f2c46d', '#bfa9ff'], 18);
    }
    updateSky(false);
    if (window.innerWidth < 760 && !r.final) setTimeout(() => card.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }), 120);
  }

  /* ================================================================== CAKE */
  function renderCake() {
    const d = C.cake;
    const candles = Array.from({ length: 27 }, (_, i) => `<button class="candle" type="button" data-c="${i}" aria-label="Candle ${i + 1}" style="--i:${i}"><i class="wick"></i><i class="flame"></i><i class="smoke"></i></button>`).join('');
    $('#cake').innerHTML = `
      <header class="ch-head"><p class="eyebrow rv">Before the finale</p><h2 class="ch-title rv">${words(d.title)}</h2><p class="lede rv">${d.sub}</p></header>
      <div class="cake-stage rv" id="cakeStage">
        <div class="cake-glow" aria-hidden="true"></div>
        <div class="candles" id="candles">${candles}</div>
        <div class="cake" aria-hidden="true">
          <div class="tier tier-top"><span class="drip"></span><span class="cake-27">27</span></div>
          <div class="tier tier-bottom"><span class="drip"></span></div>
          <div class="plate"></div>
        </div>
      </div>
      <div class="cake-ctl rv">
        <p class="cake-left"><b id="candlesLeft">27</b> ${d.left}</p>
        <button class="btn btn-ghost btn-sm" type="button" id="micBtn">🎤 ${d.mic}</button>
      </div>
      <p class="cake-done" id="cakeDone" ${S.done.cake ? '' : 'hidden'}>${d.done}</p>`;
    bindCake();
  }

  function bindCake() {
    const wrap = $('#candles');
    const left = () => $$('.candle:not(.out)', wrap).length;
    let lastPuff = 0;
    if (S.done.cake) { $$('.candle', wrap).forEach((c) => c.classList.add('out')); $('#candlesLeft').textContent = 0; }
    const blow = (c) => {
      if (!c || c.classList.contains('out')) return;
      c.classList.add('out');
      const now = performance.now();
      if (now - lastPuff > 90) { sfx('puff'); lastPuff = now; }
      const n = left();
      $('#candlesLeft').textContent = n;
      if (n === 0) cakeDone();
    };
    wrap.addEventListener('click', (e) => blow(e.target.closest('.candle')));
    let down = false;
    wrap.addEventListener('pointerdown', (e) => { down = true; blow(e.target.closest('.candle')); });
    window.addEventListener('pointerup', () => { down = false; });
    wrap.addEventListener('pointermove', (e) => {
      if (!down && e.pointerType !== 'mouse') return;
      if (e.pointerType === 'mouse' && !e.buttons) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      blow(el && el.closest ? el.closest('.candle') : null);
    });
    $('#micBtn').addEventListener('click', () => micBlow(blow, left));
  }

  async function micBlow(blow, left) {
    const btn = $('#micBtn');
    const wrap = $('#candles');
    if (btn.classList.contains('listening')) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast(C.cake.micNo); return; }
    // Start the audio engine inside the tap itself: iPhone won't start one after the permission pop-up.
    const AC = window.AudioContext || window.webkitAudioContext;
    let ac;
    try { ac = new AC(); ac.resume(); } catch (e) { toast(C.cake.micNo); return; }
    const label = btn.innerHTML;
    btn.classList.add('listening');
    btn.innerHTML = `🎤 ${C.cake.listening}`;
    let stream = null, src = null, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (stream) stream.getTracks().forEach((t) => t.stop());
      try { if (src) src.disconnect(); ac.close(); } catch (e) { /* already closed */ }
      btn.classList.remove('listening');
      btn.innerHTML = label;
      wrap.style.removeProperty('--wind');
    };
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (ac.state !== 'running') await ac.resume();
    } catch (e) {
      finish();
      toast(C.cake.micNo);
      return;
    }
    src = ac.createMediaStreamSource(stream);
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    const mute = ac.createGain();
    mute.gain.value = 0;
    // Safari only feeds an analyser whose output reaches the speakers, so route it there at zero volume.
    src.connect(an); an.connect(mute); mute.connect(ac.destination);
    const buf = new Uint8Array(an.fftSize);
    const t0 = performance.now();
    let floor = 0, frames = 0, hot = 0, last = 0;
    setTimeout(finish, 30000);
    const loop = (now) => {
      if (done) return;
      an.getByteTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
      const rms = Math.sqrt(sum / buf.length);
      if (now - t0 < 350) {
        // listen to the room for a moment first, so a noisy room doesn't count as blowing
        floor = (floor * frames + Math.min(rms, 0.05)) / ++frames;
      } else {
        const thr = Math.max(0.045, floor * 3);
        if (rms > thr) {
          hot++;
          if (hot >= 2 && now - last > 45) {
            last = now;
            const n = rms > thr * 2.5 ? 2 : 1;
            for (let k = 0; k < n; k++) {
              const lit = $$('.candle:not(.out)', wrap);
              if (lit.length) blow(lit[(Math.random() * lit.length) | 0]);
            }
          }
        } else {
          hot = 0;
          floor = floor * 0.97 + Math.min(rms, thr) * 0.03;
        }
        wrap.style.setProperty('--wind', Math.min(1, rms / 0.18).toFixed(2));
      }
      if (left() === 0) { finish(); return; }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  function cakeDone() {
    if ($('#cakeStage').classList.contains('wished')) return;
    $('#cakeStage').classList.add('wished');
    $('#cakeDone').hidden = false;
    sfx('chime');
    const r = $('#cakeStage').getBoundingClientRect();
    FX.confetti({ x: r.left + r.width / 2, y: r.top + 40, n: 200 });
    mark('cake');
  }

  /* ================================================================== CHAPTER VIII · letter + finale */
  function renderCh8() {
    const d = C.ch8;
    const greet = C.nickname ? `${esc(C.nickname)},` : d.greeting;
    $('#ch8').innerHTML = `
      ${head('ch8', d.lede)}
      <div class="envelope rv ${S.done.letter ? 'open' : ''}" id="envelope">
        <div class="env-back"></div>
        <div class="env-letter-peek"></div>
        <div class="env-front"><span class="env-to">${d.envelope}</span></div>
        <div class="env-flap"></div>
        <button class="seal" type="button" id="seal" aria-label="${d.sealHint}"><span>27</span></button>
        <p class="seal-hint">${d.sealHint}</p>
      </div>
      <article class="letter" id="letter" ${S.done.letter ? '' : 'hidden'}>
        <p class="l-greet">${greet}</p>
        ${d.letter.map((p, i) => `<p class="l-p rv" style="--d:${Math.min(i, 2) * 120}ms">${p}</p>`).join('')}
        <p class="l-sign rv">${d.signoff}<br><span class="l-name">${esc(C.fromName)}</span></p>
      </article>
      <div class="finale rv" id="finale">
        <h2 class="finale-title">${d.finaleTitle}</h2>
        <p class="finale-line">${d.finaleLine}</p>
        <button class="btn btn-gold" type="button" data-roll>${ICON.play || ''}${d.rollCredits}</button>
      </div>`;
    $('#theend').innerHTML = `
      <div class="the-end rv">
        <p class="end-title">${C.ui.endTitle}</p>
        <p class="end-sub">${C.ui.endSub}</p>
        <button class="btn btn-ghost" type="button" data-roll>${C.ch8.rollCredits}</button>
      </div>`;

    $('#seal').addEventListener('click', openLetter);
    const fin = $('#finale');
    let fired = false;
    const fio = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !fired) {
        fired = true;
        FX.fireworks(calm() ? 2500 : 7500);
        if (!calm()) [0, 600, 1300, 2100, 3000, 3900, 5000].forEach((t) => setTimeout(() => sfx('firework'), t));
      }
      if (!e.isIntersecting && fired && e.boundingClientRect.top > 0) fired = false;
    }), { threshold: 0.5 });
    fio.observe(fin);
    $('.finale-title', fin).addEventListener('click', () => { FX.fireworks(3000); sfx('firework'); });
    $$('[data-roll]').forEach((b) => b.addEventListener('click', rollCredits));
  }

  function openLetter() {
    const env = $('#envelope');
    if (env.classList.contains('open')) return;
    env.classList.add('open');
    sfx('paper');
    setTimeout(() => {
      const l = $('#letter');
      l.hidden = false;
      observeReveals(l);
      mark('letter');
      setTimeout(() => l.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }), 250);
    }, calm() ? 50 : 1100);
  }

  /* ================================================================== CREDITS + POST-CREDIT SCENE */
  let creditsRun = 0;
  let crAnims = [];
  function rollCredits() {
    const run = ++creditsRun;
    const c = C.credits;
    const el = $('#credits');
    const pol = c.behind.filter(([s]) => has(s));
    el.innerHTML = `
      <div class="cr-stage">
        <div class="cr-roll"><div class="cr-inner">
          <p class="cr-title">${c.title}</p>
          <p class="cr-sub">${c.sub}</p>
          <dl class="cr-roles">${c.roles.map(([r, n]) => `<div><dt>${r}</dt><dd>${n}</dd></div>`).join('')}</dl>
          <p class="cr-disc">${c.disclaimer}</p>
          <p class="cr-ded">${c.dedication}</p>
          <p class="cr-stay">${c.stay}</p>
        </div></div>
        <div class="cr-polaroids" aria-hidden="true">${pol.map(([s, cap], i) => `<figure class="cr-pol ${i % 2 ? 'cr-r' : 'cr-l'}" style="--i:${i}">${ph(s, { ratio: 0.85, px: 200 })}<figcaption>${cap}</figcaption></figure>`).join('')}</div>
      </div>
      <button class="cr-ff" type="button">${ICON.ff} ${c.speed}</button>
      <button class="cr-x" type="button" aria-label="Close credits">×</button>
      <div class="post" hidden></div>`;
    el.hidden = false;
    document.body.classList.add('credits-on');
    requestAnimationFrame(() => el.classList.add('on'));
    SND.setMood('credits');
    if (S.sound && !SND.isThemePlaying()) SND.playTheme(); // the theme comes back for the credits
    $('.cr-x', el).addEventListener('click', closeCredits);
    crAnims.forEach((a) => a.cancel());
    crAnims = [];

    const inner = $('.cr-inner', el);
    if (calm()) {
      el.classList.add('cr-static');
      const btn = document.createElement('button');
      btn.className = 'btn btn-gold cr-continue';
      btn.type = 'button';
      btn.textContent = 'Continue';
      inner.appendChild(btn);
      $('.cr-ff', el).hidden = true;
      btn.addEventListener('click', () => { mark('credits'); postCredits(run); });
      return;
    }
    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      const h = inner.offsetHeight;
      const dur = ((vh + h) / 46) * 1000;
      const a = inner.animate([{ transform: `translate3d(0,${vh}px,0)` }, { transform: `translate3d(0,${-h - 20}px,0)` }], { duration: dur, easing: 'linear', fill: 'forwards' });
      crAnims.push(a);
      $$('.cr-pol', el).forEach((p, i) => {
        const pa = p.animate(
          [{ transform: `translate3d(0,${vh + 40}px,0) rotate(${i % 2 ? 4 : -5}deg)`, opacity: 0.0 }, { opacity: 0.95, offset: 0.12 }, { opacity: 0.95, offset: 0.85 }, { transform: `translate3d(0,-${360}px,0) rotate(${i % 2 ? -3 : 3}deg)`, opacity: 0 }],
          { duration: 15000, delay: 2500 + i * ((dur - 15000) / Math.max(1, pol.length)), easing: 'linear', fill: 'both' });
        crAnims.push(pa);
      });
      a.onfinish = () => { if (run !== creditsRun) return; mark('credits'); postCredits(run); };
    });
    const ff = $('.cr-ff', el);
    const fast = (on) => crAnims.forEach((an) => { an.playbackRate = on ? 6 : 1; });
    ff.addEventListener('pointerdown', (e) => { e.preventDefault(); fast(true); ff.classList.add('on'); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => ff.addEventListener(ev, () => { fast(false); ff.classList.remove('on'); }));
    ff.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fast(true); } });
    ff.addEventListener('keyup', () => fast(false));
    ff.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function closeCredits() {
    creditsRun++;
    crAnims.forEach((a) => a.cancel());
    crAnims = [];
    const el = $('#credits');
    el.classList.remove('on');
    document.body.classList.remove('credits-on');
    SND.setMood(document.body.dataset.scene || 'normal');
    setTimeout(() => { el.hidden = true; el.innerHTML = ''; el.className = 'credits'; }, 600);
  }

  async function typeText(el, text, run) {
    if (calm()) { el.textContent = text; return; }
    el.classList.add('typing');
    for (let i = 1; i <= text.length; i++) {
      if (run !== creditsRun) return;
      el.textContent = text.slice(0, i);
      if (i % 2 === 0 && text[i - 1] !== ' ') sfx('type');
      await wait(text[i - 1] === '.' ? 160 : 38);
    }
    el.classList.remove('typing');
  }

  const tapToContinue = (post, label = 'Continue') => new Promise((res) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-ghost btn-sm pc-next';
    b.innerHTML = `${label} ${ICON.arrow}`;
    post.appendChild(b);
    b.addEventListener('click', () => { b.remove(); res(); });
    setTimeout(() => b.focus({ preventScroll: true }), 50);
  });

  async function postCredits(run) {
    const el = $('#credits');
    const post = $('.post', el);
    const p = C.post;
    const W = (ms) => wait(calm() ? Math.min(ms, 300) : ms);
    const alive = () => run === creditsRun;
    $('.cr-stage', el).classList.add('gone');
    $('.cr-ff', el).hidden = true;
    post.hidden = false;
    post.innerHTML = '';
    SND.setMood('intimate');
    await W(1800); if (!alive()) return;
    post.innerHTML = `<div class="pc-center"><p class="pc-line pc-wait"></p><p class="pc-line pc-seq"></p></div>`;
    await typeText($('.pc-wait', post), p.wait, run); if (!alive()) return;
    await W(1300); if (!alive()) return;
    await typeText($('.pc-seq', post), p.sequel, run); if (!alive()) return;
    await W(1500); if (!alive()) return;

    // teaser trailer
    SND.setMood('grand');
    post.innerHTML = `<div class="teaser"><div class="teaser-bg"></div><p class="teaser-word"></p></div>`;
    const bgs = ['garden', 'rio', 'golden', 'sweaters', 'toad', 'night-laugh'].filter(has);
    for (let i = 0; i < p.teaser.length; i++) {
      if (!alive()) return;
      const w = $('.teaser-word', post);
      const bg = $('.teaser-bg', post);
      w.textContent = p.teaser[i];
      w.classList.remove('hit'); bg.classList.remove('hit');
      if (bgs.length && i < p.teaser.length - 1) bg.style.backgroundImage = `url(assets/photos/${bgs[i % bgs.length]}-sm.webp)`;
      else bg.style.backgroundImage = 'none';
      void w.offsetWidth;
      w.classList.add('hit'); bg.classList.add('hit');
      sfx(i === p.teaser.length - 1 ? 'boom' : 'whoosh');
      await W(i === p.teaser.length - 1 ? 2200 : 1300);
    }
    if (!alive()) return;

    // evidence: the thrift-store shirt
    if (C.includeShirtTeaser && has('thrift')) {
      post.innerHTML = `
        <div class="evidence">
          <p class="ev-label">${p.shirt.label}</p>
          <figure class="ev-photo">${ph('thrift', { ratio: 0.8, hot: true, px: 340 })}<span class="ev-stamp">Classified</span></figure>
          <div class="ev-lines">${p.shirt.lines.map(() => '<p></p>').join('')}</div>
        </div>`;
      sfx('stamp');
      const ls = $$('.ev-lines p', post);
      for (let i = 0; i < ls.length; i++) { if (!alive()) return; await typeText(ls[i], p.shirt.lines[i], run); await W(350); }
      if (!alive()) return;
      $('.evidence', post).classList.add('stamped');
      sfx('stamp');
      await W(900);
      await tapToContinue($('.evidence', post));
      if (!alive()) return;
    }

    // the hidden letter
    post.innerHTML = `
      <div class="pc-center">
        <button class="pc-env" type="button" aria-label="${p.letterLabel}"><span class="pc-env-seal">♥</span></button>
        <p class="pc-env-label">${p.letterLabel}</p>
      </div>`;
    sfx('chime');
    await new Promise((res) => $('.pc-env', post).addEventListener('click', res, { once: true }));
    if (!alive()) return;
    sfx('paper');
    post.innerHTML = `
      <article class="pc-letter">
        ${p.letter.map((t, i) => `<p style="--i:${i}">${t}</p>`).join('')}
        <p class="pc-sign">${esc(C.fromName)}</p>
      </article>`;
    mark('post');
    await W(calm() ? 200 : 4200 + p.letter.length * 900);
    if (!alive()) return;
    post.insertAdjacentHTML('beforeend', `
      <div class="pc-end">
        <p class="pc-continue">${p.end}</p>
        <div class="pc-btns">
          <button class="btn btn-gold btn-sm" type="button" id="pcReplay">${ICON.replay} ${p.replay}</button>
          <button class="btn btn-ghost btn-sm" type="button" id="pcScenes">${p.scenes}</button>
        </div>
      </div>`);
    SND.setMood('finale');
    FX.confetti({ n: 120 });
    $('#pcReplay').addEventListener('click', () => { closeCredits(); setTimeout(() => location.reload(), 300); });
    $('#pcScenes').addEventListener('click', () => { closeCredits(); setTimeout(openScenes, 400); });
  }

  /* ================================================================== INFINITY STONES */
  function collectStone(id, btn) {
    if (S.done['stone:' + id]) return;
    const s = C.stones.find((x) => x.id === id);
    const sock = $(`.sock[data-sock="${id}"]`);
    const from = btn.getBoundingClientRect();
    mark('stone:' + id);
    sfx('stone');
    FX.burst(from.left + from.width / 2, from.top + from.height / 2, [s.color, '#fff'], 26);
    // fly a gem to the HUD
    if (sock && !calm()) {
      const to = sock.getBoundingClientRect();
      const g = document.createElement('i');
      g.className = 'gem-fly';
      g.style.setProperty('--sc', s.color);
      g.style.left = from.left + from.width / 2 - 9 + 'px';
      g.style.top = from.top + from.height / 2 - 9 + 'px';
      document.body.appendChild(g);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        g.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(.55)`;
        g.style.opacity = '0.4';
      }));
      setTimeout(() => { g.remove(); sock.classList.add('got', 'pulse'); setTimeout(() => sock.classList.remove('pulse'), 900); }, 950);
    } else if (sock) sock.classList.add('got');
    btn.classList.add('taken');
    setTimeout(() => btn.remove(), 400);
    const n = C.stones.filter((x) => S.done['stone:' + x.id]).length;
    toast(`<b style="color:${s.color}">${s.name}</b> ${C.ui.stoneFound} · ${n} / 6`);
    if (n === 6) setTimeout(() => openGauntlet(), 1500);
  }

  function openGauntlet() {
    const g = C.gauntlet;
    const n = C.stones.filter((x) => S.done['stone:' + x.id]).length;
    const all = n === 6;
    const html = `
      <div class="gauntlet ${all ? 'all' : ''}">
        <p class="eyebrow">${g.title}</p>
        <h3 class="g-title">${all ? g.allTitle : `${n} of 6`}</h3>
        <p class="g-sub">${all ? g.allBody : g.sub}</p>
        <ul class="g-list">${C.stones.map((s) => {
          const got = S.done['stone:' + s.id];
          return `<li class="${got ? 'got' : ''}" style="--sc:${s.color}"><i class="g-gem"></i><span class="g-name">${got ? s.name : '???'}</span><span class="g-hint">${got ? s.where : `${s.where} · ${s.hint}`}</span></li>`;
        }).join('')}</ul>
        ${all ? `<button class="btn btn-gold g-snap" type="button">${g.snap}</button><div class="g-after" hidden><p class="g-after-text">${g.after}</p><p class="eyebrow">${g.rewardsTitle}</p><div class="g-rewards">${g.rewards.map(([t, d], i) => `<div class="g-ticket" style="--i:${i}"><b>${t}</b><span>${d}</span><small>Valid: forever · No. 27-${i + 1}</small></div>`).join('')}</div></div>` : ''}
      </div>`;
    const el = openSheet(html, { cls: 'sheet-gauntlet', label: g.title });
    const snap = $('.g-snap', el);
    if (snap) snap.addEventListener('click', () => {
      sfx('snap');
      document.body.classList.add('flash');
      setTimeout(() => document.body.classList.remove('flash'), 700);
      snap.hidden = true;
      $('.g-after', el).hidden = false;
      FX.confetti({ n: 160 });
      S.done.snapped = 1; save();
    });
  }

  /* ================================================================== SCENE SELECTION */
  function renderScenes() {
    const u = C.ui;
    $('#scenes').innerHTML = `
      <div class="scenes-bg" data-sclose></div>
      <div class="scenes-panel" role="dialog" aria-modal="true" aria-label="${u.scenes}" tabindex="-1">
        <div class="scenes-head"><p class="eyebrow">${u.scenes}</p><button class="sheet-x" type="button" data-sclose aria-label="${u.close}">×</button></div>
        <div class="explored">
          <p class="big-pct"><b id="bigPct">0</b>%</p>
          <p class="explored-txt">${u.explored}</p>
          <div class="explored-bar"><i id="bigBar"></i></div>
        </div>
        <ol class="scene-list">
          ${C.chapters.map((ch) => `<li><button type="button" data-go="${ch.id}"><span class="sn">${ch.num}</span><span class="st">${ch.title}</span><span class="sc" aria-hidden="true">✓</span></button></li>`).join('')}
          <li><button type="button" data-go="credits"><span class="sn">✦</span><span class="st">End credits</span><span class="sc" aria-hidden="true">✓</span></button></li>
        </ol>
        <div class="scene-tools">
          <label class="switch"><input type="checkbox" id="optSound" ${S.sound ? 'checked' : ''}><span class="switch-ui" aria-hidden="true"></span><span>${u.soundtrack}</span></label>
          <label class="switch"><input type="checkbox" id="optSfx" ${S.sfx ? 'checked' : ''}><span class="switch-ui" aria-hidden="true"></span><span>${u.effects}</span></label>
          <label class="switch"><input type="checkbox" id="optCalm" ${S.calm ? 'checked' : ''}><span class="switch-ui" aria-hidden="true"></span><span>${u.calm}</span></label>
          <div class="tool-row">
            <button class="btn btn-ghost btn-sm" type="button" id="optReplay">${ICON.replay} ${u.replay}</button>
            <button class="link-btn" type="button" id="optReset">${u.reset}</button>
          </div>
        </div>
      </div>`;
    const n = $('#scenes');
    n.addEventListener('click', (e) => {
      if (e.target.closest('[data-sclose]')) { closeScenes(); return; }
      const go = e.target.closest('[data-go]');
      if (go) {
        closeScenes();
        const id = go.dataset.go;
        if (id === 'credits') { setTimeout(rollCredits, 350); return; }
        setTimeout(() => $('#' + id).scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }), 200);
      }
    });
    $('#optSound').addEventListener('change', (e) => setSound(e.target.checked));
    $('#optSfx').addEventListener('change', (e) => { S.sfx = e.target.checked; save(); SND.setSfx(S.sfx); });
    $('#optCalm').addEventListener('change', (e) => { S.calm = e.target.checked; save(); applyCalm(); });
    $('#optReplay').addEventListener('click', () => { closeScenes(); setTimeout(() => { document.body.classList.add('is-opening'); playOpening(); }, 300); });
    $('#optReset').addEventListener('click', () => {
      if (window.confirm(u.resetConfirm)) { try { localStorage.removeItem(KEY); } catch (e) { /* ok */ } location.reload(); }
    });
  }
  function openScenes() {
    const n = $('#scenes');
    n.hidden = false;
    updateProgress();
    requestAnimationFrame(() => { n.classList.add('open'); $('.scenes-panel', n).focus({ preventScroll: true }); });
    sfx('whoosh');
  }
  function closeScenes() {
    const n = $('#scenes');
    n.classList.remove('open');
    setTimeout(() => { n.hidden = true; }, calm() ? 10 : 400);
  }

  /* ================================================================== global listeners */
  function bindGlobal() {
    // speech-bubble hotspots and stones, anywhere
    document.addEventListener('click', (e) => {
      const st = e.target.closest('[data-stone]');
      if (st) { e.stopPropagation(); collectStone(st.dataset.stone, st); return; }
      const hot = e.target.closest('.hot');
      if (hot) {
        e.stopPropagation();
        const box = hot.parentElement;
        const open = $('.bubble', box);
        if (open && open._for === hot) { open.remove(); return; }
        if (open) open.remove();
        const b = document.createElement('span');
        b.className = 'bubble';
        b.textContent = hot.dataset.say;
        b._for = hot;
        const x = parseFloat(hot.style.left), y = parseFloat(hot.style.top);
        b.style.left = Math.min(70, Math.max(30, x)) + '%';
        b.style.top = y + '%';
        b.classList.toggle('below', y < 30);
        box.appendChild(b);
        sfx('pop');
        return;
      }
      if (!e.target.closest('.bubble')) $$('.bubble').forEach((b) => b.remove());
    }, true);

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const top = $('#sheet-root').lastElementChild;
      if (top && top._close) top._close();
      else if (!$('#scenes').hidden) closeScenes();
      else if (!$('#credits').hidden) closeCredits();
    });

    // konami code
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let pos = 0;
    document.addEventListener('keydown', (e) => {
      pos = (e.key === code[pos] || e.key.toLowerCase() === code[pos]) ? pos + 1 : (e.key === code[0] ? 1 : 0);
      if (pos === code.length) { pos = 0; toast(C.ui.konami); FX.confetti({ n: 150 }); sfx('stone'); }
    });

    // chapter tracking: background mood, soundtrack mood, progress
    const sceneIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const s = e.target;
      document.body.dataset.scene = s.dataset.scene;
      if ($('#credits').hidden) SND.setMood(s.dataset.scene);
      if (s.id !== 'theend') mark('seen:' + s.id);
    }), { rootMargin: '-45% 0px -45% 0px' });
    $$('#story > .chapter').forEach((s) => sceneIO.observe(s));

    // star parallax
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { FX.setScroll(window.scrollY); ticking = false; });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => { if (document.hidden) SND.suspend(); else SND.resume(S.sound); });
    // she pressed play on the YouTube player herself
    document.addEventListener('snd:manualplay', () => { if (!S.sound) { S.sound = true; save(); syncSoundUI(); } });
    if (mqReduce.addEventListener) mqReduce.addEventListener('change', applyCalm);
  }

  /* ================================================================== boot */
  function boot() {
    applyCalm();
    SND.setSfx(S.sfx);
    SND.ytLoad(); // get the YouTube player ready while she looks at the ticket
    renderHUD();
    renderGate();
    bindGate();
    renderCh1();
    renderCh2();
    renderCh3();
    renderIntermission();
    renderCh4();
    renderCh5();
    renderCh6();
    renderCh7();
    renderCake();
    renderCh8();
    renderScenes();
    bindGlobal();
    updateProgress();
    // preload the opening flipbook
    C.opening.flipbook.filter(has).forEach((f) => { const i = new Image(); i.src = `assets/photos/${f}-sm.webp`; });
    console.log('%cThe Multiverse of You · Chapter 27', 'font: 600 16px Georgia; color: #f2c46d');
    console.log('%cCurious, aren\'t you? There are six stones hidden in here. No cheating. ✦', 'color:#bbb');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
