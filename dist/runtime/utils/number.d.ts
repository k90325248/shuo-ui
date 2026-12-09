/** 小數設定：false 僅整數、true 不限制位數、數字指定小數位數。 */
export type DecimalOption = boolean | number;
/** 取得有效小數位數；undefined 表示不限，固定精度最多支援 100 位。 */
export declare const getDecimalPlaces: (decimal: DecimalOption) => number | undefined;
/** 將科學記號展開成可編輯的小數文字。 */
export declare const toNumberText: (value: number | null | undefined) => string;
/**
 * 輸入框顯示用的小數設定：小數不足時沿用 decimal 補零；實際小數位數超過 decimal 時改為保留原小數，
 * 顯示真實數值而不捨入，讓超出精度的綁定值仍看得出來。trailingZeros 為 false 時不補零，一律照實顯示。
 */
export declare const resolveInputDisplayDecimal: (value: number | null | undefined, decimal: DecimalOption, trailingZeros?: boolean) => DecimalOption;
/** 共用數字顯示格式：預設保留原小數與千分位，指定精度時補零；空值顯示空字串。 */
export declare const formatNumberDisplay: (value: number | null | undefined, decimal?: DecimalOption, thousandSeparator?: boolean) => string;
/**
 * 元金額：以兆、億、萬分段，例如 123456789 顯示「1 億 2345 萬 6789」、90000000 顯示「9000 萬」。
 * decimal 與 formatNumberDisplay 相同，小數接在最後一段；thousandSeparator 預設 false，true 時每段內加千分位（1 億 2,345 萬 6,789）。
 * 不加「元」；空值顯示空字串。
 */
export declare const formatYuanDisplay: (value: number | null | undefined, decimal?: DecimalOption, thousandSeparator?: boolean) => string;
/**
 * 千元金額：數值以千元計，以兆、億、萬分段，例如 123456 顯示「1 億 2345 萬 6」（6 千元）。
 * decimal、thousandSeparator 與 formatYuanDisplay 相同；不加「千元」，空值顯示空字串。
 */
export declare const formatKiloYuanDisplay: (value: number | null | undefined, decimal?: DecimalOption, thousandSeparator?: boolean) => string;
/**
 * 數字輸入框的內建顯示格式：
 * comma 千分位、plain 不格式化、yuan 元金額、kiloYuan 千元金額；Comma 結尾的金額格式在每段內加千分位。
 */
export type NumberDisplayFormat = 'comma' | 'plain' | 'yuan' | 'yuanComma' | 'kiloYuan' | 'kiloYuanComma';
/** 自訂顯示格式：收到綁定值與實際顯示用的小數設定，回傳顯示文字。 */
export type NumberDisplayFormatter = (value: number, decimal: DecimalOption) => string;
/** 內建顯示格式清單，供全站預設值檢查。 */
export declare const NUMBER_DISPLAY_FORMATS: readonly NumberDisplayFormat[];
/** 依內建格式或自訂函式產生顯示文字；空值與非有限數字顯示空字串。 */
export declare const formatNumberAs: (value: number | null | undefined, format: NumberDisplayFormat | NumberDisplayFormatter, decimal: DecimalOption) => string;
