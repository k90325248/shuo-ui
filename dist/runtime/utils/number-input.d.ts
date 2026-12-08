import type { DecimalOption } from './number.js';
/**
 * 檢查編輯中的數字，允許暫時只有正負號或小數點。
 * previous 為修改前的文字：外部傳入的值小數已超過 decimal 時，可刪除或修改，但位數不能比修改前多。
 */
export declare const isNumberDraft: (text: string, decimal: DecimalOption, previous?: string) => boolean;
/** 將格式化文字的游標位置換算為編輯位置；移除的尾端補零收斂至字尾。 */
export declare const mapNumberInputPosition: (formatted: string, position: number, editable: string) => number;
