/* =====================================================================
   THE MULTIVERSE OF YOU · visual effects
   - #stars: a slow starfield behind everything (parallax on scroll)
   - #fx:    confetti, bursts and fireworks on top
   Both canvases sleep when nothing is moving.
   ===================================================================== */
window.FX = (() => {
  'use strict';
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let calm = false;
  let scrollY = 0;

  /* ---------------------------------------------------------------- starfield */
  const sc = document.getElementById('stars');
  const sx = sc.getContext('2d');
  let SW = 0, SH = 0, stars = [], shoot = null, starRaf = 0, lastShoot = 0;

  function sizeStars() {
    SW = window.innerWidth; SH = window.innerHeight;
    sc.width = Math.round(SW * DPR); sc.height = Math.round(SH * DPR);
    sc.style.width = SW + 'px'; sc.style.height = SH + 'px';
    sx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(260, (SW * SH) / 5200));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * SW,
      y: Math.random() * SH * 3,
      r: Math.random() < 0.08 ? 1.1 + Math.random() * 0.9 : 0.35 + Math.random() * 0.75,
      d: 0.08 + Math.random() * 0.5,      // depth: how much it moves on scroll
      t: Math.random() * Math.PI * 2,      // twinkle phase
      s: 0.4 + Math.random() * 1.4,        // twinkle speed
      c: Math.random() < 0.12 ? (Math.random() < 0.5 ? '255,214,160' : '190,175,255') : '255,255,255'
    }));
  }

  function drawStars(now) {
    sx.clearRect(0, 0, SW, SH);
    const tt = now / 1000;
    for (const st of stars) {
      let y = (st.y - scrollY * st.d) % (SH * 3);
      if (y < 0) y += SH * 3;
      if (y > SH + 4) continue;
      const a = calm ? 0.7 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(st.t + tt * st.s));
      sx.fillStyle = `rgba(${st.c},${(a * (0.5 + st.d)).toFixed(3)})`;
      sx.beginPath();
      sx.arc(st.x, y, st.r, 0, Math.PI * 2);
      sx.fill();
    }
    // the occasional shooting star
    if (!calm) {
      if (!shoot && now - lastShoot > 9000 && Math.random() < 0.004) {
        lastShoot = now;
        shoot = { x: Math.random() * SW * 0.7, y: Math.random() * SH * 0.35, vx: 7 + Math.random() * 4, vy: 2.4 + Math.random() * 1.6, life: 1 };
      }
      if (shoot) {
        const g = sx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 12, shoot.y - shoot.vy * 12);
        g.addColorStop(0, `rgba(255,240,210,${shoot.life})`);
        g.addColorStop(1, 'rgba(255,240,210,0)');
        sx.strokeStyle = g; sx.lineWidth = 1.4;
        sx.beginPath(); sx.moveTo(shoot.x, shoot.y); sx.lineTo(shoot.x - shoot.vx * 12, shoot.y - shoot.vy * 12); sx.stroke();
        shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.life -= 0.018;
        if (shoot.life <= 0 || shoot.x > SW + 50) shoot = null;
      }
    }
  }

  function starLoop(now) {
    drawStars(now);
    starRaf = calm || document.hidden ? 0 : requestAnimationFrame(starLoop);
  }
  function kickStars() {
    if (!starRaf) starRaf = requestAnimationFrame(starLoop);
  }

  /* ---------------------------------------------------------------- particles */
  const fc = document.getElementById('fx');
  const fx = fc.getContext('2d');
  let FW = 0, FH = 0, parts = [], rockets = [], fxRaf = 0, fwUntil = 0, fwNext = 0;
  const PALETTE = ['#f2c46d', '#ff5d7d', '#ff9cc0', '#bfa9ff', '#41e3cf', '#ffffff', '#ffb547'];

  function sizeFx() {
    FW = window.innerWidth; FH = window.innerHeight;
    fc.width = Math.round(FW * DPR); fc.height = Math.round(FH * DPR);
    fc.style.width = FW + 'px'; fc.style.height = FH + 'px';
    fx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  function burst(x, y, colors = PALETTE, n = 22) {
    if (calm) n = Math.min(n, 10);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3.8;
      parts.push({ k: 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.05, drag: 0.94, life: 1, decay: 0.022 + Math.random() * 0.02, r: 1.4 + Math.random() * 2, c: pick(colors) });
    }
    go();
  }

  function confetti({ x = FW / 2, y = FH * 0.32, n = 120 } = {}) {
    if (calm) n = Math.min(n, 30);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, v = 5 + Math.random() * 9;
      parts.push({
        k: Math.random() < 0.25 ? 'heart' : 'paper',
        x: x + (Math.random() - 0.5) * 40, y,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        g: 0.18, drag: 0.975, life: 1, decay: 0.0045 + Math.random() * 0.004,
        w: 5 + Math.random() * 6, h: 3 + Math.random() * 4,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, wob: Math.random() * 6,
        c: pick(PALETTE)
      });
    }
    go();
  }

  function rocket() {
    const x = FW * (0.15 + Math.random() * 0.7);
    rockets.push({ x, y: FH + 10, vx: (Math.random() - 0.5) * 1.2, vy: -(FH * 0.0105 + Math.random() * 3.2), c: pick(PALETTE), trail: [] });
  }
  function explode(r) {
    const n = 70 + ((Math.random() * 40) | 0);
    const c2 = pick(PALETTE);
    const ring = Math.random() < 0.3;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.05;
      const v = ring ? 4.2 : 1 + Math.random() * 4.6;
      parts.push({ k: 'spark', x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.045, drag: 0.965, life: 1, decay: 0.009 + Math.random() * 0.01, r: 1.2 + Math.random() * 1.3, c: Math.random() < 0.7 ? r.c : c2, px: r.x, py: r.y });
    }
    // a heart-shaped one now and then
    if (Math.random() < 0.28) {
      for (let i = 0; i < 46; i++) {
        const t = (i / 46) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        parts.push({ k: 'spark', x: r.x, y: r.y, vx: hx * 0.26, vy: hy * 0.26, g: 0.02, drag: 0.96, life: 1, decay: 0.011, r: 1.5, c: '#ff5d7d', px: r.x, py: r.y });
      }
    }
  }
  function fireworks(ms = 6000) {
    const now = performance.now();
    fwUntil = Math.max(fwUntil, now + ms);
    fwNext = now;
    go();
  }

  function heart(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.4, -s, s, -s * 0.4, 0, s * 0.3);
    ctx.fill();
  }

  function fxLoop(now) {
    fx.clearRect(0, 0, FW, FH);
    if (now < fwUntil && now >= fwNext) {
      rocket();
      if (Math.random() < 0.35) rocket();
      fwNext = now + (calm ? 900 : 380 + Math.random() * 520);
    }
    // rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push([r.x, r.y]); if (r.trail.length > 10) r.trail.shift();
      r.x += r.vx; r.y += r.vy; r.vy += 0.12;
      fx.strokeStyle = 'rgba(255,230,190,.55)'; fx.lineWidth = 1.6;
      fx.beginPath(); r.trail.forEach(([tx, ty], j) => (j ? fx.lineTo(tx, ty) : fx.moveTo(tx, ty))); fx.stroke();
      if (r.vy >= -0.6) { explode(r); rockets.splice(i, 1); }
    }
    // particles
    fx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.px = p.x; p.py = p.y;
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
      p.x += p.vx; p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > FH + 40) { parts.splice(i, 1); continue; }
      const a = Math.max(0, Math.min(1, p.life * 1.4));
      if (p.k === 'paper' || p.k === 'heart') {
        fx.globalCompositeOperation = 'source-over';
        p.rot += p.vr; p.wob += 0.12;
        fx.save();
        fx.translate(p.x + Math.sin(p.wob) * 1.5, p.y);
        fx.rotate(p.rot);
        fx.globalAlpha = a;
        fx.fillStyle = p.c;
        if (p.k === 'heart') heart(fx, p.w * 0.9);
        else { fx.scale(1, Math.cos(p.wob)); fx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        fx.restore();
        fx.globalCompositeOperation = 'lighter';
      } else {
        fx.globalAlpha = a;
        fx.strokeStyle = p.c; fx.fillStyle = p.c;
        if (p.k === 'spark') {
          fx.lineWidth = p.r;
          fx.beginPath(); fx.moveTo(p.px, p.py); fx.lineTo(p.x, p.y); fx.stroke();
          if (Math.random() < 0.06) { fx.beginPath(); fx.arc(p.x, p.y, p.r * 1.3, 0, Math.PI * 2); fx.fill(); }
        } else {
          fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fx.fill();
        }
      }
    }
    fx.globalAlpha = 1;
    fx.globalCompositeOperation = 'source-over';
    if (parts.length || rockets.length || now < fwUntil) fxRaf = requestAnimationFrame(fxLoop);
    else { fxRaf = 0; fx.clearRect(0, 0, FW, FH); }
  }
  function go() { if (!fxRaf) fxRaf = requestAnimationFrame(fxLoop); }

  /* ---------------------------------------------------------------- wiring */
  let rT = 0;
  function resize() { sizeStars(); sizeFx(); drawStars(performance.now()); }
  window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !calm) kickStars(); });
  resize();
  kickStars();

  return {
    setCalm(on) { calm = !!on; if (calm) drawStars(performance.now()); else kickStars(); },
    setScroll(y) { scrollY = y; if (calm) drawStars(performance.now()); },
    burst, confetti, fireworks
  };
})();
