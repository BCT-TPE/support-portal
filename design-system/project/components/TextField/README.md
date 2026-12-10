# TextField

輸入框、搜尋框和多行文字，含標籤、字數和提示。

標籤在上方、13px 粗體；必填加紅色星號。右側放字數 `0/200`。輸入框 38px，`radius-md`，焦點是 `brand` 邊框加 `shadow-focus`。

- 搜尋框全站同一個：36px 高、6px 圓角、14px，左邊放大鏡，有字時右邊出現清除 ×，清除後焦點回到框內。選單裡的搜尋框 34px。
- 查不到時，框下方一行紅字 `No part found for "fff".`。
- 最小字數的提示放在框下方，達到後變綠並打勾；送出時沒達到變紅。
- 錯誤訊息用紅字，寫怎麼修正（`Select a problem type.`）。

使用者提供：標籤、placeholder、字數上限、提示文字。

並排的兩個輸入框要等高（38px）。多行文字框全站固定 88px（約四行），不能拉高，內容在框裡捲；唯一例外是 Conversation 的回覆框，打字時自動長高到約六行。並排的多行欄位標籤列等高，框和字數左右切齊。

選填欄位的 placeholder 寫成祈使句，句尾加 `(optional)`：`Explain the decision to the dealer (optional)`、`Add a note to identify this claim (optional)`。不用 `e.g.` 開頭。

數字欄位（金額、數量）只收數字：打錯時紅框，下方紅字 `Numbers only.`，錯的值不存。全站同一個規則。

可以改的數值（價格）平常不顯示成輸入框：文字下方灰色虛線、右邊藍色鉛筆，點了才變輸入框。

## 用 shadcn 實作

直接用 shadcn：`Field + Input／Textarea／Input Group`。高 38px、`rounded-md`。搜尋框用 Input Group：左邊放大鏡，有字才出現清除鈕，清除後焦點回到框內。必填星號自己加在 `FieldLabel` 裡。
