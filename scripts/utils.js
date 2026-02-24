/* ─── MATH LAB — shared utilities ──────────────────────────────────── */

/**
 * Set up a canvas for crisp rendering on HiDPI screens.
 * Returns { canvas, ctx, W, H }
 */
function setupCanvas(id, width, height) {
  const canvas = document.getElementById(id);
  const dpr = window.devicePixelRatio || 1;
  canvas.width  = width  * dpr;
  canvas.height = height * dpr;
  canvas.style.width  = width  + 'px';
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { canvas, ctx, W: width, H: height };
}

/**
 * Toggle code panel visibility
 */
function initCodePanels() {
  document.querySelectorAll('.code-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.closest('.code-panel').querySelector('.code-panel__body');
      const isOpen = body.classList.toggle('visible');
      btn.textContent = isOpen ? '— Masquer' : '+ Voir le code';
    });
  });
}

/**
 * Toggle accordion sections
 */
function initAccordions() {
  document.querySelectorAll('.accordion__trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.nextElementSibling.classList.toggle('open', !expanded);
    });
  });
}

/**
 * Map value from one range to another
 */
function map(v, inMin, inMax, outMin, outMax) {
  return outMin + (v - inMin) / (inMax - inMin) * (outMax - outMin);
}

/**
 * Clamp
 */
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

/**
 * Normalize a 2D vector
 */
function normalize(vx, vy) {
  const len = Math.sqrt(vx*vx + vy*vy) || 1;
  return { x: vx/len, y: vy/len };
}

// Auto-init — appelé directement car utils.js est toujours
// chargé en bas du body (DOM déjà disponible)
initCodePanels();
initAccordions();
