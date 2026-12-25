// Course prices in RM. Write numbers only, for example 199 or 149.50.
export const PRICES = {
  sql:        { beginner: 39, intermediate: 89, advanced: 149 },
  python:     { beginner: 39, intermediate: 89, advanced: 149 },
  powerquery: { beginner: 39, intermediate: 89, advanced: 149 },
  powerbi:    { beginner: 39, intermediate: 89, advanced: 149 },
  automate:   { beginner: 39, intermediate: 89, advanced: 149 },
  career:     { beginner: 49, intermediate: 69, advanced: 99 }
};

// Edit these labels to rename levels across the course pages and enrol form.
export const LEVEL_NAMES = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced'
};

// Career Support uses package names instead of the standard course level names.
export const COURSE_LEVEL_NAMES = {
  career: {
    beginner: 'Basic',
    intermediate: 'Professional',
    advanced: 'Premium'
  }
};

export function getLevelName(course, level) {
  return COURSE_LEVEL_NAMES[course]?.[level] || LEVEL_NAMES[level] || level;
}

export function renderCoursePricing(course) {
  const fmt = amount => `RM ${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

  document.querySelectorAll('[data-price]').forEach(el => {
    const amount = PRICES?.[el.dataset.price]?.[el.dataset.level || 'beginner'];
    if (amount != null) el.textContent = fmt(amount);
  });

  document.querySelectorAll('.price-tier').forEach(tier => {
    const price = tier.querySelector('[data-price]');
    const label = tier.querySelector('.tier-level');
    if (price && label) label.textContent = getLevelName(price.dataset.price, price.dataset.level);
  });

  document.querySelectorAll('.level-tab[data-level]').forEach(tab => {
    const label = tab.querySelector('span');
    if (label) label.textContent = getLevelName(course, tab.dataset.level);
  });

  const levelList = document.querySelector('[data-level-list]');
  if (levelList) {
    levelList.textContent = `Course · ${['beginner', 'intermediate', 'advanced'].map(level => getLevelName(course, level)).join(' · ')}`;
  }

  document.querySelectorAll('[data-level-panel]').forEach(panel => {
    const label = panel.querySelector('.level-meta .pill');
    if (label) label.textContent = getLevelName(course, panel.dataset.levelPanel);
  });

  document.querySelectorAll('a.btn-primary[href*="level="]').forEach(link => {
    const level = new URL(link.href).searchParams.get('level');
    if (level && link.firstChild) link.firstChild.textContent = `Enrol in ${getLevelName(course, level)} `;
  });

  document.querySelectorAll('[data-career-level]').forEach(label => {
    label.textContent = getLevelName(course, label.dataset.careerLevel);
  });
}