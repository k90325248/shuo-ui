import nuxtUi from '@nuxt/ui/vite';
import { defu } from 'defu';
import { readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultTheme } from '../dist/runtime/theme.js';
import { P as PUBLIC_IMPORTS } from './shared/ui.Xi4FGCq4.mjs';
import { filterInstalledIcons, SHUO_ICONS } from '../dist/runtime/internal/configured-icons.js';

const CSS_MODULE = "virtual:shuo-ui/css";
const runtimeDir = fileURLToPath(new URL("./runtime/", import.meta.url));
const runtimeFile = (path) => {
  const base = join(runtimeDir, path);
  return existsSync(`${base}.ts`) ? `${base}.ts` : `${base}.js`;
};
const componentResolver = (prefix) => {
  const componentsDir = join(runtimeDir, "components");
  const names = new Set(readdirSync(componentsDir).filter((file) => file.endsWith(".vue")));
  return (name) => {
    if (!name.startsWith(prefix)) return;
    const file = `Shuo${name.slice(prefix.length)}.vue`;
    return names.has(file) ? { name: "default", from: join(componentsDir, file) } : void 0;
  };
};
const canResolve = (root, id) => {
  try {
    createRequire(join(root, "package.json")).resolve(id);
    return true;
  } catch {
    return false;
  }
};
const installedIcons = (root) => filterInstalledIcons(SHUO_ICONS, (prefix) => canResolve(root, `@iconify-json/${prefix}/icons.json`));
function shuoUi(options = {}) {
  const { prefix = "Shuo", theme = true, css = true, ui = {} } = options;
  const root = ui.root ?? process.cwd();
  const uiOptions = defu(ui, {
    // 元件庫內的 Nuxt UI 元件與 class 在 node_modules 內，需要明確納入掃描。
    scanPackages: ["@shuo/ui"],
    // Nuxt UI 預設使用 vue-router 的連結元件；專案沒有安裝 vue-router 時改用一般連結，否則建置會失敗。
    router: canResolve(root, "vue-router") ? void 0 : false,
    ui: theme ? defaultTheme : {},
    autoImport: {
      // 與 Nuxt 相同，公開工具函式在 template 內也能直接使用。
      vueTemplate: true,
      imports: Object.entries(PUBLIC_IMPORTS).map(([file, names]) => ({
        from: runtimeFile(`utils/${file}`),
        imports: names
      }))
    },
    components: { resolvers: [componentResolver(prefix)] },
    icon: { clientBundle: { icons: installedIcons(root) } }
  });
  const shuo = {
    name: "shuo-ui",
    // 安裝於 node_modules 時以 `@shuo/ui > 套件` 指定，使用嚴格 node_modules（pnpm）的專案也能解析。
    config: () => ({
      optimizeDeps: {
        include: ["date-fns", "date-fns/locale", "decimal.js", "valibot"].map(
          (name) => runtimeDir.includes("node_modules") ? `@shuo/ui > ${name}` : name
        )
      }
    }),
    resolveId: (id) => id === CSS_MODULE ? `\0${CSS_MODULE}` : void 0,
    load: (id) => {
      if (id !== `\0${CSS_MODULE}`) return;
      return css ? `import ${JSON.stringify(join(runtimeDir, "assets/css/shuo-ui.css"))};` : "export {};";
    }
  };
  return [shuo, ...[nuxtUi(uiOptions)].flat()];
}

export { shuoUi as default };
