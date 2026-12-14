import type { InputSlots } from '@nuxt/ui';
import type { InputTextProps } from '../types/components.js';
export type { InputTextProps, InputTextUi } from '../types/components.js';
export type { TextMask, TextMaskPreset, TextMaskRule, TextMaskPredicate, TextMaskPresetOverride, TextMaskPresetOverrides } from '../utils/text-mask.js';
type __VLS_Props = InputTextProps;
type __VLS_Slots = InputSlots;
type __VLS_ModelProps = {
    modelValue?: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {
    inputRef: import("vue").ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | undefined) => any) | undefined;
}>, {
    highlight: boolean;
    disabled: boolean;
    maskChar: string;
    hideMaskToggle: boolean;
    revealIcon: string;
    concealIcon: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
