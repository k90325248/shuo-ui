import { defineNuxtPlugin, useRuntimeConfig } from "#imports";
import { applyShuoUiOptions } from "../internal/setup.js";
export default defineNuxtPlugin({
  name: "shuo-ui",
  setup() {
    applyShuoUiOptions(useRuntimeConfig().public.shuoUi);
  }
});
