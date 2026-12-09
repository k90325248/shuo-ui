export const getDecimalPlaces = (decimal) => {
  if (decimal === true) return void 0;
  if (decimal === false) return 0;
  return Number.isSafeInteger(decimal) && decimal >= 0 ? Math.min(decimal, 100) : 0;
};
export const toNumberText = (value) => {
  if (value == null || !Number.isFinite(value)) return "";
  const text = String(value);
  if (!/[eE]/.test(text)) return text;
  const [coefficient = "", exponent = "0"] = text.split(/[eE]/);
  const sign = coefficient.startsWith("-") ? "-" : "";
  const unsigned = coefficient.replace(/^-/, "");
  const point = (unsigned.indexOf(".") === -1 ? unsigned.length : unsigned.indexOf(".")) + Number(exponent);
  const digits = unsigned.replace(".", "");
  if (point <= 0) return `${sign}0.${"0".repeat(-point)}${digits}`;
  if (point >= digits.length) return `${sign}${digits}${"0".repeat(point - digits.length)}`;
  return `${sign}${digits.slice(0, point)}.${digits.slice(point)}`;
};
export const resolveInputDisplayDecimal = (value, decimal, trailingZeros = true) => {
  const places = getDecimalPlaces(decimal);
  if (places === void 0 || !trailingZeros) return true;
  const fraction = toNumberText(value).split(".")[1] ?? "";
  return fraction.length > places ? true : places;
};
const groupThousands = (digits) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const formatNumberDisplay = (value, decimal = true, thousandSeparator = true) => {
  if (value == null || !Number.isFinite(value)) return "";
  const places = getDecimalPlaces(decimal);
  let text = places === void 0 ? toNumberText(value) : value.toFixed(places);
  if (/[eE]/.test(text)) {
    text = toNumberText(value);
    if (places) text += `.${"0".repeat(places)}`;
  }
  const [integer = "", fraction] = text.split(".");
  const grouped = thousandSeparator ? groupThousands(integer) : integer;
  return fraction === void 0 ? grouped : `${grouped}.${fraction}`;
};
const YUAN_UNITS = [
  ["\u5146", 12],
  ["\u5104", 8],
  ["\u842C", 4]
];
const formatYuanUnits = (value, decimal, thousandSeparator, shift) => {
  const text = formatNumberDisplay(value, decimal, false);
  if (!text) return "";
  const group = thousandSeparator ? groupThousands : (digits) => digits;
  const sign = text.startsWith("-") ? "-" : "";
  const [integer = "", fraction] = text.replace(/^-/, "").split(".");
  const parts = [];
  let rest = integer;
  for (const [label, digits] of YUAN_UNITS) {
    const size = digits - shift;
    if (rest.length <= size) continue;
    const head = rest.slice(0, -size).replace(/^0+/, "");
    rest = rest.slice(-size);
    if (head) parts.push(`${group(head)} ${label}`);
  }
  const tail = group(rest.replace(/^0+/, ""));
  if (fraction !== void 0 && (tail || /[1-9]/.test(fraction) || !parts.length)) {
    parts.push(`${tail || "0"}.${fraction}`);
  } else if (tail || !parts.length) {
    parts.push(tail || "0");
  }
  return sign + parts.join(" ");
};
export const formatYuanDisplay = (value, decimal = true, thousandSeparator = false) => formatYuanUnits(value, decimal, thousandSeparator, 0);
export const formatKiloYuanDisplay = (value, decimal = true, thousandSeparator = false) => formatYuanUnits(value, decimal, thousandSeparator, 3);
export const NUMBER_DISPLAY_FORMATS = [
  "comma",
  "plain",
  "yuan",
  "yuanComma",
  "kiloYuan",
  "kiloYuanComma"
];
export const formatNumberAs = (value, format, decimal) => {
  if (value == null || !Number.isFinite(value)) return "";
  if (typeof format === "function") return format(value, decimal);
  switch (format) {
    case "yuan":
    case "yuanComma":
      return formatYuanDisplay(value, decimal, format === "yuanComma");
    case "kiloYuan":
    case "kiloYuanComma":
      return formatKiloYuanDisplay(value, decimal, format === "kiloYuanComma");
    default:
      return formatNumberDisplay(value, decimal, format !== "plain");
  }
};
