# AmountsTable

一個品項的費用和合計。Replacement 的兩個價格（Claimed part price、Replacement price）在 OptionCard 選中卡片的價錢列裡，這張表只放費用項目和合計。

- 費用項目：Labor refund、Shipping refund、Shipping expense，只有 Accept 時出現。每項是勾選框、說明圖示和金額；沒勾時金額停用。
- Credit 的金額欄位在 Cost elements 右邊，改了一樣要填 `Adjustment reason`。
- 表尾是合計：Credit 顯示 `Credit total`。
- 金額欄位只收數字，打錯時紅框加 `Numbers only.`，錯的值不存，合計不會變成 0。
- 同一張卡片裡的金額右緣切齊。幣別寫在區塊標題右側，儲存格只放數字。

使用者提供：費用項目、是否 Accept、合計。

## 用 shadcn 實作

用 shadcn 零件組：`Table + Input Group + Checkbox + Select`。費用項目一列是 `Checkbox`、說明圖示（`Tooltip`）和 `Input Group`（不加幣別，幣別只寫在區塊標題），沒勾時停用。金額欄位只收數字，錯誤用 `Field` 的錯誤訊息 `Numbers only.`。
