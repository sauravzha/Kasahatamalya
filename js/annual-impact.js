/**
 * ==============================================================================
 * KSHAMTALAYA — Achievements & Impact 2025–26 Controller
 * Handles Interactive Tabs, Sliding Pill, and Viewport Number Count-Up
 * ==============================================================================
 */

export function initAnnualImpact() {
  const section = document.getElementById('achievements-2025');
  if (!section) return;

  setupTabs();
  setupCounters();
}

/**
 * Interactive Tab Switcher with Animated Sliding Pill
 */
function setupTabs() {
  const tabsWrap = document.querySelector('.achieve-tabs');
  const pill = document.getElementById('achieveTabPill');
  const tabBtns = document.querySelectorAll('.achieve-tab-btn');
  const panels = document.querySelectorAll('.achieve-panel');

  if (!tabsWrap || !pill || !tabBtns.length) return;

  function updatePill(activeBtn) {
    if (!activeBtn) return;
    const offsetLeft = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    pill.style.left = `${offsetLeft}px`;
    pill.style.width = `${width}px`;
  }

  // Set initial pill position
  const initialActive = document.querySelector('.achieve-tab-btn.active') || tabBtns[0];
  setTimeout(() => updatePill(initialActive), 60);

  // Recalculate on window resize
  window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.achieve-tab-btn.active');
    updatePill(currentActive);
  });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      if (!targetId) return;

      // Update button active state
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Move pill
      updatePill(btn);

      // Switch panels
      panels.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-hidden', 'true');
      });

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.setAttribute('aria-hidden', 'false');

        // Re-check counters inside the newly visible panel
        triggerCountersInPanel(targetPanel);
      }
    });
  });
}

/**
 * Viewport Intersection Observer & Smooth Number Count-Up
 */
function setupCounters() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.achieve-count-up');
  if (!counters.length) return;

  if (prefersReducedMotion) {
    // Directly display final value
    counters.forEach(c => {
      const target = c.dataset.target || c.textContent.trim();
      c.textContent = target;
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateNumber(el);
        obs.unobserve(el);
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: '0px 0px -40px 0px'
  });

  counters.forEach(c => observer.observe(c));
}

function triggerCountersInPanel(panel) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const unobserved = panel.querySelectorAll('.achieve-count-up:not(.has-counted)');
  unobserved.forEach(el => animateNumber(el));
}

function animateNumber(el) {
  if (el.classList.contains('has-counted')) return;
  el.classList.add('has-counted');

  const rawTarget = el.dataset.target || el.textContent.trim();
  const hasPlus = rawTarget.includes('+');
  const numericString = rawTarget.replace(/[^0-9]/g, '');
  const endVal = parseInt(numericString, 10);

  if (isNaN(endVal)) {
    el.textContent = rawTarget;
    return;
  }

  const duration = 1500; // ms
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out quad
    const ease = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(ease * endVal);

    // Format with commas
    const formatted = current.toLocaleString('en-IN');
    el.textContent = formatted + (progress === 1 && hasPlus ? '+' : '');

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      el.textContent = endVal.toLocaleString('en-IN') + (hasPlus ? '+' : '');
    }
  }

  requestAnimationFrame(updateCount);
}
