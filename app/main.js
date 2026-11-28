// DealScope main: routing, filter state and rendering. The grid, the detail
// view and the methodology page are all hash routes so the back button works
// and a screenshot can land on any view directly.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE } from './data.js';
import { filterDeals, sortDeals, countSummary, discountPct } from './filters.js';
import { dealGrid, dealDetail, howWeCheck } from './views.js';

const viewEl = document.getElementById('view');
const controlsEl = document.getElementById('controls');
const countEl = document.getElementById('count-line');
const searchEl = document.getElementById('search');
const storeEl = document.getElementById('store-filter');
const discountEl = document.getElementById('discount-filter');
const sortEl = document.getElementById('sort');
const pillsEl = document.getElementById('category-pills');
const statsEl = document.getElementById('stats-line');
const realOnlyEl = document.getElementById('real-only');

// Fill the store dropdown and the category pills once, from the data itself.
for (const store of STORES) {
  const opt = document.createElement('option');
  opt.value = store;
  opt.textContent = store;
  storeEl.appendChild(opt);
}

let activeCategory = 'All';
for (const cat of ['All', ...CATEGORIES]) {
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'pill';
  pill.textContent = cat;
  pill.setAttribute('aria-pressed', cat === 'All' ? 'true' : 'false');
  pill.addEventListener('click', () => {
    activeCategory = cat;
    for (const p of pillsEl.children) {
      p.setAttribute('aria-pressed', p.textContent === cat ? 'true' : 'false');
    }
    render();
  });
  pillsEl.appendChild(pill);
}

const dealById = new Map(DEALS.map((d) => [d.id, d]));

/** Current filter state, read from the controls. */
function currentFilters() {
  return {
    query: searchEl.value,
    category: activeCategory,
    store: storeEl.value,
    minDiscount: Number(discountEl.value) || 0,
    realOnly: realOnlyEl.checked,
  };
}

/** Render the home grid from the current filters and sort. */
function renderHome() {
  controlsEl.style.display = '';
  const filtered = filterDeals(currentFilters());
  const sorted = sortDeals(filtered, sortEl.value);
  viewEl.innerHTML = dealGrid(sorted);
  countEl.textContent = countSummary(sorted.length, DEALS.length);
  const realDeals = DEALS.filter((d) => d.verdict === 'Real deal').length;
  statsEl.innerHTML = `<strong>${DEALS.length} deals</strong> · ${STORES.length} stores · <strong>${realDeals} real deals</strong> · checked ${CHECKED_DATE}`;
}

/** Render whatever the hash route asks for. */
function render() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    const id = decodeURIComponent(hash.slice('#/deal/'.length));
    const deal = dealById.get(id);
    if (deal) {
      controlsEl.style.display = 'none';
      viewEl.innerHTML = dealDetail(deal);
      document.title = `${deal.title} — DealScope`;
      window.scrollTo(0, 0);
      window.__shotReady = true;
      return;
    }
  }
  if (hash === '#/how') {
    controlsEl.style.display = 'none';
    viewEl.innerHTML = howWeCheck();
    document.title = 'How we check — DealScope';
    window.scrollTo(0, 0);
    window.__shotReady = true;
    return;
  }
  document.title = 'DealScope — Black Friday deals, checked by hand';
  renderHome();
  window.__shotReady = true;
}

searchEl.addEventListener('input', render);
storeEl.addEventListener('change', render);
discountEl.addEventListener('change', render);
sortEl.addEventListener('change', render);
realOnlyEl.addEventListener('change', render);
window.addEventListener('hashchange', render);

render();
