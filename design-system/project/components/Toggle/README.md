# Toggle

開關、確認框和 Accept / Reject 的決定按鈕。

開關用在是否類的設定（Dealer requests replacement）。確認框是整塊可點的 checkbox 卡，勾選後淺藍底。決定按鈕只有 Accept 和 Reject 兩個，選中後分別變綠和紅。

- 勾選框 16px，`accent-color` 用 `brand`。
- 替代零件的相容確認是必勾，沒勾列在 `Still needed`。

使用者提供：文字、目前狀態。

必填的勾選確認（例如 `I confirm the applicant details are correct`）不加外框：主句一般內文顏色、字重 500，後面紅色星號，補充說明在下方灰色小字。沒勾就送出時主句變紅，位置不動。

## 用 shadcn 實作

直接用 shadcn：`Switch`。標籤在左、開關在右，整列可點。
