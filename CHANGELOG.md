# Changelog

新的寫在最上面。每一批寫：改了哪個畫面、行為規則、文案、還沒決定的事。

## 2026-12-15 Service BOM 補上 BRD 缺口

依據：BRD BOM 01、05、07（`brd-trace.md`），Candace 12/15「照建議改」。

- 編輯草稿時，Substitute and notes 欄可以改：
  - 停產零件：替代件料號，加選填的「When to use it」。離開欄位時檢查，錯誤寫在欄位下方：「No part found for …」「Pick a different part.」「This part is obsolete too.」；對的話顯示零件名稱。Parts 有建議替代件時，欄位下方有「Parts suggests … Use it」。
  - 其他零件：選填的 Note。
  - 替代件有錯時不能送審（「Fix the highlighted lines before sending.」），存草稿可以。
- `New BOM`（只有 BOM owner，在頁首按鈕最左邊，次要按鈕）：選還沒有 BOM 的車款（範例：Revolt Advanced 1、Talon 29 1、Escape 2 City Disc），可以從某個車款的已發布版複製零件，或從空白開始。建立後直接進 Revision A 的編輯；取消就不留下這個車款。第一版沒有比對色塊，送審的提示寫「This is the first revision of this BOM.」
- 左邊搜尋也找組件（Rear wheel、Front wheel、Drivetrain），提示改成「Model, part or component」。
- 左邊多一個生效日期下拉：Effective on any date／in the last 30 days／last 90 days／last year（跟 Documents 的 Effective 篩選同一組區間，沒有自訂區間），看的是已發布版的生效日。
- 篩選把目前打開的車款篩掉時，右邊改開第一個符合的車款。
- 頁面標題旁加車款總數（跟 Documents、Firmware 一樣，不跟搜尋和篩選變）。
- 車款沒有已發布版時，左邊清單不寫「Rev —」。
- 分組列（Rear wheel）在任何寬度左右捲時，名稱都停在左邊。
- 改動留在這個分頁（`bm-state-v1`），換頁回來還在；在 Service BOM 重新整理就回到範例資料。
- 單據頁 Triage 的 Service BOM（BOM 07）：Service BOM 核准了更新的版本後，這一列寫「Revision D was released … This claim keeps Revision C until you move it.」，右邊 `Use Revision D`。按了要選原因（The new revision has the part this claim needs／Substitute approved in the new revision／Other），之後顯示 Revision D Locked 和「Moved from Revision C.」，Activity 有紀錄。收合時的摘要也寫「Revision D released」。Service BOM 的「Claims that locked Revision X」跟著搬。
- Home 的 BOM 待辦讀同一份資料：核准後 Approver 的「BOM revisions to review」就不見，BOM owner 也只剩還沒處理的版本。
- 左下角「流程演練」（跟 Documents 同一個樣子，Candace 12/15）：Draft → In review（核准，或 Returned 退回）→ Released → 新版核准之後（Superseded，或單據改用新版）。
  - 點一步就切換成那一步的角色、打開那個狀態的版本；Draft 打開 New BOM；「單據改用新版」打開單據 TK-26-11-7C2A。
  - 「這一步」列出每個角色要做什麼，BRD 沒寫的標「延伸功能」。
  - 「各角色看得到什麼」和 8 個待決事項：Q8、Q9，加上新的 Q28–Q33（BOM owner、替代件核准、第一份 BOM、單據改用新版、多層和匯入匯出、適用範圍重疊）。

## 2026-12-15 AI 助理：回答附出處、圖、影片，點出處就到那一頁

依據：Dylan 12/14，Kevin 在意 AI 回答要有文件出處，最好直接給圖和影片。提案頁 `ai-assist-proposals.html`，Candace 12/15 選 A＋B，加上 C。

- 全站 header 的助理（`nav.js`）
  - 面板從 420px 改成 480px。
  - 新問題：客人的 Defy Advanced 3 後花鼓異音、打滑。沒有序號時 AI 先問序號，序號 G7GF06144 才回答；其他序號回「找不到，不猜」。
  - 回答改成三層（Candace 12/15 選提案頁 `ai-answer-proposals.html` 的 B）：
    - 第一層結論卡：「Known issue」、要做的事（Replace the freehub body and the bearing set.）、保固（Covered by warranty，依 SB-26-014）、兩個零件和 EU Central 可用數量（Freehub body 11、Bearing set 24，照 Parts 頁的資料；原本寫的 24 和「3 left」對不上 Parts，12/15 改掉）。上方一行灰字寫查的是哪台車。
    - 結論卡的三列可以點（Candace 12/15），右邊有箭頭：保固列打開 SB-26-014 並標出 Warranty 那一句（`docs.html?read=SB-26-014&at=1&c=w`）；零件列打開 Parts 頁的那個零件（`parts.html?part=…#…`），看各倉庫庫存。列裡的小數字照舊帶到出處。AI 不訂零件、不預留。
    - 第二層步驟：一步一行。出處改成句尾的小數字，一份文件一個號碼（1 SB-26-014、2 GD-0207、3 Service BOM），滑過顯示文件和頁碼，點了照舊帶到那一頁並標出來。圖和影片收在「Show figure and video」，點了才展開。
    - 第三層：「19 claims on R29-R hubs · 10 closed · 7 approved, 3 rejected」，Open 打開 Claims 列表只列這 19 張（數字照列表的範例資料算）；複製給客人的回覆；編號的 Sources；三個追問（點了直接問）；Was this right。
    - 原本每句後面帶外框的出處標籤、另一張零件卡拿掉了。
    - 單據頁的 Suggested fix 用同一套：結論卡一直顯示，「Show steps」展開步驟、圖和影片、Sources；沒有追問和回饋。
  - 沒有「展開」（第二輪，Candace 12/15：展開後右邊和左邊重複）。點回答裡的出處、圖、「All chapters in GD-0207」，底下的頁面就換到那份資料，面板留在右邊，對話還在，被點的出處是藍色。
    - SB-26-014、GD-0207：`docs.html?read=…&at=頁碼` 打開文件閱讀頁（代表 Vins 的閱讀器）：整份文件可以捲、左邊頁碼列、引用的那一頁標出那一句（淡藍底）、框出那張圖（藍框），上面寫「Cited by the assistant」。GD-0207 另有影片段落清單，引用的 02:14 那段標出來。
    - Service BOM：`bom.html?hl=…#defy`，要換的兩個零件那兩列很淡的藍底加細藍框，Rear wheel 那一列寫「Cited by the assistant · 2 parts」。
    - 在單據頁點出處開新分頁，審到一半的單不會被換掉；新分頁的面板帶著同一段對話。
  - 文件閱讀頁也從其他地方進得去（Candace 12/15）：Documents 列表每一份文件、每一個版本的「Open PDF」都打開閱讀頁（`docs.html?read=ID&rev=N`），在同一頁；單據頁「Related documents」開新分頁。沒帶頁碼時從第 1 頁開始，不標任何地方。
    - SB-26-014、GD-0207 有寫好的內容；其他文件依類型（Bulletin、Guide、Service manual）用標題和車款產生示意內容，是編的。
    - 標題下那一行：`GD-0241 · Guide · Rev 2` 加狀態標籤；不是現行版本時再加「Open Rev 1, in use」連結。原本上方那一行提示（含 GD-0207 的「Rev 4 was returned…」）拿掉（Candace 12/15），退回的事看右欄 Revisions。
    - 文件頁和頁碼列先顯示骨架約 0.5 秒（檔案來自文件系統），進頁和切版本都是；標題和右欄立刻顯示。
    - 右欄的 Revisions 不再有開啟圖示（點一列就切換）；Documents 列表面板保留，提示從「Open PDF」改成「Open this revision」。
    - 切換版本（右欄 Revisions、下拉選單、in use 連結）只重畫閱讀頁，不重新載入，畫面不閃、位置不跳；網址跟著換 `rev=`，瀏覽器上一頁回到前一個版本。
    - 只有用連結存放的文件（新增時選連結）沒有 PDF，維持提示。
  - 文件閱讀頁右欄（Candace 12/15）：放 Documents 列表的同一個詳細面板（這個版本的 Revisions、上傳與審核、Who can see it、What changed、Compared with、Service BOM／Claims），拿掉標題、X 和動作列；Applies to、Language 放在 Revisions 下面。點 Revisions 的一列，閱讀頁換到那個版本。經銷商只看到 Applies to、Language、Status。
    - 三欄間距都是 24px；右欄的下緣一直停在視窗底部上方 16px，往下捲時上緣停在 header 下方 16px，內容在欄內捲動。
    - 內容寬度不到 1180px（1200px 以下，或 AI 面板打開）時右欄收起，資訊回到標題下的一行，版本變成下拉選單。
  - Documents 列表（Candace 12/15）：點一列直接進文件閱讀頁（和 Claims 列表一樣進下一層），用連結存放的文件打開連結。原本的 Open PDF 改成側欄圖示「Details」，點了在列表右邊打開原本的詳細面板；經銷商沒有這顆。
  - 文件閱讀頁（1201px 以上）只有中間的文件頁面會捲動，標題、頁碼列、右欄固定不動。右欄底部有和列表面板一樣的動作列（Approve and publish、Return、Withdraw…），按了右欄跟著更新。
  - 閱讀頁的卡片（頁碼列、文件頁、右欄）圓角統一 radius-lg；文件頁內距縮成 20／24px，頁與頁之間 16px，最後一段下面不再多留空。
  - 面板照 Service Management 的 Conversation 面板（Candace 12/15）：1201px 以上是圓角卡片，header 下方 16px、右邊 28px、離底部 16px，頁面往左縮讓出位置；771–1200 是整個高度的抽屜加遮罩，點遮罩關閉。
  - 面板旁邊的背景和左邊一樣（白色漸層、點點延伸到面板後面）：頁面各區塊維持全寬，只把內容往左讓出 508px。
  - 新訊息通知在面板上面，不會被蓋住。
  - 1200px 以下點出處，換頁後面板不自動打開，免得蓋住被標出來的地方。
  - 手機：點出處直接換頁，面板不跟著打開，按 AI 圖示回到同一段對話。
  - Dealer 不出現這題（GD-0207 只給內部）。
- 單據頁（`ticket.html`）：Rear hub R29-R 在可以審核時，項目標題下方多一張「Suggested fix」。只有結論，「Show steps, figures and video」展開；出處開新分頁到那份資料；「Ask a follow-up」打開面板，已經帶入這張單。
- 範例內容是編的：步驟、扭力 15 N·m、庫存、頁碼、影片時間。圖用零件照片，影片是佔位。
- AI 的圖示換成 Gina 的 Thought（`assets/ai-thought.webp`，來自 gina-ui 的 `gina-thought-96.webp`）：header 按鈕、手機選單、面板標題、單據頁的 Suggested fix。原本的星星圖示不再使用。
- 拿掉面板底部的「Prototype: answers are scripted from the sample data.」。
- 輸入列：「Ask」改成藍色圓形的向上箭頭按鈕；左邊多一個麥克風按鈕，點了沒有作用（之後的語音輸入）。
- 提示文字改短成「Ask about a part or a document」，390 寬一行放得下。
- header 的 AI 按鈕拿掉外框和底色，只留 Thought 圖（34px）；滑過才出現淺藍圓底。
- 麥克風和送出按鈕移進輸入框裡；送出按鈕縮成 32px，箭頭 16px。外框和聚焦的藍框畫在整個輸入框上，打多行時輸入框往上長，按鈕留在右下。
- 拿掉面板標題旁的「Read only」標籤：開場句已經寫「I cannot change anything」，標籤看起來像權限狀態，不好懂。
- header 的 AI、鈴鐺、W45、頭像統一 34px。
- 助理面板打開時（1201px 以上，Candace 12/15）：
  - Claims、Documents、Firmware、Service BOM、Admin、Parts 的表格在卡片裡左右捲，表頭停在表格上方，不再超出卡片跑到面板旁邊。全站 12 個畫面 × 4 個角色 × 1440／1280／1201 檢查過。
  - Claims 列表照 Conversation 面板打開時的排法：工具列換行、第一欄和最後一欄固定。
  - 其他表格左右捲時，第一欄固定不動（Documents 的 Document、Firmware 的 Release、Service BOM 的 Service part、Parts 的 Warehouse），其他欄從它底下捲過；Service BOM 的分組名稱（Rear wheel）也停在左邊。
  - Parts 的 Substitute 名稱太長時用「…」。
  - 文件閱讀頁從 AI 出處進來（面板已經開著）時，頁面也會讓出面板的位置；原本文件跑到面板底下。
  - Messages 選單、提示在面板上面。
- Home 的 Service BOM 待辦（12/15）：
  - BOM owner 的待辦和 Service BOM 頁一致：拿掉 Trance X 29 Revision F（頁面上是 Released），TCR 退回原因改成和頁面同一句。
  - Approver 多一張「BOM revisions to review」（BRD BOM 04）。
  - 每一列點了直接開那一版（`bom.html?rev=B#tcr`）。
- 「New message on …」通知卡先不自己跳出來（Candace 12/15）。8 個頁面都只關掉計時，程式留著，搜尋 `Put back: setTimeout(notify, 8000)` 可以恢復。
- 被引用的地方一律很淡的藍底（`--surface-selected`）加 1px 細藍框（`--brand-line-soft`），不用淡黃（Candace 12/15 兩次）。文件閱讀頁的句子、步驟（編號也框在裡面）、圖、影片章節，Service BOM 的零件列，以及「Cited by the assistant」標籤，都是同一個樣子。
- 回答很長時，從你的問題開始顯示，不再把上面的字切一半；換頁回來從被點的那一步開始。面板上緣的字淡出，不是硬切。
- 送出按鈕再縮成 28px、箭頭 14px，拿掉陰影，和麥克風看起來一樣份量。
- 影片的播放鍵往下移，放在段落標籤下方空間的正中間；文件閱讀頁的影片也一樣。
- 開場句縮短成「Ask about parts, documents or claims you can access. I show my sources and can’t change anything.」
- 重新整理頁面就清空對話，回到第一句說明；換頁、點出處對話還在。不另外放 New chat 按鈕（Candace 12/15）。
- AI 問序號時，輸入框的提示文字變成範例序號 `G7GF06144`，按 Tab 就填入；回答後恢復原本的提示。
- 還沒決定：Vins 能不能給頁碼、圖的位置、影片段落（原型照理想狀態做）。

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
