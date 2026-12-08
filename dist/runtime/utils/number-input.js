import { getDecimalPlaces } from "./number.js";
const fractionLength = (text) => text.split(".")[1]?.length ?? 0;
export const isNumberDraft = (text, decimal, previous = "") => {
  const places = getDecimalPlaces(decimal);
  if (!/^[+-]?\d*(?:\.\d*)?$/.test(text)) return false;
  if (places !== void 0) {
    if (places === 0 && !previous.includes(".") && text.includes(".")) return false;
    if (fractionLength(text) > Math.max(places, fractionLength(previous))) return false;
  }
  return !/\d/.test(text) || Number.isFinite(Number(text));
};
const UNIT_EXPONENTS = { \u842C: 4, \u5104: 8, \u5146: 12 };
const digitExponents = (text, shift) => {
  const result = /* @__PURE__ */ new Map();
  let pending = [];
  let fraction = 0;
  const flush = (base) => {
    pending.forEach((index, order) => result.set(index, base + pending.length - 1 - order));
    pending = [];
  };
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (char >= "0" && char <= "9") {
      if (fraction) result.set(index, -fraction++);
      else pending.push(index);
    } else if (char === "." && !fraction) {
      flush(0);
      fraction = 1;
    } else if (char in UNIT_EXPONENTS && !fraction) {
      flush(UNIT_EXPONENTS[char] - shift);
    }
  }
  flush(0);
  return result;
};
const topExponent = (exponents) => Math.max(-Infinity, ...exponents.values());
export const mapNumberInputPosition = (formatted, position, editable) => {
  const editExponents = digitExponents(editable, 0);
  const yuan = digitExponents(formatted, 0);
  const kilo = digitExponents(formatted, 3);
  const top = topExponent(editExponents);
  const shown = [...topExponent(yuan) !== top && topExponent(kilo) === top ? kilo : yuan];
  const edits = [...editExponents];
  const sign = editable.startsWith("-") ? 1 : 0;
  const left = shown.findLast(([index]) => index < position);
  const right = shown.find(([index]) => index >= position);
  const gap = formatted.slice(left ? left[0] + 1 : 0, position);
  if (!left || /[.萬億兆]/.test(gap)) {
    if (!left && !formatted.slice(0, position).includes("-")) return 0;
    if (!right) return editable.length;
    const match2 = edits.find(([, exponent]) => exponent === right[1]);
    if (match2) return match2[0];
    return edits.every(([, exponent]) => exponent > right[1]) ? editable.length : sign;
  }
  const match = edits.find(([, exponent]) => exponent === left[1]);
  if (match) return match[0] + 1;
  return edits.every(([, exponent]) => exponent > left[1]) ? editable.length : sign;
};
