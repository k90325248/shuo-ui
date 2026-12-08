import type { InputSlots } from '@nuxt/ui';
import type { FileProps } from '../types/components.js';
export type { FileProps, FileUi } from '../types/components.js';
type __VLS_Props = FileProps;
type __VLS_Slots = Omit<InputSlots, 'trailing'>;
type __VLS_ModelProps = {
    modelValue: File | null;
    'fileName'?: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {
    inputRef: import("vue").ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: File | null) => any;
    "update:fileName": (value: string | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: File | null) => any) | undefined;
    "onUpdate:fileName"?: ((value: string | undefined) => any) | undefined;
}>, {
    clear: boolean;
    clearIcon: string;
    downloadIcon: string;
    selectIcon: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
