/* =====================================================================
   The Hands-On Hub — Enrolment template
   1. Edit COURSES below (prices, availability, level details).
   2. Connect your payment gateway in startPayment() at the bottom.
   ===================================================================== */
(() => {
  'use strict';

  const CURRENCY = 'RM';

  /* ---------- 1. CATALOGUE — edit me ----------
     price: number (e.g. 199) or null while undecided ("Price TBA").
     available: false shows "Coming soon" and can't be selected.        */
  const COURSES = {
    python: {
      name: 'Python for Data Analysis', accent: 't-python', icon: 'image/Python-logo-notext.svg',
      levels: {
        beginner:     { available: true,  chapters: 11, hours: 6.5, price: null },
        intermediate: { available: false },
        advanced:     { available: false }
      }
    },
    powerquery: {
      name: 'Power Query', accent: 't-powerquery', icon: 'image/Microsoft_Office_Excel_Logo.svg',
      levels: {
        beginner:     { available: true,  chapters: 13, hours: 6.8, price: null },
        intermediate: { available: false },
        advanced:     { available: false }
      }
    },
    powerbi: {
      name: 'Power BI', accent: 't-powerbi', icon: 'image/power-bi-icon.svg',
      levels: {
        beginner:     { available: true,  chapters: 15, hours: 9.0, price: null },
        intermediate: { available: false },
        advanced:     { available: false }
      }
    },
    automate: {
      name: 'Power Automate Desktop', accent: 't-automate', icon: 'image/PowerAutomate_scalable.svg',
      levels: {
        beginner:     { available: true,  chapters: 10, hours: 5.7, price: null },
        intermediate: { available: false },
        advanced:     { available: false }
      }
    }
  };
  const LEVEL_LABELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

  const $ = (s, r = document) => r.querySelector(s);
  const state = { course: 'python', level: 'beginner' };

  const money = p => (p == null ? 'Price TBA' : `${CURRENCY} ${Number(p).toLocaleString('en-MY', { minimumFractionDigits: p % 1 ? 2 : 0 })}`);

  /* ---------- Render pickers ---------- */
  function renderCourses() {
    $('#course-grid').innerHTML = Object.entries(COURSES).map(([key, c]) => `
      <label class="pick ${c.accent}">
        <input type="radio" name="course" value="${key}" ${key === state.course ? 'checked' : ''}>
        <span class="pick-icon"><img src="${c.icon}" alt=""></span>
        <span><b>${c.name}</b><small>${Object.values(c.levels).filter(l => l.available).length} level available</small></span>
        <span class="pick-check" aria-hidden="true">✓</span>
      </label>`).join('');
  }

  function renderLevels() {
    const c = COURSES[state.course];
    $('#level-grid').innerHTML = Object.entries(LEVEL_LABELS).map(([key, label]) => {
      const l = c.levels[key] || { available: false };
      return `
      <label class="pick ${c.accent} ${l.available ? '' : 'is-disabled'}">
        <input type="radio" name="level" value="${key}" ${key === state.level ? 'checked' : ''} ${l.available ? '' : 'disabled'}>
        <b>${label}</b>
        <small>${l.available ? `${l.chapters} chapters · ~${l.hours} hrs` : '<span class="soon">Coming soon</span>'}</small>
        <span class="pick-check" aria-hidden="true">✓</span>
      </label>`;
    }).join('');
  }

  /* ---------- Summary ---------- */
  function renderSummary() {
    const c = COURSES[state.course], l = c.levels[state.level];
    document.body.className = document.body.className.replace(/\b(t-\w+|theme-home)\b/g, '').trim() + ' ' + c.accent;
    window.dispatchEvent(new Event('themechange')); // recolour the background particles
    $('#sum-icon').src = c.icon;
    $('#sum-name').textContent = c.name;
    $('#sum-level').textContent = LEVEL_LABELS[state.level];
    $('#sum-chapters').textContent = `${l.chapters} chapters`;
    $('#sum-hours').textContent = `~${l.hours} hours`;
    $('#sum-total').textContent = money(l.price);
    $('#course-link').href = ({ python: 'python.html', powerquery: 'powerquery.html', powerbi: 'powerbi.html', automate: 'powerautomate.html' })[state.course];
    const url = new URL(location.href);
    url.searchParams.set('course', state.course); url.searchParams.set('level', state.level);
    history.replaceState(null, '', url);
  }

  function refresh() { renderLevels(); renderSummary(); }

  /* ---------- Events ---------- */
  $('#course-grid').addEventListener('change', e => {
    if (e.target.name !== 'course') return;
    state.course = e.target.value;
    const levels = COURSES[state.course].levels;
    if (!levels[state.level] || !levels[state.level].available) state.level = Object.keys(levels).find(k => levels[k].available);
    refresh();
  });
  $('#level-grid').addEventListener('change', e => { if (e.target.name === 'level') { state.level = e.target.value; renderSummary(); } });

  $('#enrol-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget, btn = $('#pay-btn'), note = $('#notice');
    const l = COURSES[state.course].levels[state.level];
    note.className = 'notice';
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const order = {
      course: state.course, courseName: COURSES[state.course].name,
      level: state.level, levelName: LEVEL_LABELS[state.level],
      amount: l.price, currency: CURRENCY,
      customer: { name: data.get('name').trim(), email: data.get('email').trim(), phone: (data.get('phone') || '').trim() },
      promoCode: (data.get('promo') || '').trim() || null,
      createdAt: new Date().toISOString()
    };
    btn.disabled = true; btn.firstChild.textContent = 'Processing… ';
    try {
      await startPayment(order);
    } catch (err) {
      note.textContent = err && err.message ? err.message : 'Something went wrong. Please try again.';
      note.className = 'notice show error';
    } finally {
      btn.disabled = false; btn.firstChild.textContent = 'Continue to payment ';
    }
  });

  /* =====================================================================
     2. PAYMENT GATEWAY — connect yours here
     ---------------------------------------------------------------------
     `order` contains everything you need:
       { course, courseName, level, levelName, amount, currency,
         customer: { name, email, phone }, promoCode, createdAt }

     Typical flow (Stripe / Billplz / ToyyibPay / SenangPay / Razorpay…):
       1. POST `order` to YOUR server (never put secret keys in this file).
       2. The server creates a checkout session / bill and returns a URL or token.
       3. Redirect:  window.location.href = session.url
          or open the gateway's embedded widget inside #gateway-mount.
       4. Point the gateway's success / cancel URLs to
          enrol.html?status=success  and  enrol.html?status=cancelled
          (handled by showReturnStatus() below).

     Example:
       const res = await fetch('/api/checkout', {
         method: 'POST', headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(order)
       });
       if (!res.ok) throw new Error('Could not start checkout.');
       const { url } = await res.json();
       window.location.href = url;
     ===================================================================== */
  async function startPayment(order) {
    console.info('[enrol] order ready for payment gateway:', order);
    if (order.amount == null) throw new Error('This course has no price set yet. Add a price in enrol.js (COURSES).');
    // TODO: replace this line with your gateway integration (see comment above).
    throw new Error('Payment gateway not connected yet — see startPayment() in enrol.js.');
  }

  /* Shows a message when the gateway sends the customer back to this page */
  function showReturnStatus() {
    const status = new URLSearchParams(location.search).get('status');
    const note = $('#notice');
    if (status === 'success') { note.textContent = '🎉 Payment received — thank you! Check your email for access details.'; note.className = 'notice show'; }
    if (status === 'cancelled') { note.textContent = 'Payment cancelled. You have not been charged — you can try again any time.'; note.className = 'notice show error'; }
  }

  /* ---------- Init (supports ?course=python&level=beginner) ---------- */
  const q = new URLSearchParams(location.search);
  if (COURSES[q.get('course')]) state.course = q.get('course');
  const lv = COURSES[state.course].levels[q.get('level')];
  if (lv && lv.available) state.level = q.get('level');
  renderCourses(); refresh(); showReturnStatus();
})();
