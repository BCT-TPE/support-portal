# Changelog

新的寫在最上面。每一批寫：改了哪個畫面、行為規則、文案、還沒決定的事。

## 2026-12-10 Claims 同步 Service Management 最新版

Portal 的 Claims 是 11/19 從 Service Management 複製的。這次把 Service Management 之後的五批改動（第十二到第十六批，到 12/10 的 QIR）合併進來，Portal 自己加的功能保留。Service Management 每一批的細節見它自己的 CHANGELOG。

### 從 Service Management 帶進來的
- **列表**
  - 拿掉 Action & Execution 階段，統計卡片剩三個。
  - 拿掉 Deadline 欄。新增 Handled by 欄。Customer 第二行是客戶號碼和國碼，RMA number 下方標示來源 Portal 或 TEL。
  - 欄寬可以拖拉、欄位可以換位置。
  - 點對話圖示，在列表右側打開 Conversation 面板，不換頁。
  - 等退回零件的單，Phase 下方顯示 `N parts to be returned`，可以展開。Phase 篩選多了 `Waiting for returned parts`。
  - QIR：RMA number 下方顯示 `N QIRs`，表頭多了 QIR 篩選，搜尋找得到 QIR number。
- **Create Claim**
  - 標題列右邊多了必填的 Store。
  - 找到車或零件後，Search 改成白底按鈕。
  - 這台車已經有草稿時會提示。
- **單據頁**
  - Overview 表格和 ERP details。
  - Repair 的 Material fee、Service item、Tracking reference。
  - Upfront replacement 和退回零件的確認。
  - 每個項目可以建 QIR，送出後用 View QIR 查看。
  - Follow-up 拿掉 QIR 和 RTV 的勾選卡片。

### Portal 自己的調整
- **Handled by** 改成顯示這張單的負責人，和單據頁的 Owner、Triage 同一份資料。原本 Phase 下方的負責人那一行拿掉，免得同一列出現兩個不同的人。
- **Dealer 建單不選 Store**：Dealer 就是那家店，看不到 Store 按鈕，按 Start Claim 也不會被擋。
- **Return overdue** 從 Deadline 欄移到 Phase 下方，因為 Deadline 欄拿掉了。
- 保留：角色切換、Triage、Owner、Related documents、BOM 連結、從文件面板帶進來的 claim 清單。

### 設計系統
- 更新到 Service Management V32（QIR）。README 最前面加「Support Portal 補充：Claims」，寫上面三條。

### 還沒決定
- Action & Execution 拿掉後，BRD 的 Approved、In fulfillment 狀態在原型裡對應哪裡。
- Dealer 的列表還是看得到所有店的單（同步前就是這樣）。
- Start Claim 還是開到 Parts 頁，建單表單打不開（同步前就是這樣）。

## 2026-12-10 Documents 整理

### 畫面
- **列表**
  - 拿掉類型分頁（All／Service manuals／Guides／Bulletins）。Type 改成表頭篩選，可多選。
  - 總數移到頁面標題後面（`Documents 22`）。
- **工具列**
  - 左邊：搜尋框，placeholder 照 Service Management 改成 `Search documents`，加上 Owner 下拉。
  - 右邊：待處理按鈕，Content owner 另有 `Upload document`。
  - 770px 以下改成上下排列。
- **待處理按鈕**：`N need your review · Show` 改成按鈕 `Needs your review`（Approver）／`Returned to you`（Content owner），後面加藍色數字。按下只列出要處理的文件，再按一次或按 Clear 回到全部。
- **Owner 下拉**
  - 可以多選。
  - Content owner 自己的名字排第一個，標 `(you)`。
  - Dealer 不顯示。
- **文件列**
  - 左邊依序是圖釘、灰底類型圖示：書、扳手、大聲公。大聲公用 Master Icons 的 megaphone。
  - 藍點放在類型圖示的右上角。
- **Revision 欄**
  - 置中，左右內距 24px。
  - 30 天內發布的版本在 `Rev N` 下方加 `New`／`Updated` 小標籤：白底細框、4px 圓角，不用膠囊。
- **結果列**：Documents、Firmware、Admin 都改成和 Claims 一樣（13px `ink-body`，`Clear` 藍色粗體、沒有底線）。
- **面板**
  - Compared with 的欄位名改成 12px 600 深色，`舊值 → 新值` 放得下時同一行。
  - Claims 清單的店名欄寬依最長的店名算，單號字重改 400。
- **流程演練**
  - 步驟文字跟著新的工具列更新。
  - 加了 Q27「New／Updated 和 Pin 要保留嗎？」。
  - 膠囊右邊加 ×，可以整個藏起來截圖；重新整理或按 G 叫回來。
- **Firmware**：同一套工具列、待處理按鈕和 placeholder（`Search firmware`），沒有 Owner。

### 行為規則
- **藍點**
  - Approver、Content owner：有事要處理。
  - 其他角色：30 天內發布、還沒打開過。
  - 打開面板或 PDF 就消失；重新整理頁面會回來（示範用）。
- **圖釘**
  - 釘了的文件排最上面，最新釘的在最上。
  - 沒有上限、沒有 Toast。
  - 重新整理後還在。
- **Dealer**：點整列不會有反應，只有開啟 PDF 圖示會開檔。
- **訊息提示卡**：「Get notified of new messages」不再自動出現（8 頁一起改）。程式還在，要加回只要取消註解一行。

### 整理
- 原型資料夾裡 28 張測試截圖（沒有頁面用到）移到 `../_archive/test-screens-1209/`。
- 新增 `design-system/`：從 Service Management 設計系統複製，最前面加「Support Portal 補充：Documents」。
- 新增 `review/`：review-prototype 的檢查結果，`review/report.html` 可以直接打開。

### 還沒決定
- `review/divergences.json` 的 5 項，都是和 Service Management 設計系統不一樣的地方：
  - 面板打開時有兩個藍色主要按鈕。
  - 待處理按鈕是灰框，不是藍框。
  - 標題數量是 13px／26px，不是 12px／20px。
  - New／Updated 標籤 19px 高，不是 18px。
  - Owner 下拉沒有 ✕ 清除。
- New／Updated 要不要搬到文件編號右邊（討論過，還沒改）。
- 流程演練膠囊的 × 縮小、收進同一顆膠囊；按鈕名稱維持「流程演練」或改英文。
- Q25、Q26、Q27 要問 Giant。
- Claims 清單 TK-26-10-2484 的店家欄是消費者名字 Tom Becker。
