/* =====================================================================
   THE MULTIVERSE OF YOU · sound
   - The theme song plays through YouTube's own player (MOY.youtubeId).
   - When it ends, a gentle score composed in the browser takes over.
   - Optional: MOY.soundtrackFile (an mp3 you own) instead of YouTube.
   - Every sound effect is synthesized: no audio files needed.
   Nothing plays until she taps (browser rule, and good manners).
   ===================================================================== */
window.SND = (() => {
  'use strict';
  const CFG = window.MOY || {};
  const YT_ID = CFG.youtubeId || '';
  const FILE = CFG.soundtrackFile || '';

  let ctx = null, master, comp, musicBus, musicGain, sfxBus, revIn, noise = null;
  let sfxOn = true;
  let wantMusic = false;
  let mood = 'normal';

  /* ---------------------------------------------------------------- core */
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older Safari */ }
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.3;
    master = ctx.createGain(); master.gain.value = 0.85;
    master.connect(comp); comp.connect(ctx.destination);
    // reverb
    const rev = ctx.createConvolver();
    rev.buffer = impulse(3.4, 2.4);
    revIn = ctx.createGain(); revIn.gain.value = 1;
    const revOut = ctx.createGain(); revOut.gain.value = 0.42;
    revIn.connect(rev); rev.connect(revOut); revOut.connect(master);
    // buses
    musicBus = ctx.createGain(); musicBus.gain.value = 1;
    musicGain = ctx.createGain(); musicGain.gain.value = 0.0001;
    musicBus.connect(musicGain); musicGain.connect(master);
    const mSend = ctx.createGain(); mSend.gain.value = 0.7; musicGain.connect(mSend); mSend.connect(revIn);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    const sSend = ctx.createGain(); sSend.gain.value = 0.25; sfxBus.connect(sSend); sSend.connect(revIn);
    // noise
    noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // iOS unlock: play one silent sample inside the tap
    const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
    s.buffer = b; s.connect(ctx.destination); s.start(0);
    // unlock the optional mp3 inside the same tap
    if (FILE && fileEl) { fileEl.play().then(() => { if (!wantMusic) fileEl.pause(); }).catch(() => {}); }
    return true;
  }

  function impulse(sec, decay) {
    const rate = ctx.sampleRate, len = Math.floor(rate * sec), buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function osc(type, f, t, dur, peak, a = 0.005, dest = sfxBus, f2 = null) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    env(g, t, a, peak, dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + a + dur + 0.05);
  }
  function nz(t, dur, peak, type = 'bandpass', f = 1000, q = 1, f2 = null, a = 0.005) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise;
    fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    env(g, t, a, peak, dur);
    s.connect(fl); fl.connect(g); g.connect(sfxBus);
    s.start(t, Math.random() * 2); s.stop(t + a + dur + 0.05);
  }
  function bell(f, t, peak, dest = sfxBus, decay = 2) {
    const g = ctx.createGain();
    env(g, t, 0.004, peak, decay);
    g.connect(dest);
    [[1, 1], [2.01, 0.28], [3.98, 0.08]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f * mult; og.gain.value = amp;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + decay + 0.1);
    });
  }

  /* ---------------------------------------------------------------- sound effects */
  const FX = {
    whoosh(t) { nz(t, 0.5, 0.2, 'bandpass', 300, 0.8, 3600, 0.16); },
    portal(t) { nz(t, 0.7, 0.16, 'bandpass', 250, 1, 4200, 0.2); osc('sine', 180, t, 0.7, 0.06, 0.1, sfxBus, 900); bell(mtof(86), t + 0.35, 0.06); },
    tear(t) { for (let i = 0; i < 8; i++) nz(t + i * 0.032 + Math.random() * 0.01, 0.03, 0.28, 'highpass', 2600, 0.5); },
    boom(t) { osc('sine', 120, t, 1.8, 0.9, 0.004, sfxBus, 34); osc('triangle', 240, t, 0.35, 0.22, 0.002, sfxBus, 60); nz(t, 1.1, 0.32, 'lowpass', 1200, 0.6, 70); },
    riser(t) { nz(t, 0.8, 0.12, 'bandpass', 180, 2, 3800, 3); osc('sine', 110, t, 0.6, 0.04, 3, sfxBus, 330); },
    tick(t) { osc('square', 1900, t, 0.02, 0.03, 0.001); },
    type(t) { osc('square', 1100 + Math.random() * 500, t, 0.014, 0.022, 0.001); nz(t, 0.02, 0.05, 'highpass', 3000); },
    flap(t) { nz(t, 0.025, 0.1, 'highpass', 2800, 0.7); },
    pop(t) { osc('sine', 520, t, 0.1, 0.18, 0.003, sfxBus, 900); },
    flip(t) { nz(t, 0.08, 0.13, 'bandpass', 1800, 0.7); osc('sine', 170, t, 0.08, 0.07); },
    stamp(t) { nz(t, 0.12, 0.32, 'lowpass', 750, 0.7); osc('sine', 95, t, 0.16, 0.3, 0.002, sfxBus, 55); },
    paper(t) { nz(t, 0.35, 0.11, 'bandpass', 2600, 0.5, 1100, 0.05); nz(t + 0.18, 0.25, 0.08, 'bandpass', 1800, 0.5, 900, 0.05); },
    chime(t) { [86, 90, 93, 98].forEach((n, i) => bell(mtof(n), t + i * 0.09, 0.09)); },
    stone(t) { [74, 78, 81, 86, 90, 93, 98, 102].forEach((n, i) => bell(mtof(n), t + i * 0.055, 0.075, sfxBus, 2.4)); nz(t, 1.2, 0.05, 'highpass', 6000, 0.5, null, 0.4); },
    right(t) { bell(mtof(81), t, 0.11); bell(mtof(88), t + 0.11, 0.11); },
    wrong(t) { osc('triangle', 220, t, 0.22, 0.12, 0.005, sfxBus, 160); osc('triangle', 175, t + 0.17, 0.32, 0.12, 0.005, sfxBus, 110); },
    glitch(t) { for (let i = 0; i < 9; i++) osc('square', 200 + Math.random() * 1600, t + i * 0.035, 0.025, 0.03, 0.001); },
    puff(t) { nz(t, 0.22, 0.22, 'lowpass', 1000, 0.5, 280, 0.02); },
    firework(t) {
      osc('sine', 700, t, 0.5, 0.025, 0.05, sfxBus, 1900);
      nz(t + 0.55, 0.6, 0.28, 'lowpass', 2600, 0.5, 260);
      for (let i = 0; i < 14; i++) nz(t + 0.65 + Math.random() * 0.7, 0.02, 0.07, 'highpass', 4000, 0.5);
    },
    snap(t) { nz(t, 0.05, 0.55, 'highpass', 2200, 0.6); bell(mtof(62), t + 0.05, 0.12, sfxBus, 3); bell(mtof(69), t + 0.05, 0.08, sfxBus, 3); },
    hum(t) { osc('sine', 220, t, 0.8, 0.045, 1.6); osc('sine', 330, t, 0.8, 0.03, 1.6); },
    projector(t) { for (let i = 0; i < 10; i++) nz(t + i * 0.05, 0.018, 0.05, 'bandpass', 1500, 2); }
  };

  function sfx(name) {
    if (!sfxOn || !ctx || !FX[name]) return;
    if (ctx.state === 'suspended') ctx.resume();
    try { FX[name](ctx.currentTime + 0.01); } catch (e) { /* never break the page for a sound */ }
  }

  /* ---------------------------------------------------------------- built-in score */
  const BPM = 64, BEAT = 60 / BPM, BAR = BEAT * 4;
  const CHORDS = [
    { bass: 50, pad: [62, 66, 69, 76], arp: [74, 78, 81, 86] },  // D(add9)
    { bass: 49, pad: [61, 64, 69, 71], arp: [73, 76, 81, 83] },  // A/C#
    { bass: 47, pad: [59, 62, 66, 69], arp: [71, 74, 78, 81] },  // Bm7
    { bass: 43, pad: [59, 62, 66, 67], arp: [71, 74, 79, 83] }   // Gmaj7
  ];
  const MOODS = {
    normal:   { cut: 1300, pad: 0.03, bass: 0.07, arp: 0.42, bell: 0.04, oct: 0.15 },
    intimate: { cut: 700,  pad: 0.026, bass: 0.05, arp: 0.22, bell: 0.035, oct: 0.05 },
    grand:    { cut: 2300, pad: 0.036, bass: 0.085, arp: 0.68, bell: 0.045, oct: 0.3 }
  };
  const moodKind = (m) => ({ intimate: 'intimate', stars: 'intimate', cake: 'grand', finale: 'grand', credits: 'grand', grand: 'grand' }[m] || 'normal');
  let scoreOn = false, schedTimer = null, nextBar = 0, barIdx = 0;

  function pad(f, t, dur, m) {
    const fl = ctx.createBiquadFilter(), g = ctx.createGain();
    fl.type = 'lowpass'; fl.frequency.value = m.cut; fl.Q.value = 0.6;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(m.pad, t + 1.4);
    g.gain.setValueAtTime(m.pad, t + dur - 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    fl.connect(g); g.connect(musicBus);
    [-6, 6].forEach((cents) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cents;
      o.connect(fl); o.start(t); o.stop(t + dur + 0.1);
    });
  }
  function playBar(t, ch) {
    const m = MOODS[moodKind(mood)];
    ch.pad.forEach((n) => pad(mtof(n), t, BAR + 1.6, m));
    const bo = ctx.createOscillator(), bg = ctx.createGain();
    bo.type = 'sine'; bo.frequency.value = mtof(ch.bass);
    bg.gain.setValueAtTime(0.0001, t); bg.gain.exponentialRampToValueAtTime(m.bass, t + 0.4); bg.gain.exponentialRampToValueAtTime(0.0001, t + BAR + 0.6);
    bo.connect(bg); bg.connect(musicBus); bo.start(t); bo.stop(t + BAR + 0.7);
    for (let i = 0; i < 8; i++) {
      if (i === 0 || Math.random() < m.arp) {
        const n = ch.arp[(i + barIdx) % 4] + (Math.random() < m.oct ? 12 : 0);
        bell(mtof(n), t + (i * BEAT) / 2, m.bell * (i === 0 ? 1.2 : 1), musicBus, 2.2);
      }
    }
  }
  function scheduler() {
    while (nextBar < ctx.currentTime + 0.7) { playBar(nextBar, CHORDS[barIdx % 4]); nextBar += BAR; barIdx++; }
  }
  function startScore() {
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setTargetAtTime(0.9, ctx.currentTime, 1.2);
    if (scoreOn) return;
    scoreOn = true;
    nextBar = ctx.currentTime + 0.15; barIdx = 0;
    clearInterval(schedTimer);
    schedTimer = setInterval(scheduler, 120);
    scheduler();
  }
  function stopScore(fast) {
    if (!ctx) return;
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setTargetAtTime(0.0001, ctx.currentTime, fast ? 0.15 : 0.7);
    if (!scoreOn) return;
    scoreOn = false;
    const t = schedTimer;
    setTimeout(() => { if (!scoreOn) clearInterval(t); }, 2500);
  }

  /* ---------------------------------------------------------------- optional mp3 */
  let fileEl = null;
  if (FILE) {
    fileEl = new Audio(FILE);
    fileEl.loop = true; fileEl.preload = 'auto'; fileEl.volume = 0.8;
    fileEl.setAttribute('playsinline', '');
  }

  /* ---------------------------------------------------------------- YouTube theme */
  let yt = null, ytReady = false, ytFailed = false, ytPlaying = false, ytDone = false, ytErr = null;
  const readyQ = [], playingQ = [];
  const ytVol = () => ({ intimate: 45, grand: 92 }[moodKind(mood)] || 78);

  function ytLoad() {
    if (!YT_ID || yt) return;
    const U = CFG.ui || {}, G = CFG.gate || {};
    const box = document.createElement('div');
    box.id = 'ytbox'; box.className = 'ytbox is-hide';
    box.innerHTML = `
      <div class="yt-copy"><p class="yt-kicker">${G.booth || ''}</p><p class="yt-label">${G.tapPlay || ''}</p></div>
      <div class="yt-frame"><div id="ytplayer"></div></div>
      <div class="yt-bar"><span class="yt-now"><i class="yt-eq" aria-hidden="true"><b></b><b></b><b></b></i>${U.nowPlaying || 'Now playing'}</span><span class="yt-title">${CFG.youtubeTitle || ''}</span><button class="yt-min" type="button" aria-label="${U.hidePlayer || 'Hide player'}">–</button></div>
      <button class="link-btn yt-skip" type="button">${G.noMusic || 'Continue without music'}</button>`;
    document.body.appendChild(box);
    const pill = document.createElement('button');
    pill.type = 'button'; pill.className = 'yt-pill'; pill.hidden = true;
    pill.setAttribute('aria-label', U.showPlayer || 'Show player');
    pill.innerHTML = '<i class="yt-eq" aria-hidden="true"><b></b><b></b><b></b></i><span>' + (U.soundtrack || 'Soundtrack') + '</span>';
    document.body.appendChild(pill);
    box.querySelector('.yt-min').addEventListener('click', () => ytMode('pill'));
    pill.addEventListener('click', () => ytMode('dock'));
    const make = () => {
      yt = new window.YT.Player('ytplayer', {
        videoId: YT_ID,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { playsinline: 1, controls: 1, rel: 0, modestbranding: 1, start: CFG.youtubeStart || 0, origin: location.origin },
        events: {
          onReady: () => { ytReady = true; try { yt.setVolume(ytVol()); } catch (e) { /* ok */ } readyQ.splice(0).forEach((f) => f()); },
          onStateChange: (e) => {
            const st = e.data;
            if (st === 1) {
              ytPlaying = true;
              if (scoreOn) stopScore();
              if (!wantMusic) { wantMusic = true; document.dispatchEvent(new CustomEvent('snd:manualplay')); }
              playingQ.splice(0).forEach((f) => f());
            } else if (st === 0) {
              ytPlaying = false; ytDone = true;
              if (curMode === 'dock') ytMode('pill');
              if (wantMusic) startScore();
            } else if (st === 2) {
              ytPlaying = false;
            }
          },
          onError: (e) => { ytErr = e && e.data; ytFailed = true; if (window.console) console.warn('Theme song unavailable (YouTube error ' + ytErr + '). Using the built-in score.'); ytPlaying = false; playingQ.splice(0).forEach((f) => f()); if (wantMusic) startScore(); }
        }
      });
    };
    if (window.YT && window.YT.Player) make();
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); make(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => { ytFailed = true; };
      document.head.appendChild(s);
    }
  }

  const ytCan = () => !!(YT_ID && !ytFailed);
  function ytPlayNow() {
    const go = () => { try { yt.unMute(); yt.setVolume(ytVol()); yt.playVideo(); } catch (e) { /* ok */ } };
    if (ytReady) go(); else readyQ.push(go);
  }
  // Try to start the theme from a tap on the page. Resolves true if it is actually playing.
  function tryTheme(ms = 1800) {
    return new Promise((res) => {
      if (!ytCan()) { res(false); return; }
      wantMusic = true;
      ytDone = false;
      if (ytPlaying) { res(true); return; }
      let settled = false;
      const done = (v) => { if (!settled) { settled = true; res(v); } };
      playingQ.push(() => done(ytPlaying));
      ytPlayNow();
      setTimeout(() => done(ytPlaying), ms);
    });
  }
  // Resolves the next time the theme starts (e.g. she pressed play on the player itself)
  const whenThemePlays = () => new Promise((res) => { if (ytPlaying) res(true); else playingQ.push(() => res(ytPlaying)); });
  // Where the YouTube player sits: 'hide' (off screen, before anything plays), 'stage' (big, centre,
  // asking for a tap on iPhone), 'dock' (small player in the corner), 'pill' (folded into a small button).
  let curMode = 'hide';
  function ytMode(mode, onSkip) {
    const box = document.getElementById('ytbox');
    const pill = document.querySelector('.yt-pill');
    if (!box) return;
    curMode = mode;
    box.className = 'ytbox is-' + mode;
    if (pill) pill.hidden = mode !== 'pill';
    const sk = box.querySelector('.yt-skip');
    if (mode === 'stage') sk.onclick = onSkip || null;
  }
  const playerMode = () => curMode;

  /* ---------------------------------------------------------------- public music controls */
  function startMusic() {
    wantMusic = true;
    if (FILE && fileEl) { fileEl.play().catch(() => startScore()); return; }
    if (ytCan() && !ytDone) { if (!ytPlaying) ytPlayNow(); return; }
    startScore();
  }
  function stopMusic() {
    wantMusic = false;
    if (fileEl) fileEl.pause();
    if (yt && ytReady) { try { yt.pauseVideo(); } catch (e) { /* ok */ } }
    stopScore(true);
  }
  // Theme again, from the top (end credits, replayed opening)
  function playTheme() {
    if (!wantMusic) return;
    if (FILE && fileEl) { fileEl.currentTime = 0; fileEl.play().catch(() => {}); return; }
    if (!ytCan()) { startScore(); return; }
    ytDone = false;
    const go =() => { try { yt.seekTo(CFG.youtubeStart || 0, true); yt.unMute(); yt.setVolume(ytVol()); yt.playVideo(); } catch (e) { /* ok */ } };
    if (ytReady) go(); else readyQ.push(go);
  }
  function setMood(m) {
    mood = m || 'normal';
    if (yt && ytReady) { try { yt.setVolume(ytVol()); } catch (e) { /* ok */ } }
  }
  function suspend() {
    if (ctx && ctx.state === 'running') ctx.suspend();
    if (fileEl && !fileEl.paused) { fileEl.pause(); fileEl._resume = true; }
  }
  function resume(soundOn) {
    if (ctx && ctx.state === 'suspended') ctx.resume();
    if (fileEl && fileEl._resume && soundOn) { fileEl._resume = false; fileEl.play().catch(() => {}); }
    if (soundOn && wantMusic && ytCan() && !ytDone && ytReady && !ytPlaying) ytPlayNow();
  }

  return {
    init, sfx, startMusic, stopMusic, playTheme, setMood, suspend, resume,
    setSfx: (on) => { sfxOn = !!on; },
    context: () => ctx,
    hasTheme: () => ytCan(),
    themeTitle: () => CFG.youtubeTitle || '',
    ytLoad, tryTheme, whenThemePlays, ytMode, playerMode,
    isThemePlaying: () => ytPlaying,
    themeError: () => ytErr
  };
})();
