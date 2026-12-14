/** 內建遮蔽類型：身分證、手機、Email、姓名、帳號／卡號。 */
export type TextMaskPreset = 'idNumber' | 'mobile' | 'email' | 'name' | 'account';
/** 保留規則：保留前後指定碼數，其餘遮蔽；都不設定（`{}`）時全部遮蔽（以遮蔽層呈現，不改為 password）。 */
export interface TextMaskKeepRule {
    /** 開頭保留的碼數，預設 0。 */
    keepStart?: number;
    /** 結尾保留的碼數，預設 0。 */
    keepEnd?: number;
    maskStart?: never;
    maskEnd?: never;
}
/** 遮蔽規則：遮蔽前後指定碼數，其餘可見；不能和 keepStart、keepEnd 混用。 */
export interface TextMaskEdgeRule {
    /** 開頭遮蔽的碼數，預設 0。 */
    maskStart?: number;
    /** 結尾遮蔽的碼數，預設 0。 */
    maskEnd?: number;
    keepStart?: never;
    keepEnd?: never;
}
/**
 * 規則物件：`{ keepStart, keepEnd }` 保留前後碼數、其餘遮蔽；`{ maskStart, maskEnd }` 遮蔽前後碼數、其餘可見。
 * 兩種寫法不能混用；混用時以 maskStart、maskEnd 為準。
 */
export type TextMaskRule = TextMaskKeepRule | TextMaskEdgeRule;
/** 自訂遮蔽：逐字元判斷，回傳 true 代表遮蔽該字元；只決定位置，不改變文字長度。 */
export type TextMaskPredicate = (char: string, index: number, chars: readonly string[]) => boolean;
/**
 * 文字遮蔽參數：
 * true 全碼遮蔽（原生 password）；正整數遮蔽末尾指定碼數；
 * 內建類型字串、規則物件或函式則逐字元決定遮蔽位置。
 */
export type TextMask = boolean | number | TextMaskPreset | TextMaskRule | TextMaskPredicate;
/**
 * 覆寫內建類型：`mask` 取代遮蔽規則（正整數遮蔽末尾指定碼數，或規則物件），`char` 取代遮蔽字元；
 * 只寫其中一項時，另一項沿用內建。
 */
export interface TextMaskPresetOverride {
    /** 遮蔽規則：正整數遮蔽末尾指定碼數；規則物件保留前後碼數。 */
    mask?: number | TextMaskRule;
    /** 遮蔽字元，只接受單一字元。 */
    char?: string;
}
/** 各內建類型的覆寫，鍵為類型名稱；未列出的類型沿用內建規則。 */
export type TextMaskPresetOverrides = Partial<Record<TextMaskPreset, TextMaskPresetOverride>>;
/** 遮蔽後的一段文字：連續遮蔽或連續可見的字元合為一段。 */
export interface TextMaskSegment {
    /** 原始文字 */
    text: string;
    /** 是否遮蔽 */
    masked: boolean;
    /** 字元數（以 Unicode code point 計數） */
    count: number;
}
/** 內建遮蔽字元。 */
export declare const DEFAULT_MASK_CHAR = "\u2022";
/** 所有內建遮蔽類型。 */
export declare const TEXT_MASK_PRESETS: readonly TextMaskPreset[];
/** 內建類型專用的預設遮蔽字元；未列出的類型沿用 `maskChar`。 */
export declare const TEXT_MASK_PRESET_CHARS: Partial<Record<TextMaskPreset, string>>;
/** 是否為內建遮蔽類型。 */
export declare const isTextMaskPreset: (value: unknown) => value is TextMaskPreset;
/** 是否啟用遮蔽；false、0、負數、非有限數值、未知字串不啟用。 */
export declare const isMaskEnabled: (mask: TextMask | undefined) => boolean;
/**
 * 逐字元計算遮蔽位置，以 Unicode code point 拆字，避免拆開代理字元。
 * 自訂函式拋出錯誤時整段遮蔽，避免明碼外露。
 */
export declare const resolveMaskFlags: (value: string, mask: TextMask | undefined, overrides?: TextMaskPresetOverrides) => boolean[];
/** 將文字依遮蔽位置拆成連續的段落，供遮蔽層逐段繪製。 */
export declare const splitMaskedText: (value: string, mask: TextMask | undefined, overrides?: TextMaskPresetOverrides) => TextMaskSegment[];
/** 是否為單一可見字元（一個 grapheme），供 `maskChar` 驗證。 */
export declare const isSingleGrapheme: (value: unknown) => value is string;
/** 取得內建類型實際使用的遮蔽字元：覆寫的 `char` 優先，其次內建類型專用字元；都沒有時回傳 undefined。 */
export declare const resolvePresetChar: (preset: TextMaskPreset, overrides: TextMaskPresetOverrides | undefined, includeBuiltIn: boolean) => string | undefined;
/**
 * 檢查內建類型覆寫，回傳只含有效項目的新物件；無效的項目逐一警告並略過。
 * 未知類型、不是物件的設定、無效的 `mask`（0、負數、多餘欄位、函式）與不是單一字元的 `char` 皆略過。
 */
export declare const sanitizeMaskPresets: (value: unknown, warn: (message: string) => void, source?: string) => TextMaskPresetOverrides | undefined;
