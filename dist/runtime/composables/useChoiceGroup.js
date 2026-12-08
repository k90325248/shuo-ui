import { computed, ref, shallowRef, watch } from "vue";
import { breakpointsTailwind, useBreakpoints, useMounted, useResizeObserver } from "@vueuse/core";
export const getChoiceGroupUi = ({
  orientation,
  grid,
  loading,
  card = false,
  indicator = "start"
}) => {
  const horizontal = orientation === "horizontal";
  const join = (...classes) => classes.filter(Boolean).join(" ");
  if (card) {
    return {
      root: horizontal && !grid ? "w-fit max-w-full min-w-0" : "w-full max-w-full min-w-0",
      fieldset: join("min-w-0 flex-nowrap justify-start gap-2", grid && "grid grid-cols-1"),
      item: join("min-w-0 max-w-full text-start", horizontal ? "flex-[0_1_auto]" : "w-full", loading && "relative"),
      wrapper: "min-w-0 flex-1",
      label: "w-fit max-w-full",
      base: loading ? "opacity-0" : void 0
    };
  }
  return {
    root: grid ? "w-full max-w-full min-w-0" : "w-fit max-w-full min-w-0",
    fieldset: join(
      "min-w-0 flex-nowrap justify-start",
      grid && "grid grid-cols-1",
      horizontal && "h-(--choice-control-height) items-center gap-x-2"
    ),
    item: join(
      "min-w-0 w-fit max-w-full text-start",
      horizontal && "min-w-[calc(var(--choice-indicator-size)+0.25rem)] flex-[0_1_auto] items-center",
      grid && "min-h-(--choice-control-height) items-center",
      loading && "relative"
    ),
    // 水平排列縮小選項按鈕與文字的間距；按鈕在後面時改縮小尾端間距，隱藏按鈕時不留間距。
    wrapper: join("w-auto min-w-0", horizontal && WRAPPER_GAP[indicator]),
    label: "w-fit max-w-full",
    base: loading ? "opacity-0" : void 0
  };
};
const WRAPPER_GAP = {
  /** 按鈕在前 */
  start: "ms-1",
  /** 按鈕在後 */
  end: "me-1",
  /** 隱藏按鈕 */
  hidden: "ms-0"
};
export const useChoiceGroup = (props) => {
  const tooltipReference = shallowRef();
  const tooltipText = ref("");
  const isTruncated = ref(false);
  const tooltipOpen = ref(false);
  const isWide = useBreakpoints(breakpointsTailwind).greaterOrEqual(() => props.breakpoint);
  const isMounted = useMounted();
  const resolvedOrientation = computed(() => {
    if (props.orientation !== "auto") return props.orientation;
    return isMounted.value && isWide.value ? "horizontal" : "vertical";
  });
  const measureTooltip = () => {
    const label = tooltipReference.value?.querySelector("[data-choice-label]");
    tooltipText.value = label?.textContent ?? "";
    isTruncated.value = !!label && label.scrollWidth > label.clientWidth;
    if (!isTruncated.value) tooltipOpen.value = false;
  };
  const locateOptionTooltip = (event) => {
    const target = event.target;
    tooltipReference.value = target instanceof Element ? target.closest('[data-slot="item"]') ?? void 0 : void 0;
    measureTooltip();
  };
  const showOptionTooltip = (event) => {
    if ("pointerType" in event && event.pointerType === "touch") return;
    locateOptionTooltip(event);
    tooltipOpen.value = isTruncated.value;
  };
  const prepareOptionTooltip = (event) => {
    if (event.pointerType !== "touch") return;
    locateOptionTooltip(event);
  };
  const closeTooltip = (event) => {
    if (event instanceof FocusEvent) {
      const group = event.currentTarget;
      const next = event.relatedTarget;
      if (group instanceof Node && next instanceof Node && group.contains(next)) return;
    }
    tooltipOpen.value = false;
  };
  useResizeObserver(tooltipReference, measureTooltip);
  watch([() => props.items, resolvedOrientation], measureTooltip, { deep: true, flush: "post" });
  return {
    resolvedOrientation,
    tooltipReference,
    tooltipText,
    isTruncated,
    tooltipOpen,
    showOptionTooltip,
    prepareOptionTooltip,
    closeTooltip
  };
};
