---
title: "InputText"
description: "單行文字輸入，可依內建類型、規則或函式遮蔽部分文字。"
canonical_url: "https://k90325248.github.io/shuo-ui/zh-tw/components/text/input-text"
---
# InputText

> 單行文字輸入，可依內建類型、規則或函式遮蔽部分文字。

`v-model: string`。

## 用法

### 遮蔽

`mask` 為 `true` 時全部遮蔽，正整數遮蔽最後指定碼數。右側眼睛按鈕切換明碼與遮蔽，`hide-mask-toggle` 可隱藏這個按鈕；`v-model` 始終保留原始文字。

<component-example name="input-text-mask">



</component-example>

- `12345678` 搭配 `:mask="4"` 顯示 `1234••••`；不足四碼時全部遮蔽。`false`、`0`、負數與非有限數字不啟用，小數向下取整。
- 遮蔽狀態禁止複製及剪下，顯示明碼後可正常複製。
- 動態變更 `mask` 或 `hideMaskToggle` 會重設為遮蔽狀態。
- 以 `ui.base` 改變文字對齊時，局部遮蔽的顯示層跟著對齊。

### 內建遮蔽類型

`mask` 傳入類型名稱，依常見格式遮蔽。各類型的規則與字元可以[覆寫](#%E8%A6%86%E5%AF%AB%E5%85%A7%E5%BB%BA%E9%A1%9E%E5%9E%8B)。

<component-example name="input-text-mask-types">



</component-example>

<table>
<thead>
  <tr>
    <th>
      類型
    </th>
    
    <th>
      規則
    </th>
    
    <th>
      範例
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
      遮蔽末 5 碼；不足 5 碼時全部遮蔽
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
      保留前 4 碼與後 3 碼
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
      <code>
        @
      </code>
      
       前保留前 2 碼（只有 1～2 碼時保留 1 碼），<code>
        @
      </code>
      
       之後全部可見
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
      三字以上遮最後兩字，兩字以下遮最後一字；預設遮蔽字元為 <code>
        ○
      </code>
    </td>
    
    <td>
      <code>
        王小明
      </code>
      
       → <code>
        王○○
      </code>
      
      、<code>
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
      保留末 4 碼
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

### 自訂規則與函式

規則物件有兩種寫法：`{ keepStart, keepEnd }` 保留開頭與結尾的碼數，其餘遮蔽；`{ maskStart, maskEnd }` 遮蔽開頭與結尾的碼數，其餘可見，例如 `{ maskStart: 3 }` 遮前 3 碼。兩種寫法不能混用。`{}` 全部遮蔽，但不同於 `true`，以遮蔽層呈現，不改為 password。函式 `(char, index, chars) => boolean` 逐字元判斷，回傳 `true` 的字元遮蔽。

<component-example name="input-text-mask-rule">



</component-example>

- 遮蔽碼數合計超過文字長度時全部遮蔽；保留碼數合計超過文字長度時全部可見。
- 遮蔽只替換字元，不改變文字長度，游標與選取仍和原生 input 對齊。
- 規則以 Unicode code point 計數，emoji 不會被拆開；負數視為 0，小數向下取整。
- 函式拋出錯誤時整段遮蔽並警告，避免明碼外露。
- 父層每次渲染傳入新的規則物件或箭頭函式時，只要內容相同就不會重設為遮蔽狀態。
- 除了 `idNumber`，其他類型在輸入中尚未超過保留碼數時全部可見。

### 覆寫內建類型

`mask-presets` 覆寫內建類型的規則或遮蔽字元，通常寫在[全站設定](https://k90325248.github.io/shuo-ui/getting-started/theme/component-defaults)，整站統一：

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  shuoUi: {
    components: {
      inputText: {
        maskPresets: {
          idNumber: { mask: { keepStart: 1, keepEnd: 4 } }, // A•••••6789
          mobile: { mask: 3 }, // 遮蔽末 3 碼：0912345•••
          name: { char: '*' } // 規則不變，只換字元：王**
        }
      }
    }
  }
});
```

下方範例以元件的 `mask-presets` 切換幾種覆寫，效果與全站設定相同：

<component-example name="input-text-mask-presets">



</component-example>

- `mask` 取代規則：正整數遮蔽末尾指定碼數，`{ keepStart, keepEnd }` 保留前後碼數，`{ maskStart, maskEnd }` 遮蔽前後碼數。只能寫這三種，函式請直接傳給元件的 `mask`。
- `char` 取代該類型的遮蔽字元，只接受單一字元。
- 只寫 `mask` 或只寫 `char` 時，另一項沿用內建。沒有列出的類型照內建規則。
- `email` 與 `name` 的內建規則會依 `@` 位置或字數調整；覆寫 `mask` 後改為單純的前後保留。
- 元件上傳入的 `mask-presets` 依類型與全站設定合併，同一類型以元件傳入為準。
- 未知類型、`mask` 為 0 或負數、`char` 不是單一字元等無效項目會略過並警告。

### 遮蔽字元與樣式

`mask-char` 設定遮蔽字元，預設 `•`，只接受單一字元，不符時改用預設並警告。`ui.mask` 設定遮蔽層、`ui.maskChar` 設定每個遮蔽字元的樣式。兩者都可設定[全站預設](https://k90325248.github.io/shuo-ui/getting-started/theme/component-defaults)，整站統一遮罩外觀。

<component-example name="input-text-mask-char">



</component-example>

- `mask` 為 `true` 時使用原生 password，符號由瀏覽器決定，不套用 `mask-char` 與 `ui.maskChar`；需要自訂符號的全遮蔽請改用 `{}`。
- 遮蔽字元的優先順序：元件傳入的 `mask-char` > `maskPresets` 的 `char` > 全站 `maskChar` > `name` 類型的 `○` > `•`。

### 切換按鈕圖示

`reveal-icon` 是遮蔽中顯示的圖示（按下顯示明碼），`conceal-icon` 是顯示明碼時的圖示（按下恢復遮蔽）。

<component-example name="input-text-mask-icons">



</component-example>

### 外觀

沿用 `UInput` 的 `variant`、`color` 與 `highlight`。

<component-example name="input-text-variant">



</component-example>

### 圖示

沿用 `UInput` 的 `icon`；`trailing` 為 `true` 時圖示放在右側。

<component-example name="input-text-icon">



</component-example>

### 尺寸與狀態

停用時仍可切換明碼顯示；骨架期間不可操作。各狀態的共通行為見[共用參數](https://k90325248.github.io/shuo-ui/components/overview/common)。

<component-example name="input-text-states">



</component-example>

## 範例

### 搭配表單驗證

必填用 `requiredText`，格式另外以 `v.regex` 檢查。遮蔽只影響顯示，驗證與送出的都是原始文字。

<component-example name="input-text-validation">



</component-example>

### 前置圖示與遮蔽並用

`#leading` 放在左側，眼睛按鈕仍在右側，兩者可同時使用。

<component-example name="input-text-leading-mask">



</component-example>

### 清除按鈕

以 `#trailing` 放入清除按鈕。有遮蔽或載入中時，尾端優先顯示眼睛按鈕或載入圖示，見下方 [Slots](#slots)。

<component-example name="input-text-clearable">



</component-example>

### 操作原生 input

透過 template ref 的 `inputRef` 取得原生 input。

<component-example name="input-text-expose">



</component-example>

## Props

<component-props name="ShuoInputText">



</component-props>

`size`、`disabled`、`loading`、`skeleton`、`id`、`name` 的行為見[共用參數](https://k90325248.github.io/shuo-ui/components/overview/common#%E5%85%B1%E7%94%A8%E5%8F%83%E6%95%B8)。`type` 由 `mask` 決定，不開放傳入。

## Slots

<table>
<thead>
  <tr>
    <th>
      Slot
    </th>
    
    <th>
      參數
    </th>
    
    <th>
      說明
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
      前置內容；未傳時保留 <code>
        icon
      </code>
      
      、<code>
        leadingIcon
      </code>
      
      、<code>
        avatar
      </code>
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
      輸入框內的額外內容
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
      尾端內容；優先順序為「載入圖示 > 遮罩切換按鈕 > <code>
        trailing
      </code>
      
       slot」
    </td>
  </tr>
</tbody>
</table>

參數同 Nuxt UI `UInput`。

## Expose

<table>
<thead>
  <tr>
    <th>
      名稱
    </th>
    
    <th>
      型別
    </th>
    
    <th>
      說明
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
      原生 input，可直接 <code>
        focus()
      </code>
      
      、<code>
        select()
      </code>
    </td>
  </tr>
</tbody>
</table>

## 樣式

`ui` 可用 Nuxt UI `UInput` 的所有 slot，另有元件自有的 `mask`、`maskChar`，與內建樣式合併，見[單一元件的 `ui` prop](https://k90325248.github.io/shuo-ui/getting-started/theme/theming#%E5%96%AE%E4%B8%80%E5%85%83%E4%BB%B6%E7%9A%84-ui-prop)：

<table>
<thead>
  <tr>
    <th>
      Slot
    </th>
    
    <th>
      部位
    </th>
    
    <th>
      內建樣式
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
      外框（Nuxt UI）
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
      尾端內容外層（Nuxt UI）
    </td>
    
    <td>
      有遮蔽時為 <code>
        pointer-events-auto
      </code>
      
      ，讓眼睛按鈕可點擊
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        mask
      </code>
    </td>
    
    <td>
      局部遮蔽層
    </td>
    
    <td>
      無，需要時可加上例如 <code>
        opacity-80
      </code>
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        maskChar
      </code>
    </td>
    
    <td>
      每個遮蔽字元
    </td>
    
    <td>
      無，例如 <code>
        text-primary
      </code>
      
       改變遮蔽字元顏色
    </td>
  </tr>
</tbody>
</table>

`class` 在 `ui.root` 之後合併，可覆寫寬度與最小寬度（例如 `class="min-w-20"`）。

## 更新紀錄

<component-changelog name="ShuoInputText">



</component-changelog>

---

- [UInput](https://ui.nuxt.com/docs/components/input)


## Sitemap

See the full [sitemap](https://k90325248.github.io/shuo-ui/sitemap.md) for all pages.
