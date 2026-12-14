---
title: "InputText"
description: "Single-line text input that can mask part of the text by built-in types, rules or a function."
canonical_url: "https://k90325248.github.io/shuo-ui/en/components/text/input-text"
---
# InputText

> Single-line text input that can mask part of the text by built-in types, rules or a function.

`v-model: string`.

## Usage

### Mask

When `mask` is `true`, everything is masked; a positive integer masks that many trailing characters. The eye button on the right toggles between plain text and masked, and `hide-mask-toggle` hides that button. `v-model` always keeps the original text.

<component-example name="input-text-mask">



</component-example>

- `12345678` with `:mask="4"` shows `1234••••`; with fewer than four characters, everything is masked. `false`, `0`, negative numbers and non-finite numbers disable masking, and decimals are rounded down.
- Copying and cutting are blocked while masked; after revealing the text, copying works normally.
- Changing `mask` or `hideMaskToggle` dynamically resets to the masked state.
- When the text alignment is changed with `ui.base`, the partial mask overlay follows the alignment.

### Built-in mask types

Pass a type name to `mask` to mask a common format. The rule and character of each type can be [overridden](#override-built-in-types).

<component-example name="input-text-mask-types">



</component-example>

<table>
<thead>
  <tr>
    <th>
      Type
    </th>
    
    <th>
      Rule
    </th>
    
    <th>
      Example
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        idNumber
      </code>
    </td>
    
    <td>
      Masks the last 5 characters; everything is masked while there are fewer than 5
    </td>
    
    <td>
      <code>
        A123456789
      </code>
      
       → <code>
        A1234*****
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        mobile
      </code>
    </td>
    
    <td>
      Keeps the first 4 and last 3 characters
    </td>
    
    <td>
      <code>
        0912345678
      </code>
      
       → <code>
        0912***678
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        email
      </code>
    </td>
    
    <td>
      Keeps the first 2 characters before <code>
        @
      </code>
      
       (1 when there are only 1–2) and everything after <code>
        @
      </code>
    </td>
    
    <td>
      <code>
        abcdef@mail.com
      </code>
      
       → <code>
        ab****@mail.com
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        name
      </code>
    </td>
    
    <td>
      Masks the last two characters when there are three or more, otherwise the last one; masks with <code>
        ○
      </code>
      
       by default
    </td>
    
    <td>
      <code>
        王小明
      </code>
      
       → <code>
        王○○
      </code>
      
      , <code>
        王明
      </code>
      
       → <code>
        王○
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        account
      </code>
    </td>
    
    <td>
      Keeps the last 4 characters
    </td>
    
    <td>
      <code>
        1234567890123456
      </code>
      
       → <code>
        ************3456
      </code>
    </td>
  </tr>
</tbody>
</table>

### Custom rules and functions

A rule object comes in two forms: `{ keepStart, keepEnd }` keeps that many characters at the start and end and masks the rest, and `{ maskStart, maskEnd }` masks that many characters at the start and end and shows the rest, so `{ maskStart: 3 }` masks the first 3. The two forms cannot be mixed. `{}` masks everything, but unlike `true` it uses the mask overlay instead of a password input. A function `(char, index, chars) => boolean` decides per character, and characters it returns `true` for are masked.

<component-example name="input-text-mask-rule">



</component-example>

- When the characters to mask add up to more than the length, everything is masked; when the characters to keep do, everything shows.
- Masking replaces characters one for one and never changes the text length, so the caret and selection stay aligned with the native input.
- Rules count Unicode code points, so emoji are never split; negative numbers count as 0 and decimals are rounded down.
- When the function throws, the whole text is masked with a warning so the plain text never shows.
- A parent that passes a new rule object or arrow function on every render does not reset the masked state as long as the content is the same.
- Except for `idNumber`, nothing is masked while typing until the text is longer than the characters kept.

### Override built-in types

`mask-presets` overrides the rule or mask character of built-in types. It is usually set [site-wide](https://k90325248.github.io/shuo-ui/getting-started/theme/component-defaults) so the whole site is consistent:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  shuoUi: {
    components: {
      inputText: {
        maskPresets: {
          idNumber: { mask: { keepStart: 1, keepEnd: 4 } }, // A•••••6789
          mobile: { mask: 3 }, // masks the last 3: 0912345•••
          name: { char: '*' } // same rule, different character: 王**
        }
      }
    }
  }
});
```

The example below switches between a few overrides with the component's `mask-presets`, which works the same as the site-wide setting:

<component-example name="input-text-mask-presets">



</component-example>

- `mask` replaces the rule: a positive integer masks that many trailing characters, `{ keepStart, keepEnd }` keeps that many at each end, and `{ maskStart, maskEnd }` masks that many at each end. Only these three forms are allowed; pass a function to the component's `mask` instead.
- `char` replaces the mask character of that type, a single character only.
- With only `mask` or only `char`, the other keeps the built-in value. Types not listed keep their built-in rules.
- The built-in `email` and `name` rules adapt to the `@` position or the length; overriding `mask` turns them into a plain keep-both-ends rule.
- `mask-presets` passed to a component is merged with the site-wide setting per type; the component wins for the same type.
- Invalid entries, such as an unknown type, a `mask` of 0 or below, or a `char` that is not a single character, are skipped with a warning.

### Mask character and styles

`mask-char` sets the mask character, `•` by default. It takes a single character only; anything else falls back to the default with a warning. `ui.mask` styles the mask overlay and `ui.maskChar` styles each mask character. Both can be set as [site-wide defaults](https://k90325248.github.io/shuo-ui/getting-started/theme/component-defaults) to unify the mask look across the site.

<component-example name="input-text-mask-char">



</component-example>

- When `mask` is `true`, the native password input is used and the browser draws its symbols, so `mask-char` and `ui.maskChar` do not apply; use `{}` to mask everything with a custom character.
- Mask character precedence: `mask-char` passed to the component > `char` in `maskPresets` > site-wide `maskChar` > `○` for the `name` type > `•`.

### Toggle icons

`reveal-icon` is shown while masked (press it to reveal the text), and `conceal-icon` is shown while the text is revealed (press it to mask again).

<component-example name="input-text-mask-icons">



</component-example>

### Variants

Uses the `variant`, `color` and `highlight` of `UInput`.

<component-example name="input-text-variant">



</component-example>

### Icon

Uses the `icon` of `UInput`; when `trailing` is `true`, the icon goes on the right.

<component-example name="input-text-icon">



</component-example>

### Size and states

When disabled, the text can still be revealed; during the skeleton it cannot be used. See [Shared props](https://k90325248.github.io/shuo-ui/components/overview/common) for the behavior shared by all states.

<component-example name="input-text-states">



</component-example>

## Examples

### With form validation

Use `requiredText` for required fields and check the format separately with `v.regex`. Masking only affects the display; the original text is what gets validated and submitted.

<component-example name="input-text-validation">



</component-example>

### Leading icon with mask

`#leading` goes on the left while the eye button stays on the right, so both can be used together.

<component-example name="input-text-leading-mask">



</component-example>

### Clear button

Put a clear button in `#trailing`. When masked or loading, the trailing position shows the eye button or the loading icon first; see [Slots](#slots) below.

<component-example name="input-text-clearable">



</component-example>

### Accessing the native input

Get the native input through `inputRef` on the template ref.

<component-example name="input-text-expose">



</component-example>

## Props

<component-props name="ShuoInputText">



</component-props>

See [Shared props](https://k90325248.github.io/shuo-ui/components/overview/common#shared-props) for the behavior of `size`, `disabled`, `loading`, `skeleton`, `id` and `name`. `type` is decided by `mask` and cannot be passed.

## Slots

<table>
<thead>
  <tr>
    <th>
      Slot
    </th>
    
    <th>
      Props
    </th>
    
    <th>
      Description
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        leading
      </code>
    </td>
    
    <td>
      <code>
        ui
      </code>
    </td>
    
    <td>
      Leading content; when not passed, <code>
        icon
      </code>
      
      , <code>
        leadingIcon
      </code>
      
       and <code>
        avatar
      </code>
      
       are kept
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        default
      </code>
    </td>
    
    <td>
      <code>
        ui
      </code>
    </td>
    
    <td>
      Extra content inside the input
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        trailing
      </code>
    </td>
    
    <td>
      <code>
        ui
      </code>
    </td>
    
    <td>
      Trailing content; the order of precedence is "loading icon > mask toggle > <code>
        trailing
      </code>
      
       slot"
    </td>
  </tr>
</tbody>
</table>

The props are the same as Nuxt UI `UInput`.

## Expose

<table>
<thead>
  <tr>
    <th>
      Name
    </th>
    
    <th>
      Type
    </th>
    
    <th>
      Description
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        inputRef
      </code>
    </td>
    
    <td>
      <code>
        HTMLInputElement | null
      </code>
    </td>
    
    <td>
      The native input; call <code>
        focus()
      </code>
      
       or <code>
        select()
      </code>
      
       on it
    </td>
  </tr>
</tbody>
</table>

## Styling

`ui` accepts every slot of Nuxt UI `UInput` plus the component's own `mask` and `maskChar`, merged with the built-in styles; see [Per-component `ui` prop](https://k90325248.github.io/shuo-ui/getting-started/theme/theming#per-component-ui-prop):

<table>
<thead>
  <tr>
    <th>
      Slot
    </th>
    
    <th>
      Part
    </th>
    
    <th>
      Built-in styles
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        root
      </code>
    </td>
    
    <td>
      Outer frame (Nuxt UI)
    </td>
    
    <td>
      <code>
        w-full min-w-0
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        trailing
      </code>
    </td>
    
    <td>
      Trailing content wrapper (Nuxt UI)
    </td>
    
    <td>
      <code>
        pointer-events-auto
      </code>
      
       when masked, so the eye button can be clicked
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        mask
      </code>
    </td>
    
    <td>
      Partial mask overlay
    </td>
    
    <td>
      None; add for example <code>
        opacity-80
      </code>
      
       when needed
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        maskChar
      </code>
    </td>
    
    <td>
      Each mask character
    </td>
    
    <td>
      None; for example <code>
        text-primary
      </code>
      
       changes the mask color
    </td>
  </tr>
</tbody>
</table>

`class` is merged after `ui.root`, so it can override the width and minimum width (for example `class="min-w-20"`).

## Changelog

<component-changelog name="ShuoInputText">



</component-changelog>

---

- [UInput](https://ui.nuxt.com/docs/components/input)


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
