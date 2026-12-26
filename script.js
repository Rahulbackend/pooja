/* ============================================
   Pooja J — Portfolio Interactivity & Content
   ============================================ */

const ALERTS = [
  {
    source: 'SILENTBAIT · Isolation Forest',
    score: 'score: -0.78',
    desc: 'Unsupervised anomaly model flagged sequential reads across planted canary documents outside normal baseline hours.',
    rec: 'Action: Escalate & document ticket',
  },
  {
    source: 'PhishGuard AI · Async Scanner',
    score: 'risk: 0.84',
    desc: 'Bulk URL scan surfaced a lookalike domain using multi-hop redirects targeting credential-entry paths.',
    rec: 'Action: Verify trigger & blocklist',
  },
  {
    source: 'SOC Log Review · Routine Check',
    score: 'score: -0.19',
    desc: 'Single off-hours authentication matched expected maintenance window; no follow-up anomaly observed.',
    rec: 'Action: Close with brief log note',
  },
];

const PROJECTS = {
  silentbait: {
    eyebrow: 'Case Study · Insider Threat Detection',
    title: 'SILENTBAIT',
    subtitle: 'AI-Driven Insider Threat Detection · Backend: Python · Frontend: HTML, CSS, JS',
    overview:
      'SILENTBAIT combines deception engineering with unsupervised machine learning to catch suspicious internal file access early. Decoy files act as high-signal tripwires, while an Isolation Forest pipeline surfaces explainable, severity-tiered alerts on a live HTTPS dashboard.',
    pipeline: [
      'Decoy File Placement',
      'Access Telemetry Capture',
      'Isolation Forest Scoring',
      'Severity Tiering',
      'Live HTTPS Dashboard',
    ],
    highlights: [
      'Built an end-to-end Python pipeline that plants decoy files and monitors insider access behavior.',
      'Used an unsupervised Isolation Forest model to flag anomalous patterns without relying on labeled attack data.',
      'Delivered explainable, severity-tiered alerts on a live HTTPS dashboard for rapid SOC triage.',
      'Passed 7/7 simulated tests with 0 false positives.',
    ],
    stack: ['Python', 'Isolation Forest', 'HTML', 'CSS', 'JavaScript', 'HTTPS Dashboard'],
    repoUrl: '',
    demoUrl: '',
  },
  phishguard: {
    eyebrow: 'Case Study · Phishing Detection',
    title: 'PhishGuard AI Enterprise',
    subtitle: 'Phishing Detection Web Application · Apr 2026 – May 2026',
    overview:
      'PhishGuard AI Enterprise is a browser-based phishing detection application designed to streamline URL triage for security analysts. Focus was placed on making bulk URL scanning responsive, resilient, and easy to monitor in real time.',
    pipeline: [
      'Bulk URL Input',
      'Async Scan Queue',
      'Live Progress Stream',
      'Threat Triage View',
    ],
    highlights: [
      'Built the phishing detection web application using HTML, CSS, and JavaScript.',
      'Improved the bulk URL scanning workflow with asynchronous handling so scans stay responsive.',
      'Added live progress updates so analysts can track batch completion clearly without blocking the UI.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Async Workflows', 'Threat Triage UI'],
    repoUrl: '',
    demoUrl: '',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSocWidget();
  initCertFilters();
  initProjectModal();
  initCopyEmail();
  initScrollSpy();
  initReveal();
  initCyberCanvas();
});

/* Mobile Navigation */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Interactive SOC Alert Triage Widget */
function initSocWidget() {
  const rows = document.querySelectorAll('.alert-row');
  const sourceEl = document.getElementById('alertSource');
  const scoreEl = document.getElementById('alertScore');
  const descEl = document.getElementById('alertDesc');
  const recEl = document.getElementById('alertRec');
  const triageBtn = document.getElementById('triageBtn');
  const counterEl = document.getElementById('triageCounter');
  if (!rows.length || !triageBtn) return;

  const triaged = new Set();
  let activeIndex = 0;

  function renderAlert(idx) {
    activeIndex = idx;
    const item = ALERTS[idx];
    sourceEl.textContent = item.source;
    scoreEl.textContent = item.score;
    descEl.textContent = item.desc;
    recEl.textContent = item.rec;

    rows.forEach((row, i) => {
      const selected = i === idx;
      row.classList.toggle('is-active', selected);
      row.setAttribute('aria-selected', String(selected));
    });

    const isDone = triaged.has(idx);
    triageBtn.textContent = isDone ? 'Reopen Alert' : 'Mark Triaged';
    triageBtn.classList.toggle('is-done', isDone);
    counterEl.textContent = `${triaged.size}/${ALERTS.length} triaged`;
  }

  rows.forEach((row) => {
    row.addEventListener('click', () => {
      renderAlert(Number(row.dataset.alert));
    });
  });

  triageBtn.addEventListener('click', () => {
    const stateEl = document.querySelector(`[data-state-for="${activeIndex}"]`);
    if (triaged.has(activeIndex)) {
      triaged.delete(activeIndex);
      if (stateEl) {
        stateEl.textContent = 'OPEN';
        stateEl.classList.remove('is-triaged');
      }
      showToast('Alert reopened for review');
    } else {
      triaged.add(activeIndex);
      if (stateEl) {
        stateEl.textContent = 'TRIAGED';
        stateEl.classList.add('is-triaged');
      }
      showToast('Alert marked triaged');
    }
    renderAlert(activeIndex);
  });

  renderAlert(0);
}

/* Certification Filters */
function initCertFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.cert-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* Project Case Study Modal */
function initProjectModal() {
  const backdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const triggers = document.querySelectorAll('[data-open-project]');
  if (!backdrop || !closeBtn) return;

  const eyebrow = document.getElementById('modalEyebrow');
  const title = document.getElementById('modalTitle');
  const subtitle = document.getElementById('modalSubtitle');
  const overview = document.getElementById('modalOverview');
  const pipeline = document.getElementById('modalPipeline');
  const highlights = document.getElementById('modalHighlights');
  const stack = document.getElementById('modalStack');

  let lastTrigger = null;

  function openModal(key, trigger) {
    const data = PROJECTS[key];
    if (!data) return;
    lastTrigger = trigger || null;

    eyebrow.textContent = data.eyebrow;
    title.textContent = data.title;
    subtitle.textContent = data.subtitle;
    overview.textContent = data.overview;

    pipeline.innerHTML = data.pipeline
      .map((step, i) => {
        const arrow = i < data.pipeline.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">→</span>' : '';
        return `<span class="pipe-step">${step}</span>${arrow}`;
      })
      .join('');

    highlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    stack.innerHTML = data.stack.map((s) => `<span class="tag">${s}</span>`).join('');

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject, btn));
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) closeModal();
  });
}

/* Copy Email */
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

/* Active Nav Highlight */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}

/* Scroll Reveal */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/* Subtle Animated Emerald Cyber Network Canvas */
function initCyberCanvas() {
  const canvas = document.getElementById('cyberCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let nodes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.6 + 1.1,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    const maxDist = 145;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(46, 229, 139, 0.52)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.19;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(46, 229, 139, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  requestAnimationFrame(step);
}

/* Toast Helper */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}
