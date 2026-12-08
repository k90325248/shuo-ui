import { nextTick, watch } from "vue";
import { setShuoLocales } from "../utils/messages.js";
import { setShuoComponentDefaults } from "../utils/component-defaults.js";
import { resumeStuckToastViewports } from "./toast-pause-fix.js";
export const applyShuoUiOptions = (options) => {
  setShuoLocales({ locale: options?.locale, messages: options?.messages, locales: options?.locales });
  setShuoComponentDefaults(options?.components);
};
export const watchToastPauseFix = (toasts) => {
  watch(
    () => toasts.value.length,
    (count, previous) => {
      if (!previous && count > 0) {
        nextTick(() => requestAnimationFrame(() => resumeStuckToastViewports(document)));
      }
    },
    { flush: "post" }
  );
};
