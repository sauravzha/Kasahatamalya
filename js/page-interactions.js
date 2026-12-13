/**
 * Kshamtalaya Foundation — CSP-Safe Page Interactions
 * Externalizes all interactive page behaviors so strict CSP (script-src 'self',
 * script-src-attr 'none') can protect every HTML page against malicious scripts.
 */

export function initPageInteractions() {
  initStateDeck();
  initLeaderCarousel();
  initExpandableCards();
  initAnnualReportShelf();
  initChalkboard();
  initLadderTimeline();
  initProgramsApproachTabs();
  initPressLightbox();
  initContactMaps();
  initScrollControls();
}

function initStateDeck() {
  const triggers = document.querySelectorAll('[data-state-deck]');
  if (!triggers.length) return;

  const states = ['rj', 'dl', 'br'];
  const colors = { rj: '#1CA6A0', dl: '#38B6FF', br: '#FFC72C' };

  function switchStateDeck(key) {
    if (!states.includes(key)) return;
    states.forEach((s) => {
      const tab = document.getElementById(`tab-${s}`);
      const card = document.getElementById(`deck-card-${s}`);
      if (!tab || !card) return;

      if (s === key) {
        tab.style.background = colors[s];
        tab.style.color = 'white';
        tab.style.boxShadow = `0 4px 14px ${colors[s]}66`;
        tab.classList.add('active');

        card.style.zIndex = '3';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 16px 40px rgba(0,0,0,0.15)';
        card.classList.add('active-card');
      } else {
        tab.style.background = 'transparent';
        tab.style.color = 'white';
        tab.style.boxShadow = 'none';
        tab.classList.remove('active');
        card.classList.remove('active-card');

        const offsetIndex = (states.indexOf(s) - states.indexOf(key) + 3) % 3;
        if (offsetIndex === 1) {
          card.style.zIndex = '2';
          card.style.opacity = '0.75';
          card.style.transform = 'translateY(12px) scale(0.96)';
          card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
        } else {
          card.style.zIndex = '1';
          card.style.opacity = '0.45';
          card.style.transform = 'translateY(24px) scale(0.92)';
          card.style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)';
        }
      }
    });
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      switchStateDeck(el.dataset.stateDeck);
    });
  });
}

function initLeaderCarousel() {
  const track = document.getElementById('leaderTrack');
  const filterBtns = document.querySelectorAll('.leader-filters [data-leader-filter]');
  const scrollBtns = document.querySelectorAll('[data-leader-scroll]');
  const dotBtns = document.querySelectorAll('#leaderDots [data-leader-slide]');
  const flipCards = document.querySelectorAll('.leader-flip-container');

  function updateDots(activeIndex) {
    const dots = document.querySelectorAll('#leaderDots .leader-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIndex);
    });
  }

  if (track) {
    scrollBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const direction = Number(btn.dataset.leaderScroll) || 1;
        const cardWidth = track.querySelector('.leader-card-item')?.offsetWidth || 340;
        const scrollAmount = (cardWidth + 32) * 3 * direction;
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });
    });

    dotBtns.forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = Number(dot.dataset.leaderSlide) || 0;
        const cardWidth = track.querySelector('.leader-card-item')?.offsetWidth || 340;
        const scrollTarget = (cardWidth + 32) * 3 * index;
        track.scrollTo({ left: scrollTarget, behavior: 'smooth' });
        updateDots(index);
      });
    });

    track.addEventListener(
      'scroll',
      () => {
        const cardWidth = track.querySelector('.leader-card-item')?.offsetWidth || 340;
        const step = (cardWidth + 32) * 3;
        if (step > 0) {
          const currentIndex = Math.round(track.scrollLeft / step);
          updateDots(Math.min(currentIndex, 4));
        }
      },
      { passive: true },
    );

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.leaderFilter || 'all';
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const items = document.querySelectorAll('#leaderTrack .leader-card-item');
        items.forEach((item) => {
          const match = category === 'all' || item.getAttribute('data-category') === category;
          item.style.display = match ? 'block' : 'none';
        });

        track.scrollTo({ left: 0, behavior: 'smooth' });
      });
    });
  }

  flipCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      card.classList.toggle('flipped');
    });
  });
}

function initExpandableCards() {
  document.querySelectorAll('.ladder-card, .achv-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button, [data-lightbox-trigger]')) return;
      card.classList.toggle('expanded');
    });
  });
}

function initAnnualReportShelf() {
  const modal = document.getElementById('arModal');
  if (!modal) return;

  const arReportsData = [
    { year: '2016-17', highlight: 'Foundation Year', color: '#38B6FF', desc: 'The founding year \u2014 laying the groundwork for community-led education in rural India.', pdf: '/assets/reports/annual-report-2016-17.pdf' },
    { year: '2017-18', highlight: 'Early Growth', color: '#1CA6A0', desc: 'Expanding into new communities and building the first cadre of local education leaders.', pdf: '/assets/reports/annual-report-2017-18.pdf' },
    { year: '2018-19', highlight: 'Deepening Roots', color: '#6DBE45', desc: 'Strengthening program models and deepening partnerships with government schools.', pdf: '/assets/reports/annual-report-2018-19.pdf' },
    { year: '2019-20', highlight: 'Resilience & Reach', color: '#F2994A', desc: 'Navigating challenges and innovating new approaches for underserved students.', pdf: '/assets/reports/annual-report-2019-20.pdf' },
    { year: '2020-21', highlight: 'Pandemic Response', color: '#FF6F59', desc: 'Pivoting during COVID-19 with community learning hubs and digital outreach.', pdf: '/assets/reports/annual-report-2020-21.pdf' },
    { year: '2021-22', highlight: 'Multi-State Impact', color: '#9B51E0', desc: 'Expanding across Rajasthan, Bihar and Delhi with comprehensive program delivery.', pdf: '/assets/reports/annual-report-2021-22.pdf' },
    { year: '2022-23', highlight: 'System Strengthening', color: '#01BADE', desc: 'Building systemic excellence through curriculum reform and teacher leadership.', pdf: '/assets/reports/annual-report-2022-23.pdf' },
    { year: '2023-24', highlight: 'Scaling Excellence', color: '#E94E77', desc: 'Scaling Schools of Excellence and deepening well-being curriculum integration.', pdf: '/assets/reports/annual-report-2023-24.pdf' },
    { year: '2024-25', highlight: 'Strategic Scale', color: '#FFC72C', desc: 'Continuing our impact across 100 Schools of Excellence.', pdf: '/assets/reports/annual-report-2024-25.pdf' },
    { year: '2025-26', highlight: 'Latest Impact', color: '#38B6FF', desc: 'Our most recent year — navigating a decade of impact and growing national partnerships.', pdf: '/assets/reports/annual-report-2025-26.pdf' },
  ];

  const arFileSizes = {
    'annual-report-2016-17.pdf': '2.9 MB',
    'annual-report-2017-18.pdf': '2.9 MB',
    'annual-report-2018-19.pdf': '5.9 MB',
    'annual-report-2019-20.pdf': '7.4 MB',
    'annual-report-2020-21.pdf': '34.7 MB',
    'annual-report-2021-22.pdf': '19.4 MB',
    'annual-report-2022-23.pdf': '15.8 MB',
    'annual-report-2023-24.pdf': '24.6 MB',
    'annual-report-2024-25.pdf': '8.3 MB',
    'annual-report-2025-26.pdf': '50.8 MB',
  };

  function openReportModal(idx) {
    const r = arReportsData[idx];
    if (!r) return;
    const icon = document.getElementById('arModalIcon');
    const yearEl = document.getElementById('arModalYear');
    const tag = document.getElementById('arModalTag');
    const desc = document.getElementById('arModalDesc');
    const dl = document.getElementById('arModalDownload');
    const sizeEl = document.getElementById('arModalSize');

    if (icon) icon.style.display = 'none';
    if (yearEl) yearEl.textContent = `Annual Report ${r.year}`;
    if (tag) {
      tag.textContent = r.highlight;
      tag.style.background = `${r.color}20`;
      tag.style.color = r.color;
    }
    if (desc) desc.textContent = r.desc;
    if (dl) {
      dl.href = r.pdf;
      dl.style.background = r.color;
    }
    const slug = r.pdf.split('/').pop();
    if (sizeEl) sizeEl.textContent = arFileSizes[slug] || '';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeReportModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-report-index]').forEach((book) => {
    book.addEventListener('click', () => {
      openReportModal(Number(book.dataset.reportIndex));
    });
  });

  document.querySelectorAll('[data-report-close]').forEach((closeBtn) => {
    closeBtn.addEventListener('click', closeReportModal);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeReportModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeReportModal();
    }
  });
}

function initChalkboard() {
  const canvas = document.getElementById('chalkCanvas');
  const ghostCanvas = document.getElementById('ghostCanvas');
  const frame = document.getElementById('chalkFrame');
  if (!canvas || !ghostCanvas || !frame) return;

  const ctx = canvas.getContext('2d');
  const ghostCtx = ghostCanvas.getContext('2d');
  if (!ctx || !ghostCtx) return;

  let drawing = false;
  let lastX = 0;
  let lastY = 0;
  let chalkColor = '#FFFFFF';
  let chalkSize = 4;
  let hasDrawn = false;

  function drawGhostArt() {
    ghostCtx.clearRect(0, 0, ghostCanvas.width, ghostCanvas.height);
    ghostCtx.strokeStyle = 'rgba(255,255,255,0.8)';
    ghostCtx.lineWidth = 3;
    ghostCtx.lineCap = 'round';

    const cx1 = ghostCanvas.width * 0.2;
    const cy1 = ghostCanvas.height * 0.4;
    ghostCtx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = ((i * 144 - 90) * Math.PI) / 180;
      const x = cx1 + Math.cos(angle) * 30;
      const y = cy1 + Math.sin(angle) * 30;
      if (i === 0) ghostCtx.moveTo(x, y);
      else ghostCtx.lineTo(x, y);
    }
    ghostCtx.closePath();
    ghostCtx.stroke();

    const cx2 = ghostCanvas.width * 0.7;
    const cy2 = ghostCanvas.height * 0.35;
    ghostCtx.beginPath();
    ghostCtx.arc(cx2, cy2, 25, 0, Math.PI * 2);
    ghostCtx.stroke();
    ghostCtx.beginPath();
    ghostCtx.arc(cx2 - 8, cy2 - 5, 3, 0, Math.PI * 2);
    ghostCtx.stroke();
    ghostCtx.beginPath();
    ghostCtx.arc(cx2 + 8, cy2 - 5, 3, 0, Math.PI * 2);
    ghostCtx.stroke();
    ghostCtx.beginPath();
    ghostCtx.arc(cx2, cy2 + 3, 12, 0.1 * Math.PI, 0.9 * Math.PI);
    ghostCtx.stroke();

    ghostCtx.font = '22px "Baloo 2", cursive';
    ghostCtx.fillStyle = 'rgba(255,255,255,0.8)';
    ghostCtx.fillText('Hope ♡', ghostCanvas.width * 0.42, ghostCanvas.height * 0.75);
  }

  function resizeCanvas() {
    const rect = frame.getBoundingClientRect();
    const w = Math.max(200, rect.width - 24);
    const h = Math.max(280, w * 0.5);
    canvas.width = w;
    canvas.height = h;
    canvas.style.height = `${h}px`;
    ghostCanvas.width = w;
    ghostCanvas.height = h;
    ghostCanvas.style.height = `${h}px`;
    drawGhostArt();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches && e.touches[0]) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function drawChalk(x1, y1, x2, y2) {
    ctx.strokeStyle = chalkColor;
    ctx.lineWidth = chalkSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = 0.85;
    ctx.shadowBlur = 2;
    ctx.shadowColor = chalkColor;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const dist = Math.hypot(x2 - x1, y2 - y1);
    const dots = Math.floor(dist / 3);
    for (let i = 0; i < dots; i++) {
      const t = Math.random();
      const dx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * chalkSize * 2;
      const dy = y1 + (y2 - y1) * t + (Math.random() - 0.5) * chalkSize * 2;
      ctx.globalAlpha = Math.random() * 0.15 + 0.02;
      ctx.fillStyle = chalkColor;
      ctx.fillRect(dx, dy, Math.random() * 2, Math.random() * 2);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  canvas.addEventListener('mousedown', (e) => {
    drawing = true;
    hasDrawn = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
  });
  canvas.addEventListener('mousemove', (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    drawChalk(lastX, lastY, pos.x, pos.y);
    lastX = pos.x;
    lastY = pos.y;
  });
  canvas.addEventListener('mouseup', () => { drawing = false; });
  canvas.addEventListener('mouseleave', () => { drawing = false; });

  canvas.addEventListener(
    'touchstart',
    (e) => {
      e.preventDefault();
      drawing = true;
      hasDrawn = true;
      const pos = getPos(e);
      lastX = pos.x;
      lastY = pos.y;
    },
    { passive: false },
  );
  canvas.addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault();
      if (!drawing) return;
      const pos = getPos(e);
      drawChalk(lastX, lastY, pos.x, pos.y);
      lastX = pos.x;
      lastY = pos.y;
    },
    { passive: false },
  );
  canvas.addEventListener('touchend', () => { drawing = false; });

  document.querySelectorAll('.chalk-color-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chalk-color-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      chalkColor = btn.dataset.color || '#FFFFFF';
    });
  });

  document.querySelectorAll('.chalk-size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chalk-size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      chalkSize = parseInt(btn.dataset.size, 10) || 4;
    });
  });

  const clearBtn = document.getElementById('chalkClear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasDrawn = false;
    });
  }

  const sendBtn = document.getElementById('chalkSend');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (!hasDrawn) return;

      const imgData = canvas.toDataURL('image/png');
      const plane = document.createElement('div');
      plane.className = 'paper-plane';
      const canvasRect = canvas.getBoundingClientRect();
      plane.style.left = `${canvasRect.left + canvasRect.width / 2 - 60}px`;
      plane.style.top = `${canvasRect.top + canvasRect.height / 2 - 40}px`;
      plane.style.width = '120px';
      plane.style.height = '80px';

      const planeImg = document.createElement('img');
      planeImg.src = imgData;
      planeImg.alt = 'Chalkboard message';
      planeImg.style.width = '100%';
      planeImg.style.height = '100%';
      planeImg.style.objectFit = 'contain';
      planeImg.style.borderRadius = '4px';
      planeImg.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
      plane.appendChild(planeImg);
      document.body.appendChild(plane);

      requestAnimationFrame(() => {
        plane.classList.add('flying');
      });

      const sentMsg = document.getElementById('chalkSentMsg');
      setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (sentMsg) sentMsg.classList.add('show');
      }, 400);

      setTimeout(() => {
        plane.remove();
      }, 2200);

      setTimeout(() => {
        if (sentMsg) sentMsg.classList.remove('show');
        hasDrawn = false;
      }, 3500);
    });
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
}

function initLadderTimeline() {
  const timeline = document.querySelector('.ladder-timeline');
  if (!timeline) return;

  function updateLadderProgress() {
    const rect = timeline.getBoundingClientRect();
    const windowH = window.innerHeight;
    const scrolled = Math.max(0, windowH - rect.top);
    const pct = Math.min(100, (scrolled / (rect.height + windowH * 0.3)) * 100);
    const fill = document.getElementById('ladderProgress');
    if (fill) fill.style.height = `${pct}%`;
  }

  function revealLadderCards() {
    document.querySelectorAll('.ladder-card').forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        card.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', () => {
    updateLadderProgress();
    revealLadderCards();
  }, { passive: true });

  window.addEventListener('load', () => {
    updateLadderProgress();
    revealLadderCards();
  });

  updateLadderProgress();
  revealLadderCards();
}

function initProgramsApproachTabs() {
  const tabs = document.querySelectorAll('.approach-tab');
  if (!tabs.length) return;
  const sections = ['#demonstration', '#community', '#systems'].map((id) => document.querySelector(id));
  if (!sections.some(Boolean)) return;

  window.addEventListener(
    'scroll',
    () => {
      let current = 0;
      sections.forEach((s, i) => {
        if (s && window.scrollY >= s.offsetTop - 200) current = i;
      });
      tabs.forEach((t, i) => t.classList.toggle('active', i === current));
    },
    { passive: true },
  );
}

function initPressLightbox() {
  const lb = document.getElementById('achvLightbox');
  const lbImg = document.getElementById('achvLightboxImg');
  if (!lb || !lbImg) return;

  function openLightbox(src) {
    if (!src) return;
    lbImg.src = src;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-trigger]').forEach((imgEl) => {
    imgEl.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(imgEl.currentSrc || imgEl.getAttribute('src'));
    });
  });

  lb.addEventListener('click', closeLightbox);
  const closeBtn = lb.querySelector('.achv-lightbox-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('active')) {
      closeLightbox();
    }
  });
}

function initContactMaps() {
  const cards = document.querySelectorAll('.interactive-card[data-map]');
  const mapIframe = document.getElementById('interactive-map');
  const mapLoader = document.getElementById('map-loader');
  if (!cards.length || !mapIframe || !mapLoader) return;

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');

      const newUrl = card.getAttribute('data-map');
      if (newUrl && mapIframe.src !== newUrl) {
        mapLoader.style.opacity = '1';
        setTimeout(() => {
          mapIframe.src = newUrl;
        }, 300);
      }
    });
  });

  mapIframe.addEventListener('load', () => {
    mapLoader.style.opacity = '0';
  });
}

function initScrollControls() {
  document.querySelectorAll('[data-scroll-to]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.scrollTo;
      if (target === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (target === 'bottom') {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    });
  });
}
