// ========================================
// 🧰 SMARTCITY HELPERS
// ========================================

export function average(arr) {

  if (!arr.length) return 0;

  return arr.reduce((a, b) => a + b, 0) / arr.length;

}

export function formatDate(date) {

  return new Date(date).toLocaleString();

}

export function clamp(value, min, max) {

  return Math.max(min, Math.min(max, value));

}