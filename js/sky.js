/* ==========================================================================
   SKY — twinkling stars, an occasional shooting star, and finale fireworks
   ========================================================================== */
(function () {
  'use strict';

  const canvas = document.getElementById('sky');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const confettiLayer = document.getElementById('confetti');
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const TINTS = {
    ivory: '242,234,222',
    gold: '236,205,155',
    rose: '212,162,156',
    teal: '164,198,192',
  };
  const BURST_PALETTES = [
    ['#f4dfbf', '#e7c592', '#d6b88c', '#fff3df'],
    ['#e0b0a8', '#c88f8b', '#f2d4c8', '#d6b88c'],
    ['#9dbdb6', '#7d9e9a', '#dcebe6', '#f0d6a8'],
  ];
  const CONFETTI_COLORS = ['#eed4a9', '#d6b88c', '#cb9791', '#b98582', '#9dbdb6', '#f2e8d8'];

  let W = 0, H = 0, DPR = 1;
  let stars = [];
  let particles = [];
  let shooting = null;
  let nextShootingAt = 4 + Math.random() * 5;
  let rafId = null;
  let lastTime = 0;
  let celebrating = false;
  let burstTimer = null;
  let burstStopTimer = null;
  let confettiTimers = [];

  function buildStars() {
    const count = Math.max(56, Math.min(170, Math.round((W * H) / 11500)));
    stars = [];
    for (let i = 0; i < count; i++) {
      const roll = Math.random();
      const tint = roll < 0.62 ? 'ivory' : roll < 0.82 ? 'gold' : roll < 0.93 ? 'rose' : 'teal';
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.35 + Math.random() * 1.25,
        base: 0.15 + Math.random() * 0.42,
        amp: 0.05 + Math.random() * 0.22,
        speed: 0.25 + Math.random() * 1.05,
        phase: Math.random() * Math.PI * 2,
        tint,
      });
    }
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildStars();
    if (reduceQuery.matches || document.hidden || rafId === null) draw(performance.now(), 0);
  }

  function draw(now, dt) {
    const sec = now / 1000;
    const still = dt === 0 || reduceQuery.matches;
    ctx.clearRect(0, 0, W, H);

    // --- twinkling stars ---
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      let alpha = s.base;
      if (!still) alpha += Math.sin(sec * s.speed + s.phase) * s.amp;
      if (alpha <= 0.01) continue;
      ctx.fillStyle = 'rgba(' + TINTS[s.tint] + ',' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- shooting star ---
    if (!still) updateShooting(dt, sec);
    if (shooting) drawShooting();

    // --- fireworks particles ---
    if (particles.length) {
      updateParticles(dt);
      drawParticles();
    }
  }

  function updateShooting(dt, sec) {
    if (!shooting && sec >= nextShootingAt) {
      shooting = {
        x: W * (0.34 + Math.random() * 0.56),
        y: H * (0.06 + Math.random() * 0.28),
        vx: -(W * 0.16 + 150 + Math.random() * 130),
        vy: 105 + Math.random() * 75,
        age: 0,
        dur: 0.9 + Math.random() * 0.45,
      };
    }
    if (!shooting) return;
    shooting.age += dt;
    if (shooting.age >= shooting.dur) {
      shooting = null;
      nextShootingAt = sec + 8 + Math.random() * 9;
    }
  }

  function drawShooting() {
    const p = shooting.age;
    const k = p / shooting.dur;
    const x = shooting.x + shooting.vx * p;
    const y = shooting.y + shooting.vy * p;
    const tail = 0.17;
    const tx = x - shooting.vx * tail;
    const ty = y - shooting.vy * tail;
    const alpha = Math.sin(Math.PI * k) * 0.8;
    const grad = ctx.createLinearGradient(x, y, tx, ty);
    grad.addColorStop(0, 'rgba(248,231,200,' + alpha.toFixed(3) + ')');
    grad.addColorStop(1, 'rgba(248,231,200,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,244,222,' + Math.min(1, alpha * 1.15).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function spawnBurst(x, y, palette) {
    if (reduceQuery.matches) return;
    const scale = Math.max(0.68, Math.min(1.45, Math.min(W, H) / 820));
    const count = W < 640 ? 42 : 64;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const force = (0.22 + Math.random() * 0.78) * (100 + Math.random() * 130) * scale;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force,
        age: 0,
        maxLife: 0.85 + Math.random() * 0.95,
        size: 0.9 + Math.random() * 1.6,
        color: palette[i % palette.length],
        drag: 0.982,
      });
    }
  }

  function updateParticles(dt) {
    if (!dt) return;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      const drag = Math.pow(p.drag, dt * 60);
      p.vx *= drag;
      p.vy = p.vy * drag + 24 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  function drawParticles() {
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const life = 1 - p.age / p.maxLife;
      const alpha = Math.min(1, life * 1.7);
      ctx.globalAlpha = alpha * 0.42;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size * 0.85;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
      ctx.stroke();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.55 + 0.45 * life), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function buildConfetti() {
    if (!confettiLayer || reduceQuery.matches) return;
    confettiLayer.innerHTML = '';
    const count = W < 640 ? 26 : 44;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      const isDot = Math.random() < 0.36;
      const w = isDot ? 4 + Math.random() * 4 : 5 + Math.random() * 4;
      const h = isDot ? w : 8 + Math.random() * 9;
      piece.style.setProperty('--x', (3 + Math.random() * 94).toFixed(2) + 'vw');
      piece.style.setProperty('--w', w.toFixed(1) + 'px');
      piece.style.setProperty('--h', h.toFixed(1) + 'px');
      piece.style.setProperty('--r', isDot ? '50%' : '1px');
      piece.style.setProperty('--c', CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
      piece.style.setProperty('--drift', (Math.random() * 26 - 13).toFixed(1) + 'vw');
      piece.style.setProperty('--rot', (Math.random() * 1040 - 520).toFixed(0) + 'deg');
      piece.style.setProperty('--dur', (4.4 + Math.random() * 3.2).toFixed(2) + 's');
      piece.style.setProperty('--delay', (Math.random() * 1.8).toFixed(2) + 's');
      confettiLayer.appendChild(piece);
    }
  }

  function celebrate() {
    if (celebrating) return;
    celebrating = true;
    if (reduceQuery.matches) return;

    buildConfetti();
    startLoop();

    spawnBurst(W * 0.26, H * 0.27, BURST_PALETTES[0]);
    spawnBurst(W * 0.72, H * 0.23, BURST_PALETTES[1]);
    confettiTimers.push(setTimeout(function () {
      if (celebrating) spawnBurst(W * 0.5, H * 0.18, BURST_PALETTES[2]);
    }, 280));

    burstTimer = setInterval(function () {
      if (!celebrating) return;
      spawnBurst(
        W * (0.15 + Math.random() * 0.7),
        H * (0.14 + Math.random() * 0.34),
        BURST_PALETTES[Math.floor(Math.random() * BURST_PALETTES.length)]
      );
    }, 820);

    burstStopTimer = setTimeout(function () {
      clearInterval(burstTimer);
      burstTimer = null;
    }, 7200);
    confettiTimers.push(burstStopTimer);
  }

  function stop() {
    celebrating = false;
    if (burstTimer) { clearInterval(burstTimer); burstTimer = null; }
    if (burstStopTimer) { clearTimeout(burstStopTimer); burstStopTimer = null; }
    confettiTimers.forEach(clearTimeout);
    confettiTimers = [];
    particles = [];
    shooting = null;
    if (confettiLayer) confettiLayer.innerHTML = '';
    if (reduceQuery.matches || rafId === null) draw(performance.now(), 0);
  }

  function frame(now) {
    rafId = null;
    if (reduceQuery.matches || document.hidden) return;
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    draw(now, dt);
    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (rafId !== null || reduceQuery.matches || document.hidden) return;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stopLoop() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    lastTime = 0;
  }

  function onMotionChange() {
    if (reduceQuery.matches) {
      stopLoop();
      draw(performance.now(), 0);
    } else {
      startLoop();
    }
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stopLoop();
    } else if (!reduceQuery.matches) {
      lastTime = 0;
      startLoop();
    }
  }

  let resizeRaf = null;
  window.addEventListener('resize', function () {
    if (resizeRaf !== null) return;
    resizeRaf = requestAnimationFrame(function () {
      resizeRaf = null;
      resize();
    });
  });
  document.addEventListener('visibilitychange', onVisibilityChange);
  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', onMotionChange);
  } else if (typeof reduceQuery.addListener === 'function') {
    reduceQuery.addListener(onMotionChange);
  }

  resize();
  if (!reduceQuery.matches) startLoop();

  window.NYSky = { celebrate: celebrate, stop: stop, resize: resize };
})();
