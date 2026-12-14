# Components

Per-component essentials. Full pages: `https://k90325248.github.io/shuo-ui/en/components/<group>/<name>.md`.

## Shared behavior

All form input components (`ShuoInputText`, `ShuoInputNumber`, `ShuoTextarea`, `ShuoSelectMenu`, `ShuoDatepicker`, `ShuoCheckbox`, `ShuoCheckboxGroup`, `ShuoRadioGroup`, `ShuoSwitch`, `ShuoFile`, `ShuoMonths`, `ShuoPhone`) accept:

| Prop       | Type                                   | Notes                                                                                        |
| ---------- | -------------------------------------- | -------------------------------------------------------------------------------------------- |
| `size`     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | Explicit prop > `UFormField` size > `shuoUi.components.<name>.size` > formField theme > `lg` |
| `disabled` | `boolean`                              | Follows `UForm` when not set                                                                 |
| `loading`  | `boolean`                              | Spinner inside the field, interaction disabled; value kept                                   |
| `skeleton` | `boolean`                              | Covers the field with a skeleton of the same size; value and validation unaffected           |
| `id`       | `string`                               | Follows `UFormField`                                                                         |
| `name`     | `string`                               | Follows `UFormField`                                                                         |

- `color` and `highlight` come from Nuxt UI, except: `ShuoDatepicker` uses `state` (`false` error, `true` success) instead of `color`; `ShuoFile` has neither (follows `UFormField`); checkboxes and groups have `color` but no `highlight`.
- Components wrapping a Nuxt UI component inherit its props types and forward its events and slots: `ShuoInputText` / `ShuoInputNumber` / `ShuoFile` → `UInput`, `ShuoTextarea` → `UTextarea`, `ShuoSelectMenu` → `USelectMenu`, `ShuoCheckbox` → `UCheckbox`, `ShuoRadioGroup` → `URadioGroup`, `ShuoCheckboxGroup` → `UCheckboxGroup`, `ShuoSwitch` → `USwitch`.
- `loadingIcon` has no effect on the input-style components (they always use `appConfig.ui.icons.loading`).
- `ui` accepts the Nuxt UI slots of the underlying component plus the component's own (for example `wrapper`, `unit`), merged with tailwind-merge. `class` usually goes on the root of the Nuxt UI component.
- Long labels and selected texts are truncated with a full-text tooltip (hover, focus, or long press on touch).

### Empty values

| Component                                                      | Empty value                                                | Writes back `null` / `undefined`?          |
| -------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| `ShuoInputText`, `ShuoTextarea`, `ShuoRadioGroup`, `ShuoPhone` | `''`                                                       | Yes                                        |
| `ShuoSelectMenu`                                               | `empty-value` (default `''`, may be `null`); `[]` multiple | Yes                                        |
| `ShuoInputNumber`, `ShuoMonths`                                | `null`                                                     | Yes                                        |
| `ShuoDatepicker`                                               | `''` single, `[]` range                                    | Yes                                        |
| `ShuoCheckboxGroup`                                            | `[]` after clearing                                        | No: `null` shows nothing checked           |
| `ShuoCheckbox`                                                 | `false-value`                                              | No: anything but `true-value` is unchecked |
| `ShuoFile`                                                     | `null`                                                     | No                                         |

Values of the wrong type are cleared too, usually with a `console.warn` like `[ShuoInputText] … cleared`.

## Text

### ShuoInputText — `v-model: string`

- `mask`: `true` masks everything (native password); a positive integer masks that many trailing characters (`12345678` with `:mask="4"` → `1234••••`); built-in types `idNumber` (last 5 masked, `A1234*****`), `mobile` (`0912***678`), `email` (`ab****@mail.com`), `name` (last 2 masked for 3+ characters, else last 1: `王○○`, `王○`), `account` (last 4 visible); a rule `{ keepStart, keepEnd }` keeping both ends (`{}` masks all with the overlay) or `{ maskStart, maskEnd }` masking both ends (`{ maskStart: 3 }` masks the first 3; the two forms cannot be mixed); or a function `(char, index, chars) => boolean`. Masking never changes the text length. `v-model` keeps the original text. An eye button toggles; `hide-mask-toggle` hides it. `type` is controlled by `mask` and cannot be passed.
- `mask-char`: mask character, `•` by default (`○` for `name`), single character only; not used when `mask` is `true`. `ui.mask` / `ui.maskChar` style the overlay and each mask character. `maskChar` and `ui` can be set site-wide.
- `mask-presets` (usually site-wide `components.inputText.maskPresets`): override built-in types, `{ idNumber: { mask: { keepStart: 1, keepEnd: 4 } }, name: { char: '*' } }`. `mask` is a positive integer (mask the last N), `{ keepStart, keepEnd }` or `{ maskStart, maskEnd }`, no functions; `char` is a single character; merged per type, the component wins. Char precedence: `mask-char` prop > preset `char` > site-wide `maskChar` > `○` for `name` > `•`.
- Invalid mask settings never throw: an invalid `mask-char` falls back to `•`, invalid `maskPresets` entries (unknown type, `mask` of 0 or below, mixed rule fields, multi-character `char`) are skipped, and a throwing `mask` function masks everything; each logs a `console.warn`. Changing `mask` or the active preset override resets the field to masked; a new rule object or arrow function with the same content does not.
- Types: `import type { TextMask, TextMaskPreset, TextMaskRule, TextMaskPredicate, TextMaskPresetOverrides, InputTextUi } from '#shuo-ui/components/ShuoInputText.vue'` (or `#shuo-ui/utils/text-mask` for the mask types).
- `reveal-icon`, `conceal-icon` change the toggle icons.
- Slots `leading`, `default`, `trailing` (trailing precedence: loading icon > mask toggle > slot). Expose `inputRef`.

```vue
<ShuoInputText v-model="form.idNumber" mask="idNumber" />
<ShuoInputText v-model="form.code" :mask="{ maskStart: 3 }" />
<ShuoInputText v-model="form.card" :mask="{ keepStart: 4, keepEnd: 4 }" mask-char="*" />
```

### ShuoInputNumber — `v-model: number | null`

- `decimal`: `false` (default, integers only), a positive integer (fixed places), or `true` (any).
- `trailingZeros` (default `true`): on blur, pad decimals to `decimal` places (`1.5` → `1.50` with `decimal` 2). `:trailing-zeros="false"` shows the value as it is (`1.5`, `1`, `1 億 1.5`) while `decimal` still limits typing; can be set site-wide.
- `decimal` only limits typing and stepping: a bound value with more decimals is shown as it is (not rounded) and never rewritten on blur.
- `format` (default `'comma'`): display after blur. `'comma'` → `123,456,789`; `'plain'` for years or codes; `'yuan'` (NTD) → `1 億 2345 萬 6789`; `'kiloYuan'` (value in thousands of NTD) → `123456` shows `1 億 2345 萬 6`; `'yuanComma'` / `'kiloYuanComma'` add separators inside each group (`1 億 2,345 萬 6,789`); or a function `(value, decimal) => string`. Focus always shows plain text. Site-wide `components.inputNumber.format` accepts the built-in strings only. (`thousand-separator` was removed in 4.0; use `format="plain"` instead of `:thousand-separator="false"`.)
- `unit`: a string (`unit="pcs"`), `false` (none), or `true` (the format's unit: "千元" / "thousand NTD" for `kiloYuan*`, otherwise "元" / "NTD"). When unset, `yuan*` shows "元" and `kiloYuan*` shows "千元" by default; other formats show none.
- Right-aligned by default; `:ui="{ base: 'text-center' }"` centers. With horizontal step buttons the number is centered by default (vertical buttons stay right-aligned); `:ui="{ base: 'text-right' }"` overrides it.
- **Step buttons**: `buttons` (default `false`) shows increment / decrement buttons; `orientation` `'horizontal'` (default, minus left, plus right) or `'vertical'` (stacked on the right). `step` (default `1`), `min`, `max` limit the buttons and keys: ArrowUp / ArrowDown one step, PageUp / PageDown 10 steps, Home / End to `min` / `max`. Keys only step when `buttons`, `step`, `min` or `max` is set. From `null`, stepping starts at `min` (or `0`). Steps are computed in decimal and rounded to `decimal`; a `step` finer than `decimal` allows is rounded with a warning (use `:decimal="2"` with `:step="0.25"`). Press and hold repeats. Each step triggers form input and change validation. Site-wide: `components.inputNumber.buttons`, `orientation`.
- **`min` / `max` do not validate**: typed values outside the range are kept as typed; use `v.minValue` / `v.maxValue` in the schema. Incomplete input such as `-` binds `null`.
- Slot `trailing` sits next to the unit without replacing it. Expose `inputRef`.

### ShuoTextarea — `v-model: string`

- `rows` (Nuxt UI default 3), `autoresize`, `maxrows` (`0` = unlimited), `maxlength`.
- Expose `textareaRef`, `autoResize()`.

## Choice

### ShuoSelectMenu — `v-model: string | null | string[]`

- `items` (required): objects (`label`, `value`, plus any `USelectMenu` item fields) or strings.
- `multiple`: binds `string[]`, empty `[]`.
- `empty-value`: `''` (default) or `null` for an empty single selection.
- `format`: default `'{label}'`; `'{value}_{label}'` shows code and name. Applies to items and the selected text.
- `clear`: default `true`, shows a clear button once a value is selected; `:clear="false"` hides it. Off by default inside a `required` `UFormField` (order: explicit `clear` > field `required` > site-wide > built-in). `clear-icon` (default `i-lucide-x`).
- `label-key` / `value-key` for other field names (inferred from `items`; a wrong name is a type error).
- Built-in search on `label-key`; `:search-input="false"` hides it.
- When the bound value has no matching item yet (items loading), `placeholder` shows, then the label appears once items arrive.
- Narrow it with `:ui="{ wrapper: 'w-40' }"` (not `class`).
- All `USelectMenu` slots work. Expose `triggerRef` (call `click()` to open), `viewportRef`.

### ShuoCheckbox — `v-model: string | number | boolean` (required)

- `true-value` (default `1`), `false-value` (default `0`); use `'Y'` / `'N'` or booleans to match the back end.
- `label` defaults to "啟用" / "Enable"; `description` shows below.
- Must-be-checked fields: `v.pipe(v.union([v.string(), v.number(), v.boolean()]), v.check((value) => value === 'Y', 'message'))`, not `v.literal` (which narrows the UForm state type).
- Slot `append` with `{ checked, disabled, labelId, check() }` for an input next to the label.

### ShuoRadioGroup — `v-model: string`

- `items`: objects (`label`, `value`, `disabled`, `description`, custom fields) or strings. Values must be non-empty strings.
- `orientation`: `'auto'` (default; vertical below `breakpoint`, default `md`), `'horizontal'`, `'vertical'`, or `'grid'` with columns set by `:ui="{ fieldset: 'grid-cols-1 md:grid-cols-2' }"`.
- `label-key` / `value-key` / `description-key` for other field names. The component rewrites `label` and `value` on each item from these keys.
- `legend` prop or slot. Slot `item-append` with `{ item, selected, disabled, labelId, select() }`; bind `@focus="select"` on an appended input to select its item. The appended input needs its own `UFormField` to be validated.
- `variant`: `'list'` (default) or `'card'` (Nuxt UI card look; not aligned to input height; horizontal cards shrink and truncate long labels with a tooltip; vertical and grid cards fill the width). `indicator`: `'start'` (default), `'end'`, `'hidden'` (selection shown only by the card border and background). `table` and `highlight` are not supported. Works with every `orientation`, keys and `item-append`.
- Slots `label` and `description` receive `{ item, modelValue, selected }`; with `#description` every item shows a description area (for example a preview in a card). The description area is a `<p>`, so use `span` elements inside. To make custom content fill a grid card: `:ui="{ fieldset: 'grid-cols-3', item: 'min-w-0', wrapper: 'w-full', description: 'w-full' }"`.

### ShuoCheckboxGroup — `v-model: string[]` (required)

Same as `ShuoRadioGroup` (items, orientation, keys, `item-append` with `{ item, checked, disabled, labelId, check() }`), plus `icon` and per-item `icon`. Select all / clear: assign the array directly.

### ShuoSwitch — `v-model: boolean | string | number`

- `label`, `description`, `true-value` / `false-value` (default `true` / `false`).
- `action(value)`: runs after toggling and may be async. Pending: shows the new value, loading and disabled, `v-model` unchanged. Success (anything but `false`): `v-model` updates and `change` fires. Returning `false` or throwing reverts. To notify the user, `try` / `catch` in the action, show a toast, return `false`.
- Types `SwitchAction`, `SwitchValue` from `#shuo-ui/components/ShuoSwitch.vue`.

## Date

### ShuoDatepicker — `v-model: string | [string, string] | []`

| `mode`            | Display (ROC)        | v-model                 |
| ----------------- | -------------------- | ----------------------- |
| `year`            | `115`                | `'2026'`                |
| `month`           | `09/115`             | `'2026/09'`             |
| `date` (default)  | `115/09/20`          | `'2026/09/20'`          |
| `datetime`        | `115/09/20 14:02`    | `'2026/09/20 14:02'`    |
| `datetime-second` | `115/09/20 14:02:09` | `'2026/09/20 14:02:09'` |
| `time`            | `14:02`              | `'14:02'`               |
| `time-second`     | `14:02:09`           | `'14:02:09'`            |

- `time` / `time-second` pick a 24-hour time only (no calendar, clock icon via `time-icon`); `roc`, `separator`, `display-separator`, `min-date`, `max-date`, `year-range`, `week-start` and `show-weekday` are ignored. Works with `range` (`['09:00', '18:00']`).

- `roc` (default `true`) only changes the display; `separator` (default `'/'`) only changes the bound value. Use `separator="-"` for `YYYY-MM-DD` APIs. `display-separator` (default `'/'`) only changes the displayed date (not year / month modes); add `display-separator="-"` to also show `2026-11-05`.
- `range`: binds `[start, end]` or `[]`; also `v-model:start` / `v-model:end` (strings, `''` when empty). Only complete ranges are committed. With separate API fields, bind only `v-model:start` and `v-model:end`.
- `min-date`, `max-date` (string, number or `Date`), `year-range` (default `[1900, 2100]`; ROC mode starts at 1911).
- `clear` (default `true`, off by default inside a `required` `UFormField`; `:clear="false"` hides it), `calendar-icon`, `time-icon` (default `i-lucide-clock`), `clear-icon`, `state`.
- `week-start` (`0`–`6`, default `0` = Sunday, `1` = Monday) sets the first day of the calendar week; it is reactive and applies the next time the calendar opens. Set it site-wide with `components.datepicker.weekStart`.
- `show-weekday` (default `false`) appends the weekday to the displayed date for `date`, `datetime` and `datetime-second` (ignored for `year` and `month`; each end of a range shows its own), for example `2026/11/05（星期四）` or `2026/11/05 (Thu)`; display only. The displayed date uses `display-separator`. Override the text with `messages.datepicker.weekday` (`{date}`, `{weekday}`) and `messages.datepicker.weekdays` (Sunday to Saturday).
- Mismatched values (wrong format for `mode` / `separator`, reversed range) are cleared with a `console.warn`. When changing `mode`, set a matching value at the same time.
- Does not inherit `@vuepic/vue-datepicker` props.
- Two linked pickers: pass each other's value as `max-date` / `min-date`.

### ShuoMonths — `v-model: number | null` (total months)

- Also `v-model:year`, `v-model:month` (0–11); all three stay in sync and carry over on blur (0 yr 13 mo → 1 yr 1 mo).
- Use only `v-model:year` and `v-model:month` when the API stores them separately.
- Switches to a single total-months input in narrow containers.

## Phone and file

### ShuoPhone — `v-model: string`

- Full number = area code + number, no separator, leading zeros kept. Also `v-model:area-code`, `v-model:number`.
- Filling only the full number splits it by a known area code; otherwise it all goes into the number. Bind `v-model:area-code` too when you know the area code.
- No built-in length or area code rules: validate with `v.regex` in the schema.

### ShuoFile — `v-model: File | null` (required)

- Selecting does not upload; the page sends the `File` when it wants.
- `accept` only filters the dialog; enforce type and size with `v.file()`, `v.mimeType([...])`, `v.maxSize(bytes)`.
- Existing attachment: `file-name` + `:download="(signal) => ..."`, called only on click (auth headers, POST, etc. are up to the page). Return a `Blob` to save it under `file-name`, or nothing if the page handled it; throwing shows the failure toast. Without `download` there is no download button. Do not pre-fetch the attachment into `v-model`. There is no `file-url`.
- `clear`: default `true`, shows a clear button for a local `File` or an existing attachment; `:clear="false"` disallows removal. Off by default inside a `required` `UFormField` (same order as `ShuoSelectMenu`). Clearing sets `v-model` to `null` and `file-name` to `''`; bind `v-model:file-name` to know the existing attachment was removed.
- `select-icon`, `clear-icon`, `download-icon`. No `trailing`, `color` or `highlight`.

## Layout

### ShuoQueryCard

- Props: `state` (required), `schema`, `validate`, `validate-on`, `title` (default "查詢條件" / locale), `icon`, `disabled`, `v-model:open` (default `true`), `expand-icon`, `collapse-icon`, `ui`.
- Contains its own `UForm`: put `UFormField`s directly in the default slot. Fields use a grid: 1 column, `md:grid-cols-2`, `xl:grid-cols-4`. Override with `ui.grid` and write every breakpoint (tailwind-merge keeps other breakpoints).
- Events: `submit` (`FormSubmitEvent`, after validation), `clear` (reset the state in the handler; the card clears errors), `error` (expands if collapsed).
- Slots: `default` `{ state, errors, loading }`, `header-right`, `actions` `{ submit, clear, loading }`. Enter in a field submits.
- Expose `submit()`, `clear()`.

### ShuoListCard

- Props: `data`, `columns` (`TableColumn<T>[]` from `@nuxt/ui`), `total`, `page` (default 1), `page-size` (default 10), `loading`, `title`, `icon`, `empty`, `show-pagination`, `show-summary`, `transition`, `skeleton-rows`, `skeleton-class`, `table-props`, selection props (as `ShuoTable`).
- Event `page-change` with `{ PageNumber, PageSize }`: query, then update `data`, `total`, `page`. Not emitted while loading.
- Expose `getPagination(page?)` → `{ PageNumber, PageSize }`; use `getPagination(1)` for a new search.
- Slots: `title`, `header-right`, `<column>-cell` and other `UTable` slots (with extra `interactionDisabled`), `body-top`, `footer`, `loading`, `empty`.
- Keep the old `data` while re-querying, so rows fade instead of disappearing.
- With selection across pages, always set `row-key`.

### ShuoTable

- `UTable` without card or pagination, for modals or your own `UCard`. Props: `data`, `columns`, `loading`, `empty`, `transition`, `table-props` (pass `UTable` props such as `sticky`, `ui` here).
- Skeleton rows when created with `loading` and no data: `skeleton-rows` (default 3), `skeleton-class` (default `h-6`, the bar height); site-wide via `components.table`.
- Selection: `selectable`, `v-model:selected` (array of keys), `row-key` (field name or function; default is the row index), `row-selectable(row)`, `select-all` (default `true`), `selection-header`, `checkbox-props`. Place the selection column with a `{ id: 'select' }` column; slots `select-header`, `select-cell`.
- Cell slots receive `interactionDisabled` to disable row buttons while loading.

## Helpers

### ShuoInfoTooltip

- `text` (supports line breaks) or `#content` slot; `icon` (default `i-lucide-circle-alert`); `label` for the accessible name. Typical use: in the `#hint` slot of `UFormField`.

### ShuoTooltip

- Drop-in replacement for `UTooltip` that also opens on a ~0.5 s long press on touch devices. `:touch="false"` disables that. `v-model:open`, `default-open`.
