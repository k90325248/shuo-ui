---
title: "Module options"
description: "Configure the component library with shuoUi in nuxt.config.ts, or with the Vite and Vue plugins in plain Vue projects."
canonical_url: "https://k90325248.github.io/shuo-ui/en/getting-started/theme/module-options"
---
# Module options

> Configure the component library with shuoUi in nuxt.config.ts, or with the Vite and Vue plugins in plain Vue projects.

## Usage

Configure it with `shuoUi` in `nuxt.config.ts`. These are the defaults:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@shuo/ui'],
  shuoUi: {
    prefix: 'Shuo',
    theme: true,
    css: true,
    locale: 'zh-TW',
    messages: {},
    locales: {},
    components: {},
    toastPauseFix: true
  }
});
```

## Options

<field-group>
<field default="Shuo" name="prefix" type="string">

Component name prefix. Change it to `My` to use `<MyInputText>`.

</field>

<field default="true" name="theme" type="boolean">

Whether to apply the built-in Nuxt UI theme; see [Theming](https://k90325248.github.io/shuo-ui/getting-started/theme/theming#built-in-theme). `false` leaves it entirely to your project.

</field>

<field default="true" name="css" type="boolean">

Whether to load the default CSS variables (`--ui-form-*`); see [Form color tokens](https://k90325248.github.io/shuo-ui/getting-started/theme/theming#form-color-tokens). `false` means your project defines them.

</field>

<field default="zh-TW" name="locale" type="string">

Default locale, used when the page sets no Nuxt UI locale (`<UApp :locale>`). `zh-TW` and `en` are built in; see [Locales and messages](https://k90325248.github.io/shuo-ui/getting-started/theme/messages).

</field>

<field default="{}" name="messages" type="object">

Overrides texts of the default locale; only list what you want to change. See [Locales and messages](https://k90325248.github.io/shuo-ui/getting-started/theme/messages#overriding-messages).

</field>

<field default="{}" name="locales" type="object">

Overrides texts per locale code, and can add locales beyond the built-in ones. See [Locales and messages](https://k90325248.github.io/shuo-ui/getting-started/theme/messages#overriding-messages).

</field>

<field default="{}" name="components" type="object">

Global component defaults, grouped by component. See [Component defaults](https://k90325248.github.io/shuo-ui/getting-started/theme/component-defaults).

</field>

<field default="true" name="toastPauseFix" type="boolean">

Whether to fix stuck toasts. A reka-ui 2.11.0 bug: if the last toast is closed while the pointer is over it, the next toast shows no progress bar and never closes on its own. The fix only resumes the timer when nothing should pause it (the window is focused and neither the pointer nor focus is on the toasts), so normal pausing is unchanged. `false` turns it off; the option will be removed once fixed upstream.

</field>
</field-group>

## Plain Vue projects

Plain Vue (Vite) projects have no `nuxt.config.ts`, so the options are split in two: the ones needed at build time go in `shuoUi()` in `vite.config.ts`, and the rest go in `app.use(shuoUi, { ... })` in `main.ts`. The options mean the same as above.

```ts [vite.config.ts]
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import shuoUi from '@shuo/ui/vite';

export default defineConfig({
  plugins: [
    vue(),
    shuoUi({
      prefix: 'Shuo',
      theme: true,
      css: true,
      // Passed to the Nuxt UI Vite plugin, such as theme colors
      ui: { ui: { colors: { primary: 'blue' } } }
    })
  ]
});
```

```ts [src/main.ts]
createApp(App)
  .use(ui)
  .use(shuoUi, {
    locale: 'zh-TW',
    messages: {},
    locales: {},
    components: {},
    toastPauseFix: true
  })
  .mount('#app');
```

<field-group>
<field default="{}" name="ui" type="NuxtUIOptions">

`shuoUi()` only: options for the Nuxt UI Vite plugin (`@nuxt/ui/vite`), such as `ui` (the theme, in place of `app.config.ts` in Nuxt projects), `colorMode` and `icon`. The built-in theme is used as defaults and these settings take precedence. Do not add Nuxt UI's `ui()` as well.

</field>
</field-group>


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
