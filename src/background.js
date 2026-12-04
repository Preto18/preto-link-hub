/**
 * Subtle procedural harmonic-wave contour background on OLED black.
 * Reacts gently to pointer movement, pauses when tab is hidden,
 * and renders a single static frame when prefers-reduced-motion is enabled.
 */
export function initAnimatedBackground(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let time = 0;

  const pointer = {
    x: 0.5,
    y: 0.4,
    targetX: 0.5,
    targetY: 0.4,
    active: false
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.targetX - pointer.x) * 0.04;
    pointer.y += (pointer.targetY - pointer.y) * 0.04;

    const lines = width < 640 ? 11 : 16;
    const step = width < 640 ? 28 : 22;
    const px = pointer.x * width;
    const py = pointer.y * height;

    for (let i = 0; i < lines; i++) {
      const ratio = i / (lines - 1);
      const baseY = height * (0.1 + ratio * 0.84);
      const isAccentLine = i === 4 || i === 10;

      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const nx = x / width;
        const primaryWave = Math.sin(nx * 5.2 + t * 0.42 + i * 0.55) * 24;
        const secondaryWave = Math.cos(nx * 9.5 - t * 0.28 + i * 0.35) * 10;
        const drift = Math.sin(t * 0.18 + ratio * Math.PI) * 12;

        // Subtle local displacement near pointer
        const dx = x - px;
        const dy = baseY - py;
        const distSq = dx * dx + dy * dy;
        const influence = pointer.active ? Math.exp(-distSq / 75000) * 28 : 0;

        const y = baseY + primaryWave + secondaryWave + drift - influence;

        if (x === -step) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      if (isAccentLine) {
        ctx.strokeStyle = "rgba(52, 211, 153, 0.18)";
        ctx.lineWidth = 1.15;
      } else {
        const alpha = 0.045 + Math.sin(ratio * Math.PI) * 0.045;
        ctx.strokeStyle = `rgba(226, 236, 231, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    }
  }

  function tick() {
    time += 0.014;
    drawFrame(time);
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (reducedMotionQuery.matches) {
      drawFrame(1.2);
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

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotionQuery.matches) drawFrame(1.2);
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (width <= 0 || height <= 0) return;
      pointer.targetX = event.clientX / width;
      pointer.targetY = event.clientY / height;
      pointer.active = true;
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  reducedMotionQuery.addEventListener("change", () => {
    stop();
    start();
  });

  resize();
  start();
}
