import { defineNuxtPlugin } from "#imports";
import { useToast } from "@nuxt/ui/composables/useToast";
import { watchToastPauseFix } from "../internal/setup.js";
export default defineNuxtPlugin({
  name: "shuo-ui:toast-pause-fix",
  setup() {
    watchToastPauseFix(useToast().toasts);
  }
});
