import type { DecimalOption } from './number.js';
/**
 * 檢查編輯中的數字，允許暫時只有正負號或小數點。
 * previous 為修改前的文字：外部傳入的值小數已超過 decimal 時，可刪除或修改，但位數不能比修改前多。
 */
export declare const isNumberDraft: (text: string, decimal: DecimalOption, previous?: string) => boolean;
/**
 * 將格式化文字的游標位置換算為編輯位置：依游標旁數字代表的位數，放到編輯文字同一位數的旁邊。
 * 游標與左邊數字間隔著萬、億、兆或小數點時以右邊數字為準，否則以左邊數字為準。
 * 適用千分位、元與千元金額及自訂格式；千元由最高位數與編輯文字相符自動判斷，移除的尾端補零收斂至字尾。
 */
export declare const mapNumberInputPosition: (formatted: string, position: number, editable: string) => number;
