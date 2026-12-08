import { NuxtUIOptions } from '@nuxt/ui/vite';
import { Plugin } from 'vite';

/** 一般 Vue 專案（Vite）的建置期設定；執行期設定（語系、文案、全站預設值）寫在 `app.use(shuoUi, ...)`。 */
interface ShuoUiViteOptions {
    /** 元件名稱前綴，預設 `Shuo`（例如 `<ShuoInputText>`）。 */
    prefix?: string;
    /** 是否套用內建的 Nuxt UI 主題，設為 false 則完全交由專案決定；`ui.ui` 的設定優先。 */
    theme?: boolean;
    /** 是否載入預設的 CSS 變數（`--ui-form-*`），設為 false 則由專案自行定義。 */
    css?: boolean;
    /** 傳給 Nuxt UI Vite 外掛（`@nuxt/ui/vite`）的設定；不要另外加入 `ui()`，兩者會重複註冊自動匯入。 */
    ui?: NuxtUIOptions;
}
/**
 * 在一般 Vue 專案使用 Shuo UI 的 Vite 外掛，取代 Nuxt UI 的 `ui()`：內部呼叫 Nuxt UI 的 Vite 外掛，
 * 並加入 Shuo 元件與公開工具函式的自動匯入、內建主題、圖示 client bundle 與相依套件的預先打包。
 */
declare function shuoUi(options?: ShuoUiViteOptions): Plugin[];

export { shuoUi as default };
export type { ShuoUiViteOptions };
