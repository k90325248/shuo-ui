import type { InputSlots } from '@nuxt/ui';
import type { InputNumberProps } from '../types/components.js';
export type { InputNumberProps, InputNumberUi, InputNumberOrientation } from '../types/components.js';
export type { NumberDisplayFormat, NumberDisplayFormatter } from '../utils/number.js';
type __VLS_Props = InputNumberProps;
type __VLS_Slots = InputSlots;
type __VLS_ModelProps = {
    modelValue?: number | null;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {
    inputRef: import("vue").ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: number | null | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: number | null | undefined) => any) | undefined;
}>, {
    highlight: boolean;
    step: number;
    min: number;
    disabled: boolean;
    orientation: import("./ShuoInputNumber.vue.js").InputNumberOrientation;
    max: number;
    unit: string | boolean;
    format: import("./ShuoInputNumber.vue.js").NumberDisplayFormat | import("./ShuoInputNumber.vue.js").NumberDisplayFormatter;
    decimal: import("../utils/number.js").DecimalOption;
    trailingZeros: boolean;
    buttons: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
