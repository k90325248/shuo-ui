import type { Plugin } from 'vue';
import 'virtual:shuo-ui/css';
import type { ShuoUiRuntimeOptions } from '../internal/setup.js';
/** 一般 Vue 專案的執行期設定，與 Nuxt 的 `shuoUi` 設定相同（不含建置期的 prefix、theme、css）。 */
export type ShuoUiPluginOptions = ShuoUiRuntimeOptions & {
    /**
     * 是否修正 toast 卡住的問題，預設 true：reka-ui 2.11.0 在滑鼠停在 toast 上時關掉最後一個 toast，
     * 下一個 toast 會沒有進度條、也不會自動關閉。上游修好後此選項與修正會移除。
     */
    toastPauseFix?: boolean;
};
/**
 * 一般 Vue 專案的 Shuo UI 外掛：`app.use(ui)` 之後 `app.use(shuoUi, { ... })`，需搭配 Vite 外掛 `@shuo/ui/vite`。
 * 全站預設值與 Nuxt 相同，只接受白名單內的項目。
 */
declare const shuoUi: Plugin<[ShuoUiPluginOptions?]>;
export default shuoUi;
