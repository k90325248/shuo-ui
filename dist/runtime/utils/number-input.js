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
export const mapNumberInputPosition = (formatted, position, editable) => {
  return Math.min(formatted.slice(0, position).replaceAll(",", "").length, editable.length);
};
