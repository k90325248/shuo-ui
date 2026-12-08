import { useToast } from "@nuxt/ui/composables/useToast";
import "virtual:shuo-ui/css";
import { applyShuoUiOptions, watchToastPauseFix } from "../internal/setup.js";
const shuoUi = {
  install(app, options = {}) {
    const { toastPauseFix = true, ...runtime } = options;
    applyShuoUiOptions(runtime);
    if (toastPauseFix && typeof window !== "undefined") {
      app.runWithContext(() => watchToastPauseFix(useToast().toasts));
    }
  }
};
export default shuoUi;
