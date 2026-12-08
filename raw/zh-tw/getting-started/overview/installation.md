---
title: "安裝"
description: "在 Nuxt 專案或一般 Vue（Vite）專案中安裝並啟用 Shuo UI。"
canonical_url: "https://k90325248.github.io/shuo-ui/zh-tw/getting-started/overview/installation"
---
# 安裝

> 在 Nuxt 專案或一般 Vue（Vite）專案中安裝並啟用 Shuo UI。

## 需求

Shuo UI 可用在 Nuxt 專案，也可用在以 Vite 建置的一般 Vue 專案。

<table>
<thead>
  <tr>
    <th>
      套件
    </th>
    
    <th>
      版本
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        @nuxt/ui
      </code>
    </td>
    
    <td>
      <code>
        ^4.12.2
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      Nuxt
    </td>
    
    <td>
      <code>
        ^4.6.2
      </code>
      
      （Nuxt 專案）
    </td>
  </tr>
  
  <tr>
    <td>
      Vue、Vite
    </td>
    
    <td>
      <code>
        ^3.5.0
      </code>
      
      、<code>
        >=7.0.0
      </code>
      
      （一般 Vue 專案）
    </td>
  </tr>
</tbody>
</table>

`date-fns`、`valibot`、`@vuepic/vue-datepicker` 等執行期依賴會隨套件一併安裝。

## 安裝套件

指定 tag 以固定版本，升級時改成新的 tag 即可。各版本的改動見 [GitHub Releases](https://github.com/k90325248/shuo-ui/releases)，元件頁最下方也有該元件的更新紀錄。

<code-group>

```bash [pnpm]
pnpm add github:k90325248/shuo-ui#v4.0.1
```

```bash [npm]
npm install github:k90325248/shuo-ui#v4.0.1
```

```bash [yarn]
yarn add github:k90325248/shuo-ui#v4.0.1
```

</code-group>

`@nuxt/ui` 也要安裝在專案中（`pnpm add @nuxt/ui`）。

<tip>

建議一併安裝 lucide 圖示集（`pnpm add @iconify-json/lucide`）：元件內建的圖示（日曆、眼睛、下載等）會打包進網站，不必在執行時從網路載入。沒有安裝時元件仍可使用，圖示改在執行時從 Iconify 載入。

</tip>

## 設定

<tabs sync="project-type">
<tabs-item label="Nuxt">
<steps level="3">

### 啟用模組

`@nuxt/ui` 須一併放在 `modules` 中。

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@shuo/ui']
});
```

### 載入樣式

在 CSS 載入 Tailwind、Nuxt UI 與元件庫的來源掃描。

```css [app/assets/css/main.css]
@import 'tailwindcss';
@import '@nuxt/ui';
@import '@shuo/ui/css';
```

再到 `nuxt.config.ts` 以 `css` 註冊這個檔案：

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@shuo/ui'],
  css: ['~/assets/css/main.css']
});
```

</steps>
</tabs-item>

<tabs-item label="Vue">
<steps level="3">

### 加入 Vite 外掛

`shuoUi()` 已包含 Nuxt UI 的 Vite 外掛（`@nuxt/ui/vite`），並設定元件與工具函式的自動匯入、內建主題與圖示打包。

```ts [vite.config.ts]
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import shuoUi from '@shuo/ui/vite';

export default defineConfig({
  plugins: [vue(), shuoUi()]
});
```

<warning>

不要再另外加入 Nuxt UI 的 `ui()`，兩者會重複註冊自動匯入而無法建置。Nuxt UI 的設定改寫在 `shuoUi({ ui: { ... } })`，見[模組選項](https://k90325248.github.io/shuo-ui/getting-started/theme/module-options#%E4%B8%80%E8%88%AC-vue-%E5%B0%88%E6%A1%88)。

</warning>

### 安裝 Vue 外掛

在 `main.ts` 依序安裝 Nuxt UI 與 Shuo UI 的 Vue 外掛。語系、文案與全站預設值寫在 `app.use(shuoUi, { ... })`。

```ts [src/main.ts]
import './assets/main.css';
import { createApp } from 'vue';
import ui from '@nuxt/ui/vue-plugin';
import shuoUi from '@shuo/ui/vue-plugin';
import App from './App.vue';

createApp(App).use(ui).use(shuoUi).mount('#app');
```

最外層包上 `UApp`，toast、提示與語系都需要它：

```vue [src/App.vue]
<template>
  <UApp>
    <RouterView />
  </UApp>
</template>
```

有安裝 vue-router 時照常 `app.use(router)`，Nuxt UI 的連結會使用 vue-router；沒有安裝時自動改用一般連結。

### 載入樣式

在 `main.ts` 匯入的 CSS 載入 Tailwind、Nuxt UI 與元件庫的來源掃描。

```css [src/assets/main.css]
@import 'tailwindcss';
@import '@nuxt/ui';
@import '@shuo/ui/css';
```

### 設定 TypeScript

啟動 dev server 或建置時，會在專案根目錄產生自動匯入的型別 `auto-imports.d.ts` 與 `components.d.ts`。把它們加進 `tsconfig` 的 `include`：

```json [tsconfig.app.json]
{
  "include": ["src/**/*.ts", "src/**/*.vue", "auto-imports.d.ts", "components.d.ts"]
}
```

這兩個檔案的路徑含套件的安裝位置，建議加進 `.gitignore`，並在型別檢查前先執行一次 dev server 或建置。

</steps>
</tabs-item>
</tabs>

<warning>

CSS 的最後一行 `@import '@shuo/ui/css'` 讓 Tailwind 掃描元件庫內使用的 class（Tailwind 預設不掃描 `node_modules`）。沒有這行，部分樣式（例如載入中圖示大小、排版）不會生效。

</warning>

## 使用 Valibot 撰寫驗證規則

在自己的程式碼中 `import * as v from 'valibot'` 撰寫 schema 時，請在專案另外安裝 `valibot`。pnpm 不會讓專案直接引用套件的依賴。

```bash
pnpm add valibot
```

## 語系

元件文案預設為繁體中文，並跟隨 Nuxt UI 的語系（`<UApp :locale>`）切換，內建英文。只用英文的專案在 `nuxt.config.ts` 設定 `shuoUi: { locale: 'en' }`（一般 Vue 專案為 `app.use(shuoUi, { locale: 'en' })`）；其他設定見[多語系與文案](https://k90325248.github.io/shuo-ui/getting-started/theme/messages)。

## 版本與升級

版本以 git tag 發佈（`v主.次.修`），每次升級請更新安裝指令中的 tag 並測試。


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
