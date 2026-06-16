// Helpers — Demo
// Small reusable helper functions for the auction flow.

// Minimum next bid must beat the current highest by a step (default 500 SAR)
function minNextBid(currentHighest = 0, step = 500) {
  return currentHighest + step;
}

// Format an amount as Saudi Riyal text, e.g. 45000 → "SAR 45,000"
function formatMoney(amount = 0) {
  return `SAR ${Number(amount).toLocaleString("en-US")}`;
}

module.exports = { minNextBid, formatMoney };
