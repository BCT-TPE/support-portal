# ConfirmDialog

送出前的確認彈窗：列出這次會發生什麼，讓使用者確認或回去改。

用在單據頁的 `Confirm Decisions`。標題是 `Confirm decisions`，不寫 `Send to ERP`：全部拒絕時什麼都不會送，標題仍然成立。按下主要按鈕後停在原頁，跳出這個彈窗；按主要按鈕（`Submit 2 items` 或 `Submit Claim`）才真的送出，按 `Cancel`、× 或 Esc 回到原頁，焦點回到原本的按鈕。

- 2026-11-19 起可以分批送出（partial submit）。不用 Accept、Reject 分組，改成一張品項清單，分兩區：
  - `Ready to submit`：判定完成的品項，預設勾選。表頭最左邊的勾選框是全選。
  - `Not ready`：還沒完成的品項，勾選框停用。不列出缺什麼（11-19 拿掉紅字），按 `Edit` 去補。
- 每一列的品項序號壓在縮圖左上角：16px 深色方塊，和底部列縮圖的編號同一個樣式；不用灰色方底，才不會和標題旁的總數搞混（2026-11-24）。
- 縮圖 56px 正方形，點了不放大；要看照片按 `Edit` 回到那一項。
- 欄位：勾選框、Item、Decision（`Accepted`／`Rejected` 標籤）、ERP、Amount、`Edit`。
  - ERP（原本叫 Creates in ERP）：這個品項送出後會建立的 ERP 單，一種一個小標籤：`Replacement`、`Credit note`、`Debit note`。經銷商要補差額是 Debit note；退錢給經銷商（Credit、Labor refund、Shipping refund）是 Credit note。沒有 ERP 單寫 `—`。還沒確認的 order type 用虛線框加 `(TBC)`（目前是 Repair）。
  - Amount：數字在上，下方小字說是什麼（`Dealer pays`、`Credit total`）；0 或沒有金額時留空。
- 會建立 ERP 單的品項排前面，沒有 ERP 單的排後面。
- 之前已經送出的品項不再列出，最上面一行灰底說明：`2 items were submitted earlier: … Submitted items can't be changed.`
- 底部列左邊寫 `Submitted items can't be changed.`，右邊 `Cancel` 和主要按鈕。主要按鈕跟著勾選數變：`Submit 2 items`；勾的是剩下的全部時寫 `Submit Claim`；一個都沒勾時停用，寫 `Select items to submit`。
- 送出後：
  - 部分送出：彈窗關閉，白底綠勾勾的 Toast 寫 `2 items submitted.`。送出的品項變成唯讀，標籤 `Submitted`，品項下方多一塊 ERP（Order type、ERP ID、Sync status、Sync time；剛送出時是 Pending，ERP 回覆後變 Succeeded 並帶出 ERP ID 和時間）。Overview 的 Status 直接寫 `Submitted`（2026-11-24 起不經過 `Submitting`）。整張單留在 Verification。
  - 最後一批：整張單直接進 Follow-Up & Close，Toast 寫 `Claim submitted.`。
  - 送出後不能撤回或修改。ERP 同步由中台處理，失敗只有 IT 能修：Overview 的 Status 寫實心紅 `Sync failed`，標題的灰色圓底總數後面接紅字 `· 1 sync failed`；`ERP details` 裡那張單右上角寫紅色 `Failed`（和 `Succeeded`、`Pending` 同一個位置，不再寫一次 Sync failed），欄位寫 `Last try`，下面一行紅字 `IT has been notified. It updates by itself once it syncs.`，不加底色。不放 Retry 或任何按鈕。
- 送出當下失敗（網路、伺服器）（2026-11-24）：彈窗不關、勾選保留；底部列左邊的 `Submitted items can't be changed.` 換成紅字 `Couldn't submit. Check your connection and try again.`（前面加圓形驚嘆號，不加底色），主要按鈕改成 `Retry`，焦點回到按鈕。不用 Toast：Toast 會自己消失、離按鈕遠，而且會多一顆做同一件事的按鈕。重送成功後和一般送出一樣。
- 勾選時彈窗不重新播放開啟動態，清單的捲動位置和焦點保持不變。
- 770px 以下不顯示表頭，只留 `Select all`；每個值前面加欄名。
- `Edit` 關掉彈窗並打開該品項，每一列都有。
- 確認按鈕的詞和建單送出一樣用 `Submit`。

使用者提供：每個品項的判定、會建立的 ERP 單、金額、還缺什麼。

結案也用小確認框（2026-11-19）：標題 `Close this claim?`，內容寫這次會記錄的後續處理和 `A closed claim can't be reopened.`，按鈕 `Cancel`（打開時的焦點）和 `Close Claim`。

刪除草稿也用這個彈窗：標題 `Delete draft?`，一句話說會刪掉什麼而且不能復原，按鈕是 `Cancel` 和紅底的 `Delete draft`。按鈕寫動作本身，不用 Keep／Discard。

ConfirmDialog 的出貨列：價格被改過時，列下方用小字寫 `Replacement price adjusted · <原因>`、`Claimed part price adjusted · <原因>`。

## 用 shadcn 實作

直接用 shadcn：`Dialog`。用 Sticky Footer 排法。Esc、× 和 `Cancel` 都是取消，關閉後焦點回到觸發的按鈕。確認按鈕用 `default`。
