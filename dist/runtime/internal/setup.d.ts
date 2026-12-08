import type { Ref } from 'vue';
import type { ShuoLocaleOptions } from '../utils/messages.js';
import type { ShuoComponentDefaults } from '../types/component-defaults.js';
/** 執行期設定：語系、文案與元件全站預設值。 */
export type ShuoUiRuntimeOptions = ShuoLocaleOptions & {
    /** 元件全站預設值 */
    components?: ShuoComponentDefaults;
};
/** 套用執行期設定；Nuxt 外掛與 Vue 外掛共用。 */
export declare const applyShuoUiOptions: (options: ShuoUiRuntimeOptions | undefined) => void;
/**
 * 繞過 reka-ui 2.11.0 Toast 的 bug：關掉最後一個 toast 時暫停旗標沒有重設，下一個 toast 不計時、沒有進度條。
 * 原因與作法見 toast-pause-fix.ts；上游修好後可移除此函式與 toastPauseFix 設定。`toasts` 為 `useToast().toasts`。
 */
export declare const watchToastPauseFix: (toasts: Ref<readonly unknown[]>) => void;
