# ReturnedParts

Follow-up & close 的 `Returned parts`：Upfront repl. 的品項，Giant 先寄出換件，經銷商把壞件寄回來後在這裡處理。單據頁 `#tk-up`。

- 只列「Replacement 被接受、Disposition 是 Upfront repl.」的品項。沒有這種品項時整區不顯示。
- 標題 16px（`text-lg`）、600；品項頁的 `Returned part` 和 Follow-up 的 `Returned parts` 同樣大小（2026-12-07 統一）。標題後灰色圓底數量（和其他標題的數量一樣，不是 CountBadge），旁邊 (i) 說明圖示（22px，滑過或聚焦顯示深色 Tooltip，2026-12-08 照原型），標題下不放說明句。
- 每列一張卡（`line` 外框、`radius-lg`）：零件圖示、名稱、料號；右邊是目前這一步。
- 流程：`Confirm delivered`（白底次要按鈕 40px）→ `Accept`（發 Credit note，Toast 告知單號）或 `Reject`（不發）→ 顯示結果 tag。Accept 在前、Reject 在後，樣子和 Decision 一樣（38px、`radius-md`、前面打勾和叉的圖示）。
- 還有沒處理的列時，`Close Claim` 擋下並用 Toast 提示。
- 窄版：動作換到名稱下方，靠左。

還沒決定：Accept 會馬上發 Credit note，要不要加確認框。範例單 `TK-26-10-9A95`、Credit note 號碼是原型編的。
