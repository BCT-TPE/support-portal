# Tag

狀態標籤：Accepted、Rejected、Incomplete、Open claim。

只放狀態，不放可點的東西。18px 高、`radius-pill`、12px 字、字重 600，不加打勾或其他圖示。

- 綠 `ready`：Accepted、Completed、Ready、In stock。
- 紅 `rej`：Rejected、Rejected, not covered。
- 黃 `prog`：需要核准、Open claim 這類要注意的事。Overview 的 Status 不再用 `Submitting`，送出後直接是 `Submitted`（2026-11-24）。
- 深色 `sent`：`Submitted`，已送出、不能再改。底部縮圖、Overview 的 Status 用同一個詞。
- 實心紅 `fail`：Overview 的 `Sync failed`，送出後 ERP 同步失敗。和 `sent` 一樣是實心，才看得出是 Status 的另一種結果；不放按鈕，只有 IT 能處理（2026-11-24）。
- 藍 `need`：還沒處理（Incomplete、`4 needed`、Available after…）。
- 灰 `muted`：中性資訊（Optional）。
- 白底細框 `plain`：屬性標示而非狀態（Alternative、Dealer、Internal note）。Select replacement 的來源 tag（`Dealer requested`、`Alternative`、`Manual part`）也是這一種，圓角改 4px，放在零件名稱上方。

同一個狀態在所有地方用同一個顏色：Verdict 表格、品項縮圖下的狀態條、品項標題都一樣。

使用者提供：文字和類型。

保留狀態：被暫時擋住的項目用黃色，文字以 `On hold · ` 開頭再接原因（`On hold · Needs approval`、`On hold · Waiting for returned part`）。

`Adjusted`：價格被改過時，在原本顯示價格的地方加這個黃色標籤。

`Shared by all parts`：淺藍底的小標示，放在區塊標題後面，表示這一組資料是整張單共用的。它是說明，不是狀態。

同一列已經有 `On hold` 狀態標籤時，下方的說明區塊不再重複 `On hold`。

## 用 shadcn 實作

直接用 shadcn：`Badge`。自訂五個 variant：`ok`、`warn`、`danger`、`pending`、`outline`。高 18px、字 12px、字重 600，不放圖示。


## 例外（2026-11-26）

- 單據頁品項標題上的 `Open claim TK-…`：白底、細灰框、6px 圓角、22px 高、13px 字、左邊黃色警示圖示，帶單號。它是可以辨識的提醒，不是狀態標籤，所以不套一般 Tag 的 18px 膠囊。`spec-check.json` 有對應的規則。
