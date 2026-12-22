<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Enrol | The Hands-On Hub</title>
  <meta name="description" content="Enrol in a Hands-On Hub course — pick your course, pick your level, and start building.">
  <meta name="theme-color" content="#06070d">
  <meta name="color-scheme" content="dark light">
  <meta property="og:title" content="Enrol | The Hands-On Hub">
  <meta property="og:description" content="Enrol in a Hands-On Hub course — pick your course, pick your level, and start building.">
  <link rel="icon" type="image/png" sizes="32x32" href="image/rocket_1f680.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
  <script>(function(){var d=document.documentElement,t;d.classList.add('js');try{t=localStorage.getItem('hub-theme')}catch(e){}d.setAttribute('data-theme',t==='light'?'light':'dark');var m=document.querySelector('meta[name="theme-color"]');if(m&&t==='light')m.content='#f4f6fc'})()</script>
</head>
<body class="theme-home">
<div class="bg" aria-hidden="true">
  <i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>
  <div class="grid-lines"></div>
  <canvas id="fx"></canvas>
</div>
<div class="progress" aria-hidden="true"></div>
<a class="skip-link" href="#main">Skip to content</a>
<nav class="nav" aria-label="Main">
  <div class="nav-inner">
    <a href="index.html" class="brand"><img src="image/rocket_1f680.png" alt="" width="26" height="26"><span>Hands-On Hub</span></a>
    <button class="theme-toggle" type="button" aria-label="Switch to light mode" title="Switch to light mode">
      <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
      <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </button>
    <a class="btn btn-primary nav-cta" href="enrol.html" aria-current="page">Enrol</a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-list"><span></span><span></span><span></span></button>
    <ul class="nav-list" id="nav-list">
      <li><a href="about-us.html" class="nav-about"><img src="image/about-us.svg" alt="" width="18" height="18"> About Us</a></li>
      <li><a href="sql.html" class="nav-sql"><img src="image/sql-icon.svg" alt="" width="18" height="18"> SQL</a></li>
      <li><a href="python.html" class="nav-python"><img src="image/Python-logo-notext.svg" alt="" width="18" height="18"> Python</a></li>
      <li><a href="powerquery.html" class="nav-powerquery"><img src="image/Microsoft_Office_Excel_Logo.svg" alt="" width="18" height="18"> Power Query</a></li>
      <li><a href="powerbi.html" class="nav-powerbi"><img src="image/power-bi-icon.svg" alt="" width="18" height="18"> Power BI</a></li>
      <li><a href="powerautomate.html" class="nav-automate"><img src="image/PowerAutomate_scalable.svg" alt="" width="18" height="18"> Power Automate</a></li>
      <li><a href="recruitment.html" class="nav-recruitment"><img src="image/LinkedIn_icon.svg.png" alt="" width="18" height="18"> Career Support</a></li>
    </ul>
  </div>
</nav>

<header class="hero">
  <div class="container">
    <div class="hero-orb"><img src="image/rocket_1f680.png" alt="Hub logo" class="logo"></div>
    <p class="eyebrow">Enrol</p>
    <h1>Pick your course &amp; level</h1>
    <p class="subtitle">Same course, three levels — every level builds on the one before.</p>
  </div>
</header>

<main id="main" class="container wide">
  <p class="tagline">Pick a workshop, pick a level, tell us who you are. We'll be in touch to confirm your seat.</p>

  <div class="enrol-layout">
    <form id="enrol-form" novalidate>
      <!-- Step 1: course -->
      <section class="step-card">
        <h2 class="step-title"><span class="step-no">1</span> Choose a workshop</h2>
        <div class="pick-grid" id="course-picker">
          <label class="pick t-sql">
            <input type="radio" name="course" value="sql" required>
            <span class="pick-icon"><img src="image/sql-icon.svg" alt=""></span>
            <span><b>SQL</b><small>10 chapters · 3 levels</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick t-python">
            <input type="radio" name="course" value="python" required>
            <span class="pick-icon"><img src="image/Python-logo-notext.svg" alt=""></span>
            <span><b>Python</b><small>11 chapters · 3 levels</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick t-powerquery">
            <input type="radio" name="course" value="powerquery" required>
            <span class="pick-icon"><img src="image/Microsoft_Office_Excel_Logo.svg" alt=""></span>
            <span><b>Power Query</b><small>13 chapters · 3 levels</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick t-powerbi">
            <input type="radio" name="course" value="powerbi" required>
            <span class="pick-icon"><img src="image/power-bi-icon.svg" alt=""></span>
            <span><b>Power BI</b><small>15 chapters · 3 levels</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick t-automate">
            <input type="radio" name="course" value="automate" required>
            <span class="pick-icon"><img src="image/PowerAutomate_scalable.svg" alt=""></span>
            <span><b>Power Automate</b><small>10 chapters · 3 levels</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
        </div>
      </section>

      <!-- Step 2: level -->
      <section class="step-card">
        <h2 class="step-title"><span class="step-no">2</span> Choose a level</h2>
        <div class="pick-grid level-pick" id="level-picker">
          <label class="pick">
            <input type="radio" name="level" value="beginner" required>
            <span><b>Beginner</b><small id="lvl-beginner-meta">—</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick">
            <input type="radio" name="level" value="intermediate" required>
            <span><b>Intermediate</b><small id="lvl-intermediate-meta">—</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
          <label class="pick">
            <input type="radio" name="level" value="advanced" required>
            <span><b>Advanced</b><small id="lvl-advanced-meta">—</small></span>
            <span class="pick-check" aria-hidden="true">✓</span>
          </label>
        </div>

        <!-- Level-specific additional information -->
        <div class="enrol-extra" data-for="beginner">
          <p><strong>Beginner — additional information:</strong> no prior experience required. Sample files are provided and each level is self-paced.</p>
          <p>You'll finish with one working project you can add to your portfolio.</p>
        </div>
        <div class="enrol-extra" data-for="intermediate" hidden>
          <p><strong>Intermediate — additional information:</strong> you should have completed the Beginner level (or have equivalent hands-on experience). Projects get more realistic and cover reporting practices you'll meet on the job.</p>
        </div>
        <div class="enrol-extra" data-for="advanced" hidden>
          <p><strong>Advanced — additional information:</strong> aimed at working professionals. Some chapters use paid/enterprise features (deployment, governance, performance at scale) — free or trial alternatives are noted where possible.</p>
        </div>

        <!-- Course × level specifics -->
        <div class="enrol-extra" id="level-detail" hidden></div>
      </section>

      <!-- Step 3: details -->
      <section class="step-card">
        <h2 class="step-title"><span class="step-no">3</span> Your details</h2>
        <div class="field-grid">
          <div class="field">
            <label for="name">Full name</label>
            <input id="name" name="name" type="text" autocomplete="name" placeholder="Jane Doe" required>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
          </div>
          <div class="field">
            <label for="phone">Phone</label>
            <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+60 12-345 6789" required>
          </div>
          <div class="field">
            <label for="experience">Experience with data tools</label>
            <select id="experience" name="experience">
              <option value="none">None / just starting</option>
              <option value="some">Some — I use Excel a lot</option>
              <option value="work">I work with data in my job</option>
            </select>
          </div>
          <div class="field full">
            <label for="goal">What do you want to achieve? <span class="hint">(optional)</span></label>
            <textarea id="goal" name="goal" rows="3" placeholder="e.g. automate a weekly report at work"></textarea>
          </div>
        </div>
        <label class="check-row">
          <input type="checkbox" name="terms" required>
          <span>I agree to the <a href="about-us.html">terms of enrolment</a> and consent to be contacted about this course.</span>
        </label>
      </section>

      <div class="notice" id="form-notice" role="status" aria-live="polite"></div>
    </form>

    <!-- Summary sidebar -->
    <aside class="summary workshop-card">
      <h2>Your enrolment</h2>
      <div class="sum-course">
        <div class="pick-icon" id="sum-icon"><img src="image/rocket_1f680.png" alt=""></div>
        <div>
          <b id="sum-course-name">Pick a workshop</b>
          <small id="sum-course-sub">Select a course and level</small>
        </div>
      </div>
      <div class="sum-rows">
        <div><span>Level</span><span id="sum-level">—</span></div>
        <div><span>Chapters</span><span id="sum-chapters">—</span></div>
        <div><span>Time</span><span id="sum-hours">—</span></div>
        <div><span>Format</span><span>Self-paced, online</span></div>
      </div>
      <div class="sum-total">
        <span>Course fee</span>
        <b id="sum-price">—</b>
      </div>
      <ul class="sum-includes">
        <li>Lifetime access</li>
        <li>Certificate of completion</li>
        <li>Sample files &amp; starter workbooks</li>
        <li>Email support during the course</li>
      </ul>
      <button type="submit" form="enrol-form" class="btn btn-primary btn-block">Pay with FPX <span class="arr">→</span></button>
      <p class="secure">🔒 Your details are only used to process this enrolment.</p>
    </aside>
  </div>
</main>

<footer class="site-footer">
  <div class="container foot">
    <div class="foot-brand">
      <img src="image/rocket_1f680.png" alt="" width="30" height="30">
      <div><b>The Hands-On Hub</b><small>Hands-on learning for real-world tools</small></div>
    </div>
    <ul>
      <li><a href="index.html">Homepage</a></li>
      <li><a href="about-us.html">About Us</a></li>
      <li><a href="sql.html">SQL</a></li>
      <li><a href="python.html">Python</a></li>
      <li><a href="powerquery.html">Power Query</a></li>
      <li><a href="powerbi.html">Power BI</a></li>
      <li><a href="powerautomate.html">Power Automate</a></li>
      <li><a href="recruitment.html">Career Support</a></li>
      <li><a href="enrol.html">Enrol</a></li>
    </ul>
  </div>
</footer>
<button class="to-top" aria-label="Back to top">↑</button>
<script src="script.js"></script>
<script>
/* ---------- Enrol page logic (course × level aware) ---------- */
(() => {
  'use strict';

  /* Paste your Cloudflare Worker address here */
  const PAY_URL = 'https://YOUR-WORKER.workers.dev';

  const COURSES = {
    sql: {
      name: 'SQL',
      icon: 'image/sql-icon.svg',
      themeClass: 't-sql',
      levels: {
        beginner:     { chapters: 10, hours: 6.2, price: 'RM 199', theme: 'theme-sql' },
        intermediate: { chapters: 8,  hours: 7.4, price: 'RM 249', theme: 'theme-sql' },
        advanced:     { chapters: 8,  hours: 8.7, price: 'RM 299', theme: 'theme-sql' }
      }
    },
    python: {
      name: 'Python',
      icon: 'image/Python-logo-notext.svg',
      themeClass: 't-python',
      levels: {
        beginner:     { chapters: 11, hours: 8.0, price: 'RM 199', theme: 'theme-python' },
        intermediate: { chapters: 8,  hours: 7.5, price: 'RM 249', theme: 'theme-python' },
        advanced:     { chapters: 8,  hours: 9.0, price: 'RM 299', theme: 'theme-python' }
      }
    },
    powerquery: {
      name: 'Power Query',
      icon: 'image/Microsoft_Office_Excel_Logo.svg',
      themeClass: 't-powerquery',
      levels: {
        beginner:     { chapters: 13, hours: 6.8, price: 'RM 199', theme: 'theme-powerquery' },
        intermediate: { chapters: 8,  hours: 6.5, price: 'RM 249', theme: 'theme-powerquery' },
        advanced:     { chapters: 8,  hours: 8.0, price: 'RM 299', theme: 'theme-powerquery' }
      }
    },
    powerbi: {
      name: 'Power BI',
      icon: 'image/power-bi-icon.svg',
      themeClass: 't-powerbi',
      levels: {
        beginner:     { chapters: 15, hours: 9.0, price: 'RM 199', theme: 'theme-powerbi' },
        intermediate: { chapters: 8,  hours: 7.5, price: 'RM 249', theme: 'theme-powerbi' },
        advanced:     { chapters: 8,  hours: 9.0, price: 'RM 299', theme: 'theme-powerbi' }
      }
    },
    automate: {
      name: 'Power Automate',
      icon: 'image/PowerAutomate_scalable.svg',
      themeClass: 't-automate',
      levels: {
        beginner:     { chapters: 10, hours: 5.7, price: 'RM 149', theme: 'theme-automate' },
        intermediate: { chapters: 8,  hours: 6.5, price: 'RM 199', theme: 'theme-automate' },
        advanced:     { chapters: 8,  hours: 8.0, price: 'RM 249', theme: 'theme-automate' }
      }
    }
  };

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  const form = $('#enrol-form');
  const notice = $('#form-notice');
  const sumIcon = $('#sum-icon img');
  const sumName = $('#sum-course-name');
  const sumSub = $('#sum-course-sub');
  const sumLevel = $('#sum-level');
  const sumChapters = $('#sum-chapters');
  const sumHours = $('#sum-hours');
  const sumPrice = $('#sum-price');
  const levelDetail = $('#level-detail');
  const levelExtras = $$('.enrol-extra[data-for]');

  function getSelected(name) {
    const el = form.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : '';
  }

  function setRadio(name, value) {
    const el = form.querySelector(`input[name="${name}"][value="${value}"]`);
    if (el) el.checked = true;
  }

  function applyQueryString() {
    const q = new URLSearchParams(location.search);
    const c = q.get('course');
    const l = q.get('level');
    if (c && COURSES[c]) setRadio('course', c);
    if (l && ['beginner', 'intermediate', 'advanced'].includes(l)) setRadio('level', l);
  }

  function syncLevelLabels() {
    const course = getSelected('course');
    const c = COURSES[course];
    ['beginner', 'intermediate', 'advanced'].forEach(l => {
      const meta = document.getElementById(`lvl-${l}-meta`);
      if (!meta) return;
      if (!c) { meta.textContent = '—'; return; }
      const info = c.levels[l];
      meta.textContent = `${info.chapters} ch · ~${info.hours.toFixed(1)} hrs · ${info.price}`;
    });
  }

  function syncExtras() {
    const level = getSelected('level');
    levelExtras.forEach(el => { el.hidden = el.dataset.for !== level; });
  }

  function syncDetail() {
    const course = getSelected('course');
    const level = getSelected('level');
    if (!course || !level) { levelDetail.hidden = true; return; }

    const c = COURSES[course];
    const info = c.levels[level];

    const copy = {
      beginner:     'Beginner — additional information: no prior experience required. Sample files are provided and the level is self-paced.',
      intermediate: 'Intermediate — additional information: complete the Beginner level first (or have equivalent hands-on experience). Projects are more realistic and job-focused.',
      advanced:     'Advanced — additional information: aimed at working professionals. Some chapters reference paid/enterprise features (free/trial alternatives noted where possible).'
    };

    levelDetail.hidden = false;
    levelDetail.innerHTML =
      `<p><strong>${c.name} · ${level[0].toUpperCase() + level.slice(1)}</strong> — ${info.chapters} chapters · ~${info.hours.toFixed(1)} hrs · ${info.price}</p>
       <p>${copy[level]}</p>`;
  }

  function syncSummary() {
    const course = getSelected('course');
    const level = getSelected('level');
    if (!course) {
      sumName.textContent = 'Pick a workshop';
      sumSub.textContent = 'Select a course and level';
      sumIcon.src = 'image/rocket_1f680.png';
      sumLevel.textContent = '—';
      sumChapters.textContent = '—';
      sumHours.textContent = '—';
      sumPrice.textContent = '—';
      return;
    }
    const c = COURSES[course];
    sumName.textContent = c.name;
    sumSub.textContent = level ? `${level[0].toUpperCase() + level.slice(1)} level` : 'Choose a level';
    sumIcon.src = c.icon;

    if (level) {
      const info = c.levels[level];
      sumLevel.textContent = level[0].toUpperCase() + level.slice(1);
      sumChapters.textContent = String(info.chapters);
      sumHours.textContent = `~${info.hours.toFixed(1)} hrs`;
      sumPrice.textContent = info.price;
    } else {
      sumLevel.textContent = '—';
      sumChapters.textContent = '—';
      sumHours.textContent = '—';
      sumPrice.textContent = '—';
    }

    /* Theme the whole page to match the chosen course */
    const body = document.body;
    body.classList.remove('theme-sql', 'theme-python', 'theme-powerquery', 'theme-powerbi', 'theme-automate');
    body.classList.add(c.levels[level || 'beginner'].theme);
  }

  function syncAll() {
    syncLevelLabels();
    syncExtras();
    syncDetail();
    syncSummary();
  }

  function onSubmit(e) {
    e.preventDefault();
    notice.className = 'notice';
    notice.textContent = '';

    const required = form.querySelectorAll('[required]');
    let firstInvalid = null;
    for (const el of required) {
      if (el.type === 'radio') {
        if (!form.querySelector(`input[name="${el.name}"]:checked`)) { firstInvalid = firstInvalid || el; }
      } else if (el.type === 'checkbox') {
        if (!el.checked) firstInvalid = firstInvalid || el;
      } else if (!el.value.trim()) {
        firstInvalid = firstInvalid || el;
      }
    }
    if (firstInvalid) {
      notice.classList.add('show', 'error');
      notice.textContent = 'Please fill in the required fields and pick a course and level.';
      firstInvalid.focus();
      return;
    }

    const payload = {
      course: getSelected('course'),
      level: getSelected('level'),
      name: $('#name').value.trim(),
      email: $('#email').value.trim(),
      phone: $('#phone').value.trim(),
      experience: $('#experience').value,
      goal: $('#goal').value.trim()
    };

    startPayment(payload);
  }

  async function startPayment(payload) {
    const button = document.querySelector('button[form="enrol-form"]');
    button.disabled = true;
    notice.classList.add('show');
    notice.textContent = 'Taking you to the payment page…';
    try {
      const res = await fetch(PAY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.url) throw new Error(data.error);
      location.href = data.url;
    } catch (err) {
      button.disabled = false;
      notice.classList.add('error');
      notice.textContent = 'We could not start the payment. Please try again.';
    }
  }

  /* After payment, toyyibPay sends the student back here.
     This message is not proof of payment: check the toyyibPay dashboard. */
  function showReturnStatus() {
    const status = new URLSearchParams(location.search).get('status_id');
    if (!status) return;
    notice.className = 'notice show' + (status === '3' ? ' error' : '');
    notice.textContent =
      status === '1' ? "Thank you! We'll confirm your payment and email you the next steps." :
      status === '2' ? "Your payment is pending. We'll email you once it is confirmed." :
      'The payment did not go through. Please try again.';
  }

  form.addEventListener('change', syncAll);
  form.addEventListener('submit', onSubmit);
  applyQueryString();
  syncAll();
  showReturnStatus();
})();
</script>
</body>
</html>
