---
title: "Installation"
description: "Install and enable Shuo UI in a Nuxt project or a plain Vue (Vite) project."
canonical_url: "https://k90325248.github.io/shuo-ui/en/getting-started/overview/installation"
---
# Installation

> Install and enable Shuo UI in a Nuxt project or a plain Vue (Vite) project.

## Requirements

Shuo UI works in Nuxt projects and in plain Vue projects built with Vite.

<table>
<thead>
  <tr>
    <th>
      Package
    </th>
    
    <th>
      Version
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
      
       (Nuxt projects)
    </td>
  </tr>
  
  <tr>
    <td>
      Vue, Vite
    </td>
    
    <td>
      <code>
        ^3.5.0
      </code>
      
      , <code>
        >=7.0.0
      </code>
      
       (plain Vue projects)
    </td>
  </tr>
</tbody>
</table>

Runtime dependencies such as `date-fns`, `valibot` and `@vuepic/vue-datepicker` are installed along with the package.

## Install the package

Pin a version with a tag, and change it to the new tag when upgrading. See [GitHub Releases](https://github.com/k90325248/shuo-ui/releases) for the changes in each version; every component page also ends with that component's changelog.

<code-group>

```bash [pnpm]
pnpm add github:k90325248/shuo-ui#v4.0.0
```

```bash [npm]
npm install github:k90325248/shuo-ui#v4.0.0
```

```bash [yarn]
yarn add github:k90325248/shuo-ui#v4.0.0
```

</code-group>

`@nuxt/ui` must be installed in your project as well (`pnpm add @nuxt/ui`).

<tip>

We recommend also installing the lucide icon set (`pnpm add @iconify-json/lucide`): the built-in component icons (calendar, eye, download and so on) are then bundled into your site instead of being loaded from the network at runtime. Without it the components still work, and the icons are loaded from Iconify at runtime.

</tip>

## Setup

<tabs sync="project-type">
<tabs-item label="Nuxt">
<steps level="3">

### Enable the module

`@nuxt/ui` must also be listed in `modules`.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@shuo/ui']
});
```

### Load the styles

Import Tailwind, Nuxt UI and the component library's source scan in your CSS.

```css [app/assets/css/main.css]
@import 'tailwindcss';
@import '@nuxt/ui';
@import '@shuo/ui/css';
```

Then register this file with `css` in `nuxt.config.ts`:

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

### Add the Vite plugin

`shuoUi()` includes the Nuxt UI Vite plugin (`@nuxt/ui/vite`) and sets up auto-imports for components and utilities, the built-in theme and icon bundling.

```ts [vite.config.ts]
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import shuoUi from '@shuo/ui/vite';

export default defineConfig({
  plugins: [vue(), shuoUi()]
});
```

<warning>

Do not add Nuxt UI's `ui()` as well: both would register the auto-imports and the build fails. Put Nuxt UI options in `shuoUi({ ui: { ... } })` instead; see [Module options](https://k90325248.github.io/shuo-ui/getting-started/theme/module-options#plain-vue-projects).

</warning>

### Install the Vue plugins

In `main.ts`, install the Nuxt UI and Shuo UI Vue plugins in this order. The locale, messages and component defaults go in `app.use(shuoUi, { ... })`.

```ts [src/main.ts]
import './assets/main.css';
import { createApp } from 'vue';
import ui from '@nuxt/ui/vue-plugin';
import shuoUi from '@shuo/ui/vue-plugin';
import App from './App.vue';

createApp(App).use(ui).use(shuoUi).mount('#app');
```

Wrap your app in `UApp`; toasts, tooltips and the locale need it:

```vue [src/App.vue]
<template>
  <UApp>
    <RouterView />
  </UApp>
</template>
```

With vue-router installed, call `app.use(router)` as usual and Nuxt UI links use vue-router; without it, plain links are used automatically.

### Load the styles

Import Tailwind, Nuxt UI and the component library's source scan in the CSS that `main.ts` imports.

```css [src/assets/main.css]
@import 'tailwindcss';
@import '@nuxt/ui';
@import '@shuo/ui/css';
```

### Set up TypeScript

The dev server and the build generate the auto-import types `auto-imports.d.ts` and `components.d.ts` in the project root. Add them to `include` in your `tsconfig`:

```json [tsconfig.app.json]
{
  "include": ["src/**/*.ts", "src/**/*.vue", "auto-imports.d.ts", "components.d.ts"]
}
```

These files contain paths to where packages are installed, so we recommend adding them to `.gitignore` and running the dev server or a build once before type checking.

</steps>
</tabs-item>
</tabs>

<warning>

The last line of the CSS, `@import '@shuo/ui/css'`, makes Tailwind scan the classes used inside the component library (Tailwind does not scan `node_modules` by default). Without it, some styles (such as the loading icon size and layout) do not apply.

</warning>

## Writing validation rules with Valibot

If your own code uses `import * as v from 'valibot'` to write schemas, install `valibot` in your project as well. pnpm does not let a project import a package's dependencies directly.

```bash
pnpm add valibot
```

## Locale

Component texts are in Traditional Chinese by default and follow the Nuxt UI locale (`<UApp :locale>`), with English built in. For an English-only project, set `shuoUi: { locale: 'en' }` in `nuxt.config.ts` (in plain Vue projects, `app.use(shuoUi, { locale: 'en' })`); see [Locales and messages](https://k90325248.github.io/shuo-ui/getting-started/theme/messages) for other options.

## Versions and upgrades

Versions are released as git tags (`vMAJOR.MINOR.PATCH`). When upgrading, update the tag in the install command and test your app.


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
