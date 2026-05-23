// ========================================
// ✅ SMARTCITY VALIDATORS
// ========================================

export function isValidNumber(value) {

  return typeof value === "number" && !isNaN(value);

}

export function isValidZone(zone) {

  return typeof zone === "string" && zone.length > 0;

}

export function validateBin(bin) {

  return bin && typeof bin.fill_level === "number";

}