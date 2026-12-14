import { COMPONENT_DEFAULT_KEYS } from "../types/component-defaults.js";
import { DEFAULT_DATE_SEPARATOR } from "./date.js";
import { NUMBER_DISPLAY_FORMATS } from "./number.js";
import { DEFAULT_MASK_CHAR, isSingleGrapheme, sanitizeMaskPresets } from "./text-mask.js";
export const BUILT_IN_DEFAULTS = {
  inputText: {
    size: "lg",
    maskChar: DEFAULT_MASK_CHAR,
    maskPresets: void 0,
    hideMaskToggle: false,
    revealIcon: "i-lucide-eye",
    concealIcon: "i-lucide-eye-off",
    ui: void 0
  },
  inputNumber: {
    size: "lg",
    unit: void 0,
    format: "comma",
    trailingZeros: true,
    buttons: false,
    orientation: "horizontal"
  },
  textarea: { size: "lg", autoresize: void 0, rows: void 0, maxrows: void 0, fixed: void 0 },
  file: {
    size: "lg",
    clear: true,
    clearIcon: "i-lucide-x",
    downloadIcon: "i-lucide-download",
    selectIcon: "i-lucide-paperclip"
  },
  months: { size: "lg" },
  phone: { size: "lg" },
  selectMenu: {
    size: "lg",
    format: "{label}",
    emptyValue: "",
    labelKey: "label",
    valueKey: "value",
    clear: true,
    clearIcon: "i-lucide-x"
  },
  checkbox: { size: "lg", trueValue: 1, falseValue: 0 },
  switch: { size: "lg", color: void 0, loadingIcon: void 0 },
  radioGroup: {
    size: "lg",
    orientation: "auto",
    breakpoint: "md",
    ui: void 0,
    labelKey: "label",
    valueKey: "value"
  },
  checkboxGroup: {
    size: "lg",
    orientation: "auto",
    breakpoint: "md",
    ui: void 0,
    labelKey: "label",
    valueKey: "value"
  },
  datepicker: {
    size: "lg",
    clear: true,
    calendarIcon: "i-lucide-calendar",
    timeIcon: "i-lucide-clock",
    clearIcon: "i-lucide-x",
    roc: true,
    separator: DEFAULT_DATE_SEPARATOR,
    displaySeparator: DEFAULT_DATE_SEPARATOR,
    yearRange: [1900, 2100],
    weekStart: 0,
    showWeekday: false
  },
  queryCard: {
    icon: "i-lucide-search",
    expandIcon: "i-lucide-chevron-down",
    collapseIcon: "i-lucide-chevron-up",
    validateOn: void 0,
    ui: void 0
  },
  table: { selectAll: true, checkboxProps: void 0, skeletonRows: 3, skeletonClass: "h-6" },
  listCard: {
    icon: "i-lucide-list",
    pageSize: 10,
    showPagination: true,
    showSummary: true,
    transition: true,
    ui: void 0
  },
  infoTooltip: { icon: "i-lucide-circle-alert" },
  tooltip: { touch: true }
};
const isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
let current = {};
export const setShuoComponentDefaults = (defaults = {}, warn = console.warn) => {
  const result = {};
  for (const [name, values] of Object.entries(defaults ?? {})) {
    if (!Object.hasOwn(COMPONENT_DEFAULT_KEYS, name)) {
      warn(`[ShuoUI] components.${name} \u4E0D\u662F\u53EF\u8A2D\u5B9A\u5168\u7AD9\u9810\u8A2D\u503C\u7684\u5143\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u3002`);
      continue;
    }
    if (!isPlainObject(values)) continue;
    const keys = COMPONENT_DEFAULT_KEYS[name];
    const picked = {};
    for (const [key, value] of Object.entries(values)) {
      if (!keys.includes(key)) {
        warn(`[ShuoUI] components.${name}.${key} \u4E0D\u53EF\u8A2D\u5B9A\u5168\u7AD9\u9810\u8A2D\u503C\uFF0C\u5DF2\u5FFD\u7565\u3002`);
        continue;
      }
      if (value === void 0) continue;
      if (name === "inputNumber" && key === "unit" && typeof value !== "boolean") {
        warn(
          `[ShuoUI] components.inputNumber.unit \u53EA\u63A5\u53D7 boolean\uFF0C\u55AE\u4F4D\u6587\u5B57\u8ACB\u8A2D\u5B9A messages.inputNumber.unit\uFF0C\u5DF2\u5FFD\u7565\uFF1A${String(value)}`
        );
        continue;
      }
      if (name === "inputNumber" && key === "format" && !NUMBER_DISPLAY_FORMATS.includes(value)) {
        warn(
          `[ShuoUI] components.inputNumber.format \u53EA\u63A5\u53D7 ${NUMBER_DISPLAY_FORMATS.join("\u3001")}\uFF0C\u81EA\u8A02\u51FD\u5F0F\u8ACB\u50B3\u5728\u5143\u4EF6\u7684 format\uFF0C\u5DF2\u5FFD\u7565\uFF1A${String(value)}`
        );
        continue;
      }
      if (name === "inputText" && key === "maskChar" && !isSingleGrapheme(value)) {
        warn(`[ShuoUI] components.inputText.maskChar \u53EA\u63A5\u53D7\u55AE\u4E00\u5B57\u5143\uFF0C\u5DF2\u5FFD\u7565\uFF1A${String(value)}`);
        continue;
      }
      if (name === "inputText" && key === "maskPresets") {
        const presets = sanitizeMaskPresets(value, warn, "components.inputText.maskPresets");
        if (presets && Object.keys(presets).length) picked[key] = presets;
        continue;
      }
      picked[key] = value;
    }
    if (Object.keys(picked).length) result[name] = picked;
  }
  current = result;
};
export const getShuoComponentDefaults = () => current;
export const resolveShuoDefault = (name, key) => {
  const configured = current[name]?.[key];
  const builtIn = BUILT_IN_DEFAULTS[name][key];
  return configured ?? builtIn;
};
const mergeUiBySlot = (raw, configured) => {
  if (!isPlainObject(configured)) return raw;
  if (!isPlainObject(raw)) return raw ?? configured;
  const result = { ...configured };
  for (const [slot, value] of Object.entries(raw)) {
    if (value !== void 0) result[slot] = value;
  }
  return result;
};
export const resolveComponentProps = (name, props, isExplicit) => {
  const keys = COMPONENT_DEFAULT_KEYS[name];
  return new Proxy(props, {
    get(target, key, receiver) {
      if (key === "__v_isReactive") return true;
      if (key === "__v_raw") return target;
      if (typeof key === "string" && key.startsWith("__v_")) return void 0;
      const raw = Reflect.get(target, key, receiver);
      if (typeof key !== "string" || !keys.includes(key)) return raw;
      const configured = current[name]?.[key];
      if (key === "ui" || key === "maskPresets") return mergeUiBySlot(raw, configured);
      if (configured === void 0 || isExplicit(key)) return raw;
      return configured;
    },
    has: (target, key) => Reflect.has(target, key),
    ownKeys: (target) => Reflect.ownKeys(target),
    getOwnPropertyDescriptor: (target, key) => Reflect.getOwnPropertyDescriptor(target, key)
  });
};
