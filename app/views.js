// DealScope views: turns deal objects into HTML strings. No network, no
// images — every visual is CSS and text, so the page loads from files alone.

import { discountPct, savings, sameProductElsewhere } from './filters.js';
import { CHECKED_DATE, LOWEST_YET } from './data.js';

export function money(n) {
  return `$${n.toFixed(2)}`;
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** CSS class for the verdict pill: real-deal / strong / good / mild. */
export function verdictClass(verdict) {
  return {
    'Real deal': 'verdict-real',
    'Strong price': 'verdict-strong',
    'Good price': 'verdict-good',
    'Mild discount': 'verdict-mild',
  }[verdict] || 'verdict-good';
}

function checkedLine(deal) {
  return `Checked ${CHECKED_DATE} · ${escapeHtml(deal.source)}`;
}

/** One deal card on the grid. */
export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="chip chip-cat">${escapeHtml(deal.category)}</span>
      <span class="chip chip-store">${escapeHtml(deal.store)}</span>
      <span class="badge-off">−${pct}%</span>
    </div>
    <h3 class="card-title">${escapeHtml(deal.title)}</h3>
    <div class="price-row">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="price-save">Save ${money(savings(deal))}</span>
      ${LOWEST_YET.has(deal.id) ? '<span class="tag-lowest">Lowest price yet</span>' : ''}
    </div>
    <p class="verdict ${verdictClass(deal.verdict)}"><strong>${escapeHtml(deal.verdict)}</strong> — ${escapeHtml(deal.why)}</p>
    <p class="checked">${checkedLine(deal)}</p>
    <div class="card-actions">
      <a class="btn btn-primary" href="#/deal/${deal.id}">View deal</a>
      <a class="btn btn-store" href="${deal.url}" target="_blank" rel="noopener">At ${escapeHtml(deal.store)} ↗</a>
    </div>
  </article>`;
}

/** The full grid, or an empty state when nothing matches. */
export function dealGrid(list) {
  if (!list.length) {
    return `<div class="empty">
      <p><strong>No deals match.</strong></p>
      <p>Try a different search or clear a filter.</p>
    </div>`;
  }
  return `<div class="grid">${list.map(dealCard).join('')}</div>`;
}

/** Detail page for one deal, including the cross-store comparison. */
export function dealDetail(deal) {
  const pct = discountPct(deal);
  const others = sameProductElsewhere(deal);
  const compare = others.length
    ? `<section class="compare">
      <h2>Same product at other stores</h2>
      <table class="compare-table">
        <thead><tr><th>Store</th><th>Price</th><th>Off</th><th></th></tr></thead>
        <tbody>
          <tr class="compare-this"><td>${escapeHtml(deal.store)} (this deal)</td><td>${money(deal.price)}</td><td>−${pct}%</td><td>—</td></tr>
          ${others
            .map(
              (o) => `<tr><td>${escapeHtml(o.store)}</td><td>${money(o.price)}</td><td>−${discountPct(o)}%</td><td><a href="${o.url}" target="_blank" rel="noopener">View ↗</a></td></tr>`
            )
            .join('')}
        </tbody>
      </table>
    </section>`
    : '';
  return `<div class="detail">
    <p class="crumbs"><a href="#/">← All deals</a></p>
    <div class="detail-head">
      <span class="chip chip-cat">${escapeHtml(deal.category)}</span>
      <span class="chip chip-store">${escapeHtml(deal.store)}</span>
    </div>
    <h2 class="detail-title">${escapeHtml(deal.title)}</h2>
    <div class="detail-prices">
      <div class="detail-price"><span class="label">Sale price</span><span class="big">${money(deal.price)}</span></div>
      <div class="detail-price"><span class="label">Usual price</span><span class="was-big">${money(deal.was)}</span></div>
      <div class="detail-price"><span class="label">Discount</span><span class="big">−${pct}%</span></div>
      <div class="detail-price"><span class="label">You save</span><span class="big">${money(savings(deal))}</span></div>
    </div>
    <div class="verdict-box ${verdictClass(deal.verdict)}">
      <strong>${escapeHtml(deal.verdict)}</strong>
      <p>${escapeHtml(deal.why)}</p>
    </div>
    <dl class="facts">
      <div><dt>Store</dt><dd>${escapeHtml(deal.store)}</dd></div>
      <div><dt>Category</dt><dd>${escapeHtml(deal.category)}</dd></div>
      <div><dt>Checked</dt><dd>${CHECKED_DATE}</dd></div>
      <div><dt>Source</dt><dd>${escapeHtml(deal.source)}</dd></div>
    </dl>
    <p class="detail-cta"><a class="btn btn-primary btn-large" href="${deal.url}" target="_blank" rel="noopener">Buy at ${escapeHtml(deal.store)} ↗</a></p>
    <p class="checked">Prices can change — confirm at the store before you buy.</p>
    ${compare || '<p class="checked">No other store in our check had this deal at this price.</p>'}
  </div>`;
}

/** Methodology + sources page. */
export function howWeCheck() {
  return `<div class="how">
    <p class="crumbs"><a href="#/">← All deals</a></p>
    <h2>How we check</h2>
    <p>Every deal on this page was found and checked by hand on the live web on <strong>28 November 2026</strong>. We read the price on the store's own product page (or, for Amazon, in a deals roundup that names the store and the price) and wrote down the sale price, the usual price the same store shows, and the time we checked.</p>
    <h3>What the verdicts mean</h3>
    <ul class="verdict-list">
      <li><span class="verdict verdict-real">Real deal</span> — a deep cut (usually 50% or more) and the lowest price we have seen for it.</li>
      <li><span class="verdict verdict-strong">Strong price</span> — 30–49% off, a genuine saving on a real product.</li>
      <li><span class="verdict verdict-good">Good price</span> — 20–29% off, worth it if you wanted it anyway.</li>
      <li><span class="verdict verdict-mild">Mild discount</span> — under 20% off. A real cut, but a small one; we say so plainly.</li>
    </ul>
    <p>We never list a price we did not see ourselves, and the discount percentage is always computed from the two prices shown — it has to add up.</p>
    <h3>Sources</h3>
    <ul>
      <li>Best Buy — bestbuy.com product pages</li>
      <li>Walmart — walmart.com product pages</li>
      <li>Target — target.com product pages</li>
      <li>Amazon — CNN Underscored Black Friday roundups (Amazon prices)</li>
      <li>Sephora — sephora.com product page</li>
    </ul>
    <p class="checked">Prices were current on 28 Nov 2026. Stores can change prices or sell out — check the store link before you buy.</p>
  </div>`;
}
