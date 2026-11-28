// DealScope filters: pure functions over the deal list. No DOM here, so the
// same rules can be tested on their own and the UI just renders the result.

import { DEALS } from './data.js';

/** Discount percentage, computed from the two prices — never typed in. */
export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

/** Dollars saved, rounded to the cent. */
export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

/** Verdict strength, strongest first — used only for sorting by verdict. */
const VERDICT_RANK = {
  'Real deal': 0,
  'Strong price': 1,
  'Good price': 2,
  'Mild discount': 3,
};

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 9;
}

/**
 * Filter the deal list.
 * filters: { query, category, store, minDiscount, realOnly }
 * query matches title, brand or store; minDiscount is a percentage floor;
 * realOnly keeps only deals rated a "Real deal".
 */
export function filterDeals(filters) {
  const query = (filters.query || '').trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (query) {
      const hay = `${deal.title} ${deal.brand} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (filters.category && filters.category !== 'All' && deal.category !== filters.category) {
      return false;
    }
    if (filters.store && filters.store !== 'All' && deal.store !== filters.store) {
      return false;
    }
    if (filters.minDiscount && discountPct(deal) < filters.minDiscount) return false;
    if (filters.realOnly && deal.verdict !== 'Real deal') return false;
    return true;
  });
}

/**
 * Sort a filtered list.
 * sortKey: 'discount' (biggest % first), 'price' (lowest first),
 * 'saving' (biggest $ saved first), 'verdict' (strongest verdict first).
 */
export function sortDeals(list, sortKey) {
  const copy = [...list];
  if (sortKey === 'price') {
    copy.sort((a, b) => a.price - b.price || discountPct(b) - discountPct(a));
  } else if (sortKey === 'saving') {
    copy.sort((a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a));
  } else if (sortKey === 'verdict') {
    copy.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a));
  } else {
    copy.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  }
  return copy;
}

/** Other stores carrying the same product (same group), for the detail view. */
export function sameProductElsewhere(deal) {
  if (!deal.group) return [];
  return DEALS.filter((d) => d.group === deal.group && d.id !== deal.id);
}

/** One-line summary used in the count line. */
export function countSummary(shown, total) {
  return shown === total
    ? `Showing all ${total} deals`
    : `Showing ${shown} of ${total} deals`;
}
