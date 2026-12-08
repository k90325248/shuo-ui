---
title: "Number"
description: "千分位、金額單位與固定小數位數的數字顯示。"
canonical_url: "https://k90325248.github.io/shuo-ui/zh-tw/utils/format/number"
---
# Number

> 千分位、金額單位與固定小數位數的數字顯示。

## 用法

API 資料與綁定值保留數字，只在顯示時格式化。清單欄位直接在 template 呼叫，不另外建立 formatter：

```vue
<template>
  <ShuoListCard :data="rows" :columns="columns">
    <!-- 金額 -->
    <template #amount-cell="{ row }">
      {{ formatNumberDisplay(row.original.amount) }}
    </template>
  </ShuoListCard>
</template>
```

函式由模組自動匯入，與 [InputNumber](https://k90325248.github.io/shuo-ui/components/text/input-number) 離開輸入框後的顯示使用同一套規則：`formatNumberDisplay` 對應 `format` 的 `comma`（關閉千分位時為 `plain`），`formatYuanDisplay` 對應 `yuan`、`yuanComma`，`formatKiloYuanDisplay` 對應 `kiloYuan`、`kiloYuanComma`。不要將帶逗號或補零的字串寫回資料。

## API

### formatNumberDisplay

```ts
formatNumberDisplay(
  value: number | null | undefined,
  decimal?: boolean | number,
  thousandSeparator?: boolean
): string
```

把數字轉成顯示文字。`null`、`undefined`、`NaN` 與無限大回傳空字串，`0` 正常顯示；很大或很小的數字也會展開成一般寫法，不出現科學記號。

<field-group>
<field name="value" type="number | null | undefined" :required="true">

要顯示的數字。

</field>

<field name="decimal" type="boolean | number">

小數位數，預設 `true`。`true` 保留原本的小數，不補零；`false` 或 `0` 四捨五入為整數；正整數為固定位數，不足補零、超出時捨入，最多 100 位。

</field>

<field name="thousandSeparator" type="boolean">

是否加上千分位，預設 `true`。

</field>
</field-group>

<note>

`ShuoInputNumber` 的 `decimal` 預設為 `false`（只允許整數），和這裡預設保留小數不同；而且輸入框顯示綁定值時，超出 `decimal` 的小數照實顯示、不捨入。

</note>

### formatYuanDisplay

```ts
formatYuanDisplay(
  value: number | null | undefined,
  decimal?: boolean | number,
  thousandSeparator?: boolean
): string
```

以兆、億、萬分段顯示元金額，沒有數字的單位省略；不加「元」。小數接在最後一段，負數在最前面加 `-`；空值與非有限數字回傳空字串。

<field-group>
<field name="value" type="number | null | undefined" :required="true">

要顯示的金額（元）。

</field>

<field name="decimal" type="boolean | number">

小數位數，規則與 `formatNumberDisplay` 相同，預設 `true`。指定位數時，整萬等最後一段為 0 的數字省略補零的小數（`10000` 顯示 `1 萬`）。

</field>

<field name="thousandSeparator" type="boolean">

是否在每段內加千分位，預設 `false`；`true` 時 `123456789` 顯示 `1 億 2,345 萬 6,789`。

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

數值以千元計，以兆、億、萬分段顯示，最後一段為千元：`123456`（12345 萬 6 千元）顯示 `1 億 2345 萬 6`。其他規則與 `formatYuanDisplay` 相同，包括 `thousandSeparator`；畫面上的「千元」由使用端自行加上。

<field-group>
<field name="value" type="number | null | undefined" :required="true">

要顯示的金額（千元）。

</field>

<field name="decimal" type="boolean | number">

小數位數，規則與 `formatNumberDisplay` 相同，預設 `true`。

</field>

<field name="thousandSeparator" type="boolean">

是否在每段內加千分位，預設 `false`。

</field>
</field-group>

## 範例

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
