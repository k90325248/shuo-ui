export const DEFAULT_MASK_CHAR = "\u2022";
export const TEXT_MASK_PRESETS = ["idNumber", "mobile", "email", "name", "account"];
export const TEXT_MASK_PRESET_CHARS = { name: "\u25CB" };
export const isTextMaskPreset = (value) => typeof value === "string" && TEXT_MASK_PRESETS.includes(value);
const toCount = (value) => typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
const isRule = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const isEdgeRule = (rule) => "maskStart" in rule || "maskEnd" in rule;
const maskEnds = (length, maskStart, maskEnd) => Array.from({ length }, (_, index) => index < maskStart || index >= length - maskEnd);
const ruleFlags = (length, rule) => isEdgeRule(rule) ? maskEnds(length, toCount(rule.maskStart), toCount(rule.maskEnd)) : keepEnds(length, toCount(rule.keepStart), toCount(rule.keepEnd));
const keepEnds = (length, keepStart, keepEnd) => Array.from({ length }, (_, index) => index >= keepStart && index < length - keepEnd);
const PRESET_RULES = {
  // A123456789 → A1234•••••：遮蔽末五碼
  idNumber: (chars) => keepEnds(chars.length, Math.max(0, chars.length - 5), 0),
  // 0912345678 → 0912***678
  mobile: (chars) => keepEnds(chars.length, 4, 3),
  // abcdef@mail.com → ab****@mail.com；帳號只有 1～2 碼時保留第一碼
  email: (chars) => {
    const at = chars.indexOf("@");
    const local = at === -1 ? chars.length : at;
    const keep = local > 2 ? 2 : 1;
    return chars.map((_, index) => index >= keep && index < local);
  },
  // 三字以上遮最後兩字（王小明 → 王○○、歐陽小明 → 歐陽○○）；兩字以下遮最後一字（王明 → 王○、王 → ○）
  name: (chars) => keepEnds(chars.length, Math.max(0, chars.length - (chars.length >= 3 ? 2 : 1)), 0),
  // 保留末四碼
  account: (chars) => keepEnds(chars.length, 0, 4)
};
export const isMaskEnabled = (mask) => {
  if (mask === true) return true;
  if (typeof mask === "number") return toCount(mask) > 0;
  return isTextMaskPreset(mask) || typeof mask === "function" || isRule(mask);
};
export const resolveMaskFlags = (value, mask, overrides) => {
  const chars = Array.from(value);
  if (mask === true) return chars.map(() => true);
  if (typeof mask === "number") return keepEnds(chars.length, Math.max(0, chars.length - toCount(mask)), 0);
  if (isTextMaskPreset(mask)) {
    const override = overrides?.[mask]?.mask;
    if (isPresetRule(override)) return resolveMaskFlags(value, override);
    return PRESET_RULES[mask](chars);
  }
  if (typeof mask === "function") {
    try {
      return chars.map((char, index) => Boolean(mask(char, index, chars)));
    } catch (error) {
      console.warn("[ShuoInputText] mask \u51FD\u5F0F\u57F7\u884C\u5931\u6557\uFF0C\u5DF2\u5168\u90E8\u906E\u853D\uFF1A", error);
      return chars.map(() => true);
    }
  }
  if (isRule(mask)) return ruleFlags(chars.length, mask);
  return chars.map(() => false);
};
export const splitMaskedText = (value, mask, overrides) => {
  const chars = Array.from(value);
  const flags = resolveMaskFlags(value, mask, overrides);
  const segments = [];
  chars.forEach((char, index) => {
    const masked = flags[index] ?? false;
    const last = segments.at(-1);
    if (last && last.masked === masked) {
      last.text += char;
      last.count += 1;
    } else {
      segments.push({ text: char, masked, count: 1 });
    }
  });
  return segments;
};
export const isSingleGrapheme = (value) => {
  if (typeof value !== "string" || !value.trim()) return false;
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(new Intl.Segmenter().segment(value)).length === 1;
  }
  return Array.from(value).length === 1;
};
const KEEP_KEYS = ["keepStart", "keepEnd"];
const EDGE_KEYS = ["maskStart", "maskEnd"];
const isPresetRule = (value) => {
  if (typeof value === "number") return Number.isFinite(value) && value >= 1;
  if (!isRule(value)) return false;
  const keys = Object.keys(value);
  if (!keys.every((key) => KEEP_KEYS.includes(key)) && !keys.every((key) => EDGE_KEYS.includes(key))) return false;
  return Object.values(value).every(
    (count) => count === void 0 || typeof count === "number" && Number.isFinite(count) && count >= 0
  );
};
export const resolvePresetChar = (preset, overrides, includeBuiltIn) => {
  const char = overrides?.[preset]?.char;
  if (isSingleGrapheme(char)) return char;
  return includeBuiltIn ? TEXT_MASK_PRESET_CHARS[preset] : void 0;
};
export const sanitizeMaskPresets = (value, warn, source = "maskPresets") => {
  if (!isRule(value)) {
    warn(`[ShuoUI] ${source} \u5FC5\u9808\u662F\u7269\u4EF6\uFF0C\u5DF2\u5FFD\u7565\uFF1A${String(value)}`);
    return void 0;
  }
  const result = {};
  for (const [name, override] of Object.entries(value)) {
    if (!isTextMaskPreset(name)) {
      warn(`[ShuoUI] ${source}.${name} \u4E0D\u662F\u5167\u5EFA\u906E\u853D\u985E\u578B\uFF08${TEXT_MASK_PRESETS.join("\u3001")}\uFF09\uFF0C\u5DF2\u5FFD\u7565\u3002`);
      continue;
    }
    if (!isRule(override)) {
      warn(`[ShuoUI] ${source}.${name} \u5FC5\u9808\u662F { mask, char } \u7269\u4EF6\uFF0C\u5DF2\u5FFD\u7565\u3002`);
      continue;
    }
    const picked = {};
    for (const [key, item] of Object.entries(override)) {
      if (key === "mask" && isPresetRule(item)) picked.mask = item;
      else if (key === "char" && isSingleGrapheme(item)) picked.char = item;
      else if (key === "mask")
        warn(
          `[ShuoUI] ${source}.${name}.mask \u53EA\u63A5\u53D7\u6B63\u6574\u6578\u3001{ keepStart, keepEnd } \u6216 { maskStart, maskEnd }\uFF0C\u5DF2\u5FFD\u7565\uFF1A${JSON.stringify(item)}`
        );
      else if (key === "char") warn(`[ShuoUI] ${source}.${name}.char \u53EA\u63A5\u53D7\u55AE\u4E00\u5B57\u5143\uFF0C\u5DF2\u5FFD\u7565\uFF1A${String(item)}`);
      else warn(`[ShuoUI] ${source}.${name}.${key} \u4E0D\u662F\u53EF\u8986\u5BEB\u7684\u9805\u76EE\uFF08mask\u3001char\uFF09\uFF0C\u5DF2\u5FFD\u7565\u3002`);
    }
    if (Object.keys(picked).length) result[name] = picked;
  }
  return result;
};
