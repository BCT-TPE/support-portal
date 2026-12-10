# Composer

Conversation 底部的回覆框。

一行：左邊迴紋針（附件）、中間圓角輸入框、右邊圓形送出鈕。

- 輸入框 `surface-muted` 底，聚焦時白底加 `brand` 外框；隨內容長高，最多約五行。
- 沒輸入時送出鈕是淡色不可按；快捷鍵 ⌘ + Enter，寫在送出鈕的 tooltip。
- 提示文字說明對象：`Reply to dealer`、`Add an internal note`。
- 寫內部備註時，輸入框和回覆經銷商同色（灰底），只把送出鈕換成棕色；送出後的備註泡泡用 `warn-bg`，避免把備註誤送給經銷商。

使用者提供：對象（經銷商或內部）。

## 用 shadcn 實作

用 shadcn 零件組：`Input Group（Textarea）+ Button`。⌘ + Enter 送出，隨內容長高到約五行。寫內部備註時輸入框不換色，送出鈕用棕色。
