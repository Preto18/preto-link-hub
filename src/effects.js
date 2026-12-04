/**
 * Vanilla ES Module adaptations of React Bits effects for GitHub Pages:
 * - Decrypted Text (terminal glyph scramble -> crisp settled copy)
 * - Spotlight + Border Glow (cursor-proximity radial border & surface highlight)
 * - Dock + Warm Tooltip (proximity magnification + shared warm hover window)
 */

const REDUCED_MOTION = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

const FINE_POINTER = () =>
  window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>_";

/**
 * Animates `visualEl` with a sequential character decryption reveal.
 * Returns a cancel function.
 */
export function runDecryptedText(visualEl, finalText, options = {}) {
  if (!visualEl) return () => {};
  const text = String(finalText || "");
  if (REDUCED_MOTION() || text.length === 0) {
    visualEl.textContent = text;
    return () => {};
  }

  const speedMs = options.speed ?? 32;
  const maxIterations = options.maxIterations ?? 8;
  let step = 0;
  let revealedCount = 0;
  let timerId = null;
  let stopped = false;

  const renderScrambled = () => {
    let html = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === " " || i < revealedCount) {
        html += ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch;
      } else {
        const rand = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        html += `<span class="decrypt-glyph">${rand}</span>`;
      }
    }
    visualEl.innerHTML = html;
  };

  renderScrambled();

  timerId = window.setInterval(() => {
    if (stopped) return;
    step += 1;
    if (step >= maxIterations) {
      revealedCount += 1;
      step = 0;
      // Fast-forward spaces immediately
      while (revealedCount < text.length && text[revealedCount] === " ") {
        revealedCount += 1;
      }
    }
    if (revealedCount >= text.length) {
      visualEl.textContent = text;
      window.clearInterval(timerId);
      timerId = null;
      return;
    }
    renderScrambled();
  }, speedMs);

  return () => {
    stopped = true;
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };
}

/**
 * Binds cursor-tracking Spotlight + Border Glow variables (--spot-x, --spot-y, --spot-alpha)
 * across all `[data-spotlight]` elements inside `rootEl`.
 */
export function bindSpotlightGroup(rootEl) {
  if (!rootEl || REDUCED_MOTION() || !FINE_POINTER()) return () => {};

  let rafId = 0;
  let lastX = 0;
  let lastY = 0;
  let inside = false;

  const update = () => {
    rafId = 0;
    const targets = rootEl.querySelectorAll("[data-spotlight]");
    targets.forEach((el) => {
      if (!inside) {
        el.style.setProperty("--spot-alpha", "0");
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = lastX - rect.left;
      const y = lastY - rect.top;

      // Proximity fade: full strength inside or within 120px of card edges
      const dx = Math.max(rect.left - lastX, 0, lastX - rect.right);
      const dy = Math.max(rect.top - lastY, 0, lastY - rect.bottom);
      const dist = Math.hypot(dx, dy);
      const proximity = Math.max(0, 1 - dist / 140);

      el.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      el.style.setProperty("--spot-alpha", proximity.toFixed(3));
    });
  };

  const schedule = () => {
    if (!rafId) rafId = window.requestAnimationFrame(update);
  };

  const onMove = (event) => {
    lastX = event.clientX;
    lastY = event.clientY;
    inside = true;
    schedule();
  };

  const onLeave = () => {
    inside = false;
    schedule();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * Attaches macOS-style proximity Dock magnification + shared Warm Tooltip behavior
 * to `.tech-dock` and its `.tech-item` children.
 */
export function initTechDock(dockEl) {
  if (!dockEl) return () => {};

  const items = Array.from(dockEl.querySelectorAll(".tech-item"));
  if (items.length === 0) return () => {};

  const reduced = REDUCED_MOTION();
  const finePointer = FINE_POINTER();

  // --- Warm Tooltip shared state ---
  let isWarm = false;
  let openTimer = null;
  let coolTimer = null;
  let activeTooltipItem = null;

  const showTooltip = (item) => {
    items.forEach((other) => {
      if (other !== item) other.classList.remove("is-tooltip-open");
    });
    item.classList.add("is-tooltip-open");
    activeTooltipItem = item;
  };

  const hideTooltip = (item) => {
    item.classList.remove("is-tooltip-open");
    if (activeTooltipItem === item) activeTooltipItem = null;
  };

  const onItemEnter = (item) => {
    if (openTimer) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }
    if (coolTimer) {
      window.clearTimeout(coolTimer);
      coolTimer = null;
    }

    if (isWarm) {
      showTooltip(item);
    } else {
      openTimer = window.setTimeout(() => {
        isWarm = true;
        showTooltip(item);
        openTimer = null;
      }, 130);
    }
  };

  const onItemLeave = (item) => {
    if (openTimer) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }
    hideTooltip(item);
    if (coolTimer) window.clearTimeout(coolTimer);
    coolTimer = window.setTimeout(() => {
      isWarm = false;
      coolTimer = null;
    }, 360);
  };

  const cleanups = [];

  items.forEach((item) => {
    const enterHandler = () => onItemEnter(item);
    const leaveHandler = () => onItemLeave(item);
    item.addEventListener("pointerenter", enterHandler);
    item.addEventListener("pointerleave", leaveHandler);
    item.addEventListener("focusin", () => {
      isWarm = true;
      showTooltip(item);
    });
    item.addEventListener("focusout", () => onItemLeave(item));
    cleanups.push(() => {
      item.removeEventListener("pointerenter", enterHandler);
      item.removeEventListener("pointerleave", leaveHandler);
    });
  });

  // --- Dock proximity magnification (smoothly interpolated on fine pointer) ---
  if (!reduced && finePointer) {
    const scales = items.map(() => 1);
    const targets = items.map(() => 1);
    let rafId = 0;

    const step = () => {
      rafId = 0;
      let settling = false;

      items.forEach((item, i) => {
        const diff = targets[i] - scales[i];
        if (Math.abs(diff) > 0.003) {
          scales[i] += diff * 0.22;
          settling = true;
        } else {
          scales[i] = targets[i];
        }

        const scale = scales[i];
        const lift = (scale - 1) * -12;
        item.style.transform = `translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(3)})`;
      });

      if (settling) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const wake = () => {
      if (!rafId) rafId = window.requestAnimationFrame(step);
    };

    const onDockMove = (event) => {
      const mx = event.clientX;
      const my = event.clientY;
      items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mx - cx, my - cy);
        const radius = 125;
        const factor = Math.max(0, 1 - dist / radius);
        // Smooth cosine curve -> max 1.32 scale without crowding neighbors
        const eased = 0.5 - 0.5 * Math.cos(factor * Math.PI);
        targets[i] = 1 + eased * 0.32;
      });
      wake();
    };

    const onDockLeave = () => {
      for (let i = 0; i < targets.length; i++) targets[i] = 1;
      wake();
    };

    dockEl.addEventListener("pointermove", onDockMove, { passive: true });
    dockEl.addEventListener("pointerleave", onDockLeave);

    cleanups.push(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      dockEl.removeEventListener("pointermove", onDockMove);
      dockEl.removeEventListener("pointerleave", onDockLeave);
    });
  }

  return () => {
    if (openTimer) window.clearTimeout(openTimer);
    if (coolTimer) window.clearTimeout(coolTimer);
    cleanups.forEach((fn) => fn());
  };
}
