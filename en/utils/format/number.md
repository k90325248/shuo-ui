---
title: "Number"
description: "Number display with thousands separators, amount units and fixed decimal places."
canonical_url: "https://k90325248.github.io/shuo-ui/en/utils/format/number"
---
# Number

> Number display with thousands separators, amount units and fixed decimal places.

## Usage

API data and bound values stay numbers and are formatted only for display. Call it directly in the template for list columns, without creating a separate formatter:

```vue
<template>
  <ShuoListCard :data="rows" :columns="columns">
    <!-- Amount -->
    <template #amount-cell="{ row }">
      {{ formatNumberDisplay(row.original.amount) }}
    </template>
  </ShuoListCard>
</template>
```

The functions are auto-imported by the module and use the same rules as [InputNumber](https://k90325248.github.io/shuo-ui/components/text/input-number) shows after blur: `formatNumberDisplay` matches the `comma` format (`plain` without separators), `formatYuanDisplay` matches `yuan` and `yuanComma`, and `formatKiloYuanDisplay` matches `kiloYuan` and `kiloYuanComma`. Do not write strings with commas or padded zeros back into the data.

## API

### formatNumberDisplay

```ts
formatNumberDisplay(
  value: number | null | undefined,
  decimal?: boolean | number,
  thousandSeparator?: boolean
): string
```

Converts a number to display text. `null`, `undefined`, `NaN` and infinity return an empty string, and `0` shows normally; very large or very small numbers are written out in full, never in scientific notation.

<field-group>
<field name="value" type="number | null | undefined" :required="true">

The number to display.

</field>

<field name="decimal" type="boolean | number">

Decimal places, `true` by default. `true` keeps the original decimals without padding; `false` or `0` rounds to an integer; a positive integer fixes the number of places, padding with zeros or rounding as needed, up to 100 places.

</field>

<field name="thousandSeparator" type="boolean">

Whether to add thousands separators, `true` by default.

</field>
</field-group>

<note>

The `decimal` of `ShuoInputNumber` defaults to `false` (integers only), unlike the default here, which keeps decimals. The input also shows decimals beyond `decimal` as they are instead of rounding them.

</note>

### formatYuanDisplay

```ts
formatYuanDisplay(
  value: number | null | undefined,
  decimal?: boolean | number,
  thousandSeparator?: boolean
): string
```

Shows an amount in NTD in Chinese 兆, 億 and 萬 groups, leaving out empty units, without a currency. Decimals go on the last group and negative numbers start with `-`; empty and non-finite values return an empty string.

<field-group>
<field name="value" type="number | null | undefined" :required="true">

The amount to display, in NTD.

</field>

<field name="decimal" type="boolean | number">

Decimal places, with the same rules as `formatNumberDisplay`, `true` by default. With fixed places, padded decimals are left out when the last group is 0 (`10000` shows `1 萬`).

</field>

<field name="thousandSeparator" type="boolean">

Whether to add thousands separators inside each group, `false` by default; with `true`, `123456789` shows `1 億 2,345 萬 6,789`.

</field>
</field-group>

### formatKiloYuanDisplay

```ts
formatKiloYuanDisplay(
  value: number | null | undefined,
  decimal?: boolean | number,
  thousandSeparator?: boolean
): string
```

The value is in thousands of NTD, shown in 兆, 億 and 萬 groups with the last group in thousands: `123456` (12,345 萬 and 6 thousand) shows `1 億 2345 萬 6`. The other rules match `formatYuanDisplay`, including `thousandSeparator`; add the "thousand NTD" label yourself.

<field-group>
<field name="value" type="number | null | undefined" :required="true">

The amount to display, in thousands of NTD.

</field>

<field name="decimal" type="boolean | number">

Decimal places, with the same rules as `formatNumberDisplay`, `true` by default.

</field>

<field name="thousandSeparator" type="boolean">

Whether to add thousands separators inside each group, `false` by default.

</field>
</field-group>

## Examples

```ts
formatNumberDisplay(1234567); // 1,234,567
formatNumberDisplay(-1234.5); // -1,234.5
formatNumberDisplay(1234.5, 3); // 1,234.500
formatNumberDisplay(1234.5, 3, false); // 1234.500
formatNumberDisplay(1234.5, false); // 1,235
formatNumberDisplay(0.1 + 0.2, 2); // 0.30
formatNumberDisplay(0); // 0
formatNumberDisplay(null); // ''

formatYuanDisplay(123456789); // 1 億 2345 萬 6789
formatYuanDisplay(90000000); // 9000 萬
formatYuanDisplay(100000001); // 1 億 1
formatYuanDisplay(12345.67); // 1 萬 2345.67
formatYuanDisplay(-123456789); // -1 億 2345 萬 6789
formatYuanDisplay(123456789, true, true); // 1 億 2,345 萬 6,789

formatKiloYuanDisplay(123456); // 1 億 2345 萬 6
formatKiloYuanDisplay(120000); // 1 億 2000 萬
formatKiloYuanDisplay(125); // 12 萬 5
formatKiloYuanDisplay(123456789, true, true); // 1,234 億 5,678 萬 9
```


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
