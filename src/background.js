/**
 * Minimalist ambient canvas background on midnight navy (#080c14).
 * Combines slow hairline contour curves with sparse micro-points,
 * pauses when tab is hidden, and renders a static frame on reduced motion.
 */
export function initAnimatedBackground(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let time = 0;
  let particles = [];

  const pointer = {
    x: 0.5,
    y: 0.45,
    targetX: 0.5,
    targetY: 0.45,
    active: false
  };

  function seedParticles() {
    const count = width < 640 ? 18 : 30;
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 0.9,
      vy: 0.08 + Math.random() * 0.14,
      vx: (Math.random() - 0.5) * 0.06,
      alpha: 0.08 + Math.random() * 0.16,
      tone: i % 5 === 0 ? "212, 169, 77" : i % 7 === 0 ? "45, 212, 191" : "226, 232, 240"
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }

  function drawFrame(t, moveParticles) {
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.targetX - pointer.x) * 0.035;
    pointer.y += (pointer.targetY - pointer.y) * 0.035;

    const lines = width < 640 ? 5 : 7;
    const step = width < 640 ? 32 : 26;
    const px = pointer.x * width;
    const py = pointer.y * height;

    for (let i = 0; i < lines; i++) {
      const ratio = lines === 1 ? 0.5 : i / (lines - 1);
      const baseY = height * (0.16 + ratio * 0.68);

      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const nx = x / Math.max(width, 1);
        const waveA = Math.sin(nx * 3.4 + t * 0.22 + i * 0.7) * 18;
        const waveB = Math.cos(nx * 6.2 - t * 0.15 + i * 0.45) * 7;

        const dx = x - px;
        const dy = baseY - py;
        const distSq = dx * dx + dy * dy;
        const push = pointer.active ? Math.exp(-distSq / 90000) * 14 : 0;

        const y = baseY + waveA + waveB - push;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      if (i === 2) {
        ctx.strokeStyle = "rgba(212, 169, 77, 0.10)";
        ctx.lineWidth = 1;
      } else if (i === 4) {
        ctx.strokeStyle = "rgba(45, 212, 191, 0.08)";
        ctx.lineWidth = 1;
      } else {
        ctx.strokeStyle = "rgba(186, 202, 224, 0.045)";
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    }

    for (const p of particles) {
      if (moveParticles) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -4) p.y = height + 4;
        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.tone}, ${p.alpha})`;
      ctx.fill();
    }
  }

  function tick() {
    time += 0.012;
    drawFrame(time, true);
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (reducedMotionQuery.matches) {
      drawFrame(1.0, false);
      return;
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const onResize = () => {
    resize();
    if (reducedMotionQuery.matches) drawFrame(1.0, false);
  };

  const onMove = (event) => {
    if (width <= 0 || height <= 0) return;
    pointer.targetX = event.clientX / width;
    pointer.targetY = event.clientY / height;
    pointer.active = true;
  };

  const onLeave = () => {
    pointer.active = false;
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  const onReduceChange = () => {
    stop();
    start();
  };

  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVisibility);
  reducedMotionQuery.addEventListener("change", onReduceChange);

  resize();
  start();

  return () => {
    stop();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
    reducedMotionQuery.removeEventListener("change", onReduceChange);
  };
}
