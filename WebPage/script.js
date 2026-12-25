/* The Hands-On Hub — interactions
   Mobile menu · scroll progress · reveal on scroll · cursor spotlight ·
   3D tile tilt · count-up stats · particle constellation background */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let showLevel = () => {}; // assigned in initLevels()

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMenu();
    initProgress();
    initReveal();
    initSpotlight();
    initTilt();
    initCounters();
    initVisitCount();
    initToTop();
    initChapters();
    initLevels();
    initConstellation();
  });

  /* ---------- Dark / light theme with circular reveal ---------- */
  function initTheme() {
    const root = document.documentElement;
    const btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    const meta = document.querySelector('meta[name="theme-color"]');

    const paint = theme => {
      root.setAttribute('data-theme', theme);
      const next = theme === 'dark' ? 'light' : 'dark';
      btn.setAttribute('aria-label', `Switch to ${next} mode`);
      btn.title = `Switch to ${next} mode`;
      if (meta) meta.content = theme === 'dark' ? '#06070d' : '#f3f5fc';
      window.dispatchEvent(new Event('themechange'));
    };
    const save = theme => { try { localStorage.setItem('hub-theme', theme); } catch (e) {} };
    paint(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      save(next);
      if (!document.startViewTransition || reduceMotion) { paint(next); return; }

      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      root.classList.add('theme-anim');
      const vt = document.startViewTransition(() => paint(next));
      vt.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 800, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
      vt.finished.finally(() => root.classList.remove('theme-anim'));
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    if (!toggle || !navList) return;
    const close = () => { navList.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      navList.classList.toggle('active', !open);
    });
    document.addEventListener('click', e => { if (!toggle.contains(e.target) && !navList.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1100) close(); });
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgress() {
    const bar = document.querySelector('.progress');
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const targets = document.querySelectorAll('.tagline, .highlight, .workshop-card, .footer-quote, .back-link, .tile, .section-head, .stats, .duo, .step-card, .summary, .level-tabs, details.chapter');
    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--d', `${(i % 3) * 70}ms`);
      el.querySelectorAll('li').forEach((li, n) => li.style.setProperty('--i', n));
    });
    if (!('IntersectionObserver' in window)) { targets.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));
  }

  /* ---------- Cursor spotlight ---------- */
  function initSpotlight() {
    if (!finePointer) return;
    document.querySelectorAll('.workshop-card, .highlight, .footer-quote, .tile').forEach(el => {
      el.classList.add('spot');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- 3D tilt ---------- */
  function initTilt() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('.tile').forEach(tile => {
      tile.addEventListener('pointermove', e => {
        const r = tile.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tile.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
        tile.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
      });
      tile.addEventListener('pointerleave', () => {
        tile.style.setProperty('--rx', '0deg');
        tile.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Count-up numbers ---------- */
  function initCounters() {
    const nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    const run = el => {
      const end = parseInt(el.dataset.count, 10);
      if (reduceMotion) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
    nums.forEach(n => io.observe(n));
  }

  async function initVisitCount() {
    const count = document.querySelector('[data-visit-count]');
    if (!count) return;

    try {
      const response = await fetch('/api/visits', { method: 'POST', cache: 'no-store' });
      if (!response.ok) throw new Error(`Visitor count request failed (${response.status})`);
      const data = await response.json();
      if (!Number.isSafeInteger(data.total) || data.total < 0) {
        throw new Error('Visitor count response was invalid');
      }
      count.textContent = data.total.toLocaleString();
    } catch (error) {
      count.textContent = '—';
      count.title = 'Visitor count is currently unavailable';
      console.error('Unable to load visitor count:', error);
    }
  }

  /* ---------- Back-to-top ---------- */
  function initToTop() {
    const btn = document.querySelector('.to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 600), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  /* ---------- Collapsible chapters ---------- */
  function initChapters() {
    const chapters = [...document.querySelectorAll('details.chapter')];
    if (!chapters.length) return;
    const openFromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id && document.getElementById(id);
      if (el && el.matches('details.chapter')) {
        const panel = el.closest('[data-level-panel]');
        if (panel && panel.hidden) showLevel(panel.dataset.levelPanel);
        el.open = true;
        setTimeout(() => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 60);
      }
    };
    document.querySelectorAll('a.chip[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (el && el.matches('details.chapter')) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); openFromHash(); }
    }));
    document.querySelectorAll('[data-expand-all]').forEach(b => b.addEventListener('click', () => {
      const panel = b.closest('[data-level-panel]') || document;
      panel.querySelectorAll('details.chapter').forEach(c => c.open = true);
    }));
    document.querySelectorAll('[data-collapse-all]').forEach(b => b.addEventListener('click', () => {
      const panel = b.closest('[data-level-panel]') || document;
      panel.querySelectorAll('details.chapter').forEach(c => c.open = false);
    }));
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }

  /* ---------- Level tabs + level-aware hero chips ---------- */
  function initLevels() {
    const tabs = [...document.querySelectorAll('.level-tab')];
    if (!tabs.length) return;
    const chipHost = document.getElementById('hero-chips');

    const syncChips = level => {
      if (!chipHost) return;
      chipHost.querySelectorAll('.chip').forEach(c => {
        c.hidden = c.dataset.chipLevel && c.dataset.chipLevel !== level;
      });
    };

    showLevel = level => {
      const tab = tabs.find(t => t.dataset.level === level);
      if (!tab) return;
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      document.querySelectorAll('[data-level-panel]').forEach(p => { p.hidden = p.dataset.levelPanel !== level; });
      syncChips(level);
    };

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => showLevel(t.dataset.level));
      t.addEventListener('keydown', e => {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.focus(); showLevel(next.dataset.level);
      });
    });
    document.querySelectorAll('[data-goto-level]').forEach(b => b.addEventListener('click', () => {
      showLevel(b.dataset.gotoLevel);
      const t = tabs.find(x => x.dataset.level === b.dataset.gotoLevel);
      if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }));
    showLevel((tabs.find(t => t.classList.contains('active')) || tabs[0]).dataset.level);
  }

  /* ---------- Particle constellation background ---------- */
  function initConstellation() {
    const canvas = document.getElementById('fx');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const readRgb = () => (getComputedStyle(document.body).getPropertyValue('--a1-rgb') || '56 189 248').trim().split(/\s+/).join(',');
    let rgb = readRgb();
    window.addEventListener('themechange', () => { rgb = readRgb(); if (reduceMotion) draw(true); });
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, dpr = 1, pts = [], raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 20000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
        r: Math.random() * 1.4 + .6
      }));
      if (reduceMotion) draw(true);
    };

    const LINK = 125, REACH = 170;
    function draw(staticFrame) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!staticFrame) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = `rgba(${rgb},.75)`;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - Math.sqrt(d) / LINK) * .26})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
        if (md < REACH * REACH) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - Math.sqrt(md) / REACH) * .6})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          if (!staticFrame) { p.x += (mouse.x - p.x) * .006; p.y += (mouse.y - p.y) * .006; }
        }
      }
      if (!staticFrame) raf = requestAnimationFrame(() => draw(false));
    }

    window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); if (!reduceMotion) draw(false); });
    window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduceMotion) { cancelAnimationFrame(raf); draw(false); }
    });
    resize();
    if (!reduceMotion) draw(false);
  }
})();