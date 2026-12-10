# Support Portal 設計系統

這份是 Giant Support Portal 提案原型（`prototype/`）的設計系統。底子是 Service Management 的設計系統，2026-12-10 從 `Service Management/design-system/project/` 複製過來（拿掉備份檔），同一天再更新到 Service Management V32（QIR）。規則一樣時以 Service Management 為準；Portal 新加或不一樣的，寫在下面「Support Portal 補充」，比後面的通則優先。Service Management 那份不改。

注意：Portal 頁面載入的是 `prototype/tokens.css`。它比這裡的 `tokens.css` 多幾個 token（`focus`、`gutter`、`danger-hover`、`overlay-*`、`leading-*`），值相同的部分照這裡。

## Support Portal 補充：Claims（2026-12-10）

Claims 列表（`index.html`）和單據頁（`ticket.html`）照 Service Management 最新版（第十六批 QIR，12/10），Portal 自己的部分保留：角色、Triage、Owner、Related documents、BOM 連結、從文件面板帶進來的 claim 清單（`?ids=`）。不一樣的地方只有下面三條：

- **Handled by**：顯示這張單的負責人，和單據頁標題列的 Owner、Triage 同一份資料（`owners.js`）。還沒有負責人寫灰字 `Unassigned`。Phase 欄下方不再另外列負責人。
- **Create Claim 的 Store**：Dealer 建的單就是自己店的，所以 Dealer 看不到 Store 按鈕，也不會被要求選；其他角色照 Service Management，必填。
- **Return overdue**：零件逾期沒寄回的單，在 Phase 下方紅字 `Return overdue`（12px 600 `danger`），和 `N parts to be returned` 同一個位置；滑過顯示應寄回的日期。

## Support Portal 補充：Documents（2026-12-10）

### 頁面標題和工具列

- 頁面標題後面放灰色圓底總數（`Documents 22`）：`radius-pill`、`line-row` 底、`ink-muted` 字、13px（`text-sm`）600、高 26px、左距 12px。總數是這個角色看得到的全部，不跟著搜尋或篩選變。和 Service Management 卡片標題的 12px／20px 不同，見 `review/divergences.json`，還沒決定。
- 工具列一排：左邊搜尋框（最寬 340px，placeholder 照 SM 寫 `Search documents`）、Owner 下拉；右邊（`margin-left:auto`）依序是待處理按鈕、Content owner 的 `Upload document`。全部 36px 高，間距 12px。
- 770px 以下：搜尋框自己一行，Owner 下一行，右邊那組再下一行並可換行。
- 篩選都放在它管的那一欄表頭（Status、Type、Applies to、Language、Effective），可多選，滑桿圖示。表格沒有的欄位（Owner）才放在搜尋框旁邊。
- Firmware 用同一套工具列，只是沒有 Owner 下拉，placeholder 是 `Search firmware`。

### 待處理按鈕（`.sp-nb`，pages.css）

- 這個角色要處理的工作：Approver 是 `Needs your review`，Content owner 是 `Returned to you`，後面接藍底白字數字（20px 高、12px 700、`radius-pill`）。數字是 0 時整顆不顯示。
- 平常白底、`line` 灰框、`ink` 字 600；按下是篩選開著：`surface-active` 底、`brand` 框、`brand-text` 字，`aria-pressed="true"`。再按一次或按結果列的 `Clear` 關掉。
- 和 CountBadge 的 Conversation 按鈕（藍框）不同，見 `review/divergences.json`，還沒決定。

### 結果列（`.sp-res`，pages.css）

- 有搜尋、篩選或按了待處理按鈕時，表格上方一行：13px `ink-body`，`N documents match “q” and the filters`，後面 12px 間距接 `Clear`（600、`brand-text`、平常沒有底線，hover 才有）。和 Claims 列表同一個樣子。文字左緣和搜尋框切齊。

### Owner 下拉

- 工具列下拉（36px、`radius-sm`、176px 寬），多選勾選框選單：第一項 `All owners`，下面每人附筆數。按鈕顯示選中的名字，兩個以上寫 `2 owners`。
- Content owner 看到自己的名字排在 `All owners` 下面第一個，後面加 ` (you)`；其他人照字母排。Dealer 不顯示這個下拉。

### 文件列

- 每列最左邊：圖釘（置頂，延伸功能），再來是 32px 灰底類型圖示（`surface-muted` 底、`radius-sm`、16px 灰色線條圖示）：Service manual 書、Guide 扳手、Bulletin 大聲公（Master Icons `megaphone`，ISC 授權）。
- 藍點（7px `brand`，`surface-muted` 外環）放在類型圖示裡的右上角：Approver／Content owner 是「有事要處理」，其他角色是「30 天內發布、還沒打開過」。打開面板或 PDF 就消失。
- 圖釘：沒釘是灰色空心，釘了是實心；釘了的列排最上面（最新釘的在上），最後一列下面 2px 分隔線。沒有上限、沒有 Toast。
- Revision 欄置中，左右內距 24px。30 天內發布的版本在 `Rev N` 下方放小標籤 `New`（Rev 1）或 `Updated`：白底 `line` 細框、`radius-xs` 4px、12px 600 `ink-body`，和 Tag 的 plain 來源 tag 同一種，刻意不用膠囊，才不會和 Status 欄混在一起。
- Document 欄右邊內距 16px，開啟 PDF 圖示到 Revision 標籤約 40px，標籤到 Status 約 36px。
- Dealer 的列不能點（沒有 hover 底色、游標是箭頭），只有開啟 PDF 圖示會開檔。

### 文件面板

- 右側面板 440px，順序固定：標題列（名稱、`編號 · 類型`、右邊 Owner）、Revisions、Uploaded／Reviewed、Who can see it、What changed、Compared with Rev N、Service BOM／Claims。所有動作在面板底部固定列。
- Compared with：外框卡片，每個改過的欄位一格：欄位名 12px 600 `ink`，下面 `舊值 → 新值`（舊值 `ink-muted`、新值 `ink`），放得下時同一行。沒改的欄位不列。
- Service BOM／Claims：兩個都有時用底線分頁加灰色圓底數字；超過 5 筆出現搜尋框；Claims 先列 20 筆。Claims 每列左邊單號（400），右邊 store 圖示加店名，欄寬依該清單最長的店名算（最寬 160px），店名到箭頭 12px。

### 流程演練（原型專用，不是產品）

- 左下角深色膠囊 `Prototype 流程演練`，打開是說明卡片。膠囊右邊 36px 深色圓形 ×：按了整個藏起來，重新整理或按 G 叫回來，不記住。只給截圖和展示用。

## Service Management 原文

Giant Service Management 的保固單據介面：列表、建單三步驟、單據頁。這份是給接手的人和 agent 用的規則，直接點名 token 和元件。原型在 `warranty-claim/` 資料夾，每一頁都是獨立 HTML。

## 內容原則

- 介面文字是英文，Title Case 只用在按鈕和導覽（`Create Claim`、`Review Claim`、`Submit Claim`）；句子和說明用一般大小寫（`Please complete all required fields.`）。
- 名稱跟著 Giant 現有系統：`Warranty Claim`、`Service BOM`、三個階段 `Verification & Judgement`、`Follow-Up & Close`、`Closed`。`Action & Execution` 在 2026-11-19 拿掉：送出後直接進 Follow-Up & Close，ERP 的處理不再是一個階段。
- 建立的動作和列表用 Claim（`Create Claim`、`All claims`），單號叫 `RMA number`。同一個東西全站只有一個叫法。
- 說明文字講清楚接下來會發生什麼，不道歉也不含糊：`The claim for TCR Advanced 2 and everything filled in will be deleted. This can't be undone.`
- 必填用紅色星號（`danger`）。不把主要按鈕停用：按下去帶到缺的欄位並標紅，上方中間的 Toast 一句話說還差什麼。
- 數量放在標題後面，全站同一種灰色圓底數字：標題（`Parts 2`、`Product 20`、`Existing claims on G7GF06144 9`）、分頁（`All claims 128`）、篩選按鈕都一樣。分頁的數字是總數，不跟著篩選變。鈴鐺的藍色未讀數（CountBadge）是另一種，不變。
- 金額和數量欄位只收數字：打錯時紅框加 `Numbers only.`，錯的值不存。
- 說明文字一行放不下先改短；名稱、料號這類資料被截斷時用 `…`，滑過或聚焦顯示全文（Tooltip）。
- 不用 emoji，不用驚嘆號。

## 色彩

- 頁面底是 `page`，所有內容放在 `surface` 的卡片上，卡片用 `line-card` 外框加 `shadow-card`。
- 文字只有四階：`ink` 標題、`ink-body` 內文、`ink-muted` 說明、`ink-faint` placeholder。數值和關鍵欄位用 `ink-strong`。
- 藍色 `brand` 只給可以點的東西：主要按鈕、連結、焦點、目前步驟、選中的控制項。淺藍 `surface-active` 表示「選中」或「正在編輯」，上面的文字用 `brand-text`，對比 7.3:1。
- 狀態色各一組底色和文字：綠 `ok-bg` / `ok-text`（Accepted、Completed、有庫存）、紅 `danger-bg` / `danger`（Rejected）、黃 `warn-bg` / `warn-text`（需要核准、Open claim、內部備註）、藍 `surface-active` / `brand-text`（Incomplete、還沒處理）。同一個狀態在表格、縮圖狀態條、標題都用同一色。紅色另外用在必填星號、錯誤和 Remove。沒庫存用空心圓點（`ink-icon-muted` 描邊），不用紅色。
- 三個階段各有一個點：`phase-verification`、`phase-followup`、`phase-closed`，7px 圓點放在文字左邊，列表頁和單據頁都一樣。（`phase-action` 隨 Action & Execution 在 2026-11-24 刪除）
- 焦點：邊框 `brand` 加 `shadow-focus`，所有輸入框、下拉、搜尋框相同。
- 背景點陣：16px 網格的 1px 圓點 `dot`，放在列表頁標題列右側，靠近表格最清楚、往 header 方向淡出，到表格上緣結束。單據頁不放點陣。頁面頂部 244px 有 `page-wash` 到 `page` 的直向漸層。

## 字體

- 英文 Manrope，中文 Noto Sans TC，都從 Google Fonts 載入；fallback 是 -apple-system 和 PingFang TC。號碼需要逐字核對時用 `mono-id`。
- 字級只有七個 token，不用半號字（2026-11-16 定案，提案頁 `warranty-claim/type-scale-proposals.html` 的 A 方案）：
  - `--text-xs` 12px：tag、數字圓底、來源 tag、提示和錯誤小字。
  - `--text-sm` 13px：表頭、欄位標籤、料號和時間這類第二行資訊、tooltip。
  - `--text-md` 14px：內文、表格內容、按鈕、輸入框。
  - `--text-lg` 16px：卡片標題、區塊標題。
  - `--text-xl` 20px：彈窗標題。
  - `--text-2xl` 28px：頁面標題。
  - `--text-display` 48px：列表頁統計卡片的大數字。
- 寫 CSS 時一律用 `var(--text-…)`，不要寫數字。行高寫在 tokens.json 的字級表（lineHeight），沒有另外的 `--leading-…` 變數（2026-11-26 刪掉，沒有頁面用到）。
- weight 只用 400、500、600；大數字 `stat` 用 300。700 只用在未讀數字和金額總計（Dealer pays、Credit total、Total ticket price）。
- 頁面要載入 `tokens.css`；顏色、圓角、陰影也要用 token。用 skill 的 `check-tokens.cjs` 檢查。
- 半透明的顏色用 `color-mix(in srgb, var(--token) N%, transparent)`，保留原本的透明度，不要另外寫 rgba。
- 圓角只用 `radius-xs` 4、`radius-sm` 6、`radius-md` 8、`radius-lg` 12、`radius-sheet` 16、`radius-pill`、`radius-round`。數字圓底和階段膠囊用 `radius-pill`。
- 陰影只用 `shadow-card`、`shadow-menu`、`shadow-dialog`、`shadow-segment`、`shadow-hairline`、`shadow-bar`，焦點用 `shadow-focus`（錯誤 `shadow-focus-danger`、黃色 `shadow-focus-warn`）。tab 底線、內框、左邊色條這類用 box-shadow 畫的線條，形狀照寫，顏色用 token。
- 零件名稱可以很長，一律允許換行（`overflow-wrap: anywhere`），表格裡最多兩行。
- 全大寫只有 `eyebrow` 一種，放在品項卡的唯讀小標。

## 間距與版面

- 桌機內容最大 1384px，左右 28px；1920 寬時置中。三個建單步驟共用這個外框，換頁時標題不會跳。
- 卡片內距：標題列 20px 左右、14px 上下；內容區 16px 上下、20px 左右。卡片之間 16px。
- 表格儲存格 `space-3`，第一欄左邊對齊卡片內距 20px。表頭 13px 粗體灰底、內容 14px，第一欄深色、字重 500；卡片裡的內嵌表格儲存格上下 12px、左右 14px。
- 固定區：header 64px 固定在頂端，只有 logo 和右側的鈴鐺、週次、帳號，沒有頁面連結；列表頁的標題、階段數字和工具列也固定（依序 64 / 132 / 244 / 306px）；建單第二步的工具列和表頭固定；底部動作列固定在底端。
- 標題列固定：單據頁和建單兩步的標題列（返回鍵加標題）在 771px 以上固定在 header 下方；1200px 以下 header 不固定時，標題列貼在頂端。固定後的底色接續 header 的白色漸層，和列表頁的標題一樣，header 和標題看起來是同一條白色底。770px 以下不固定。
- 左右邊距：header、標題、卡片用同一個頁面邊距，桌機 28px、770px 以下 16px，1200px 以下 header 變兩排時也一樣。返回鍵和標題間距 8px，每一頁的標題文字從同一個位置開始。
- 右側面板（Conversation）寬 380 到 440px；零件頁的零件明細面板 540px（要放零件圖和選項）。兩者都和主內容同一個 grid；1200px 以下改成右側抽屜加遮罩 `scrim`。列表頁也有同一個 Conversation 面板（點每列的對話圖示或鈴鐺裡的一則，不換頁）：1201px 以上寬 400px 固定在右側，列表讓出空間並改成左右捲，RMA 欄和對話欄固定，正在看的那列用 `surface-selected` 標出；上緣和表格卡片的工具列切齊、離視窗底部 16px；打開時 `Export`、`Create Claim` 移到分頁那一行右邊。標題寫單號，後面接 13px 灰字的來源（Portal／TEL，和列表 RMA 欄同一份資料），第二行只寫 Phase；右邊 `Open claim` 是文字連結，不加箭頭。
- 兩欄並排的表單欄位（單據頁的 Investigation、Judgement、QIR）左右間距 32px、上下 14px，左右兩個有框線的元件才分得開。替換零件的價錢區跟著右欄起點（`calc(50% - 16px)`）。
- 中斷點：見下一段「尺寸與斷點」。

## 尺寸與斷點

2026-11-19 和 RD 對齊。描述畫面時，每個元件都說清楚：哪些尺寸固定，哪些跟著畫面延伸，文字太長時怎麼辦。

### 三個畫面寬度

| 名稱 | 寬度 | 版面 |
|---|---|---|
| Phone | 380 到 770px | 單欄。表格改成卡片，彈窗全螢幕，頁面邊距 16px，底部列上下排列 |
| Tablet | 771 到 1200px | header 變兩排、不固定。右側面板改成抽屜加遮罩。表格保留欄位，寬度不夠就在表格裡左右捲，第一欄固定 |
| Desktop | 1201px 以上 | 完整版面。內容最寬 1384px，頁面邊距 28px，表格不用左右捲 |

- 頁面版型只在 770 和 1200 切換，CSS 只寫 `max-width:770px`、`min-width:771px`、`max-width:1200px`、`min-width:1201px` 這四種。
- 卡片裡面的排法（欄位並排或上下排）看卡片自己的寬度，用 container query，不看畫面寬度。這類切點要寫在元件說明裡。
- 交付前在 380、770、771、1200、1201、1440 六個寬度各看一次。切點兩邊各差 1px，最容易跑版。

### 固定、延伸、文字

| 類型 | 元件 | 規格 |
|---|---|---|
| 固定 | 零件縮圖 | 表格 40px；確認框和 Overview 56px（編號壓在左上角，不另開編號欄）；選項卡和照片縮圖列 68px，Phone 56px；沒有圖時放零件圖示 |
| 固定 | 關閉按鈕（X） | 按鈕 36px，圖示 20px，圓角 6px |
| 固定 | 按鈕、輸入框、下拉 | 主要按鈕高 40px；輸入框高 38px；工具列下拉高 36px |
| 固定 | 金額輸入框 | 寬 170px，Phone 150px；Cost elements 的名稱欄 200px |
| 固定 | Existing claims 表格 | RMA number 144px、Submitted 108px、Phase 200px，Part 取剩下的寬度 |
| 延伸 | 卡片 | 跟著內容區的寬度；內容區最寬 1384px |
| 延伸 | 表格 | 跟著卡片寬。列表頁表格最窄 1300px（2026-12-08），比卡片窄時在表格裡左右捲，RMA number 欄固定 |
| 延伸 | 彈窗 | Create Claim 最寬 800px；Confirm decisions 最寬 1040px、最高 720px；Phone 全螢幕 |
| 延伸 | 右側面板 | 380 到 440px；Tablet 以下改成抽屜 |
| 延伸 | Judgement note 這類長文字欄位 | 寬度拉滿整列；高度固定 88px，不能拉，內容多時在框內捲動 |
| 文字 | 零件名稱、客戶名稱 | 一行，太長用「…」截斷，hover 看全文 |
| 文字 | Issue description | 最多 3 行，多的用 Show more 展開 |
| 文字 | 按鈕、分頁、標籤 | 不截斷也不換行；放不下就改短文案 |
| 文字 | 說明文字（hint、彈窗內文） | 換行，不截斷 |

## 圓角與陰影

- 卡片和彈窗 `radius-lg`，控制項（輸入框、分段選項）`radius-md`，按鈕、篩選下拉按鈕和選單選項 `radius-sm`（表單裡的下拉和輸入框一樣用 `radius-md`），chip 和 tag `radius-pill`。同一個元件不要混用。
- 陰影只有六種（見 Shadows），卡片的很淡；需要「浮在上面」的才用 `shadow-menu` 或 `shadow-dialog`。

## 元件使用規則

- 按鈕：主要動作一頁只有一個 `brand` 按鈕（Create Claim、Review Claim、Submit Claim），其餘用白底 `line` 外框。停用時底 `surface-disabled`、字 `ink-disabled`，沒有 hover 和按下的效果，並在旁邊說明原因。
- 送出中：按下 `Submit Claim` 後按鈕維持藍色，轉圈加 `Submitting…`；送出期間勾選、Edit、返回都鎖住，避免重複送出。送出失敗時彈窗不關，底部列左邊的說明換成紅字錯誤（不加底色），按鈕改成 `Retry`（2026-11-24）。
- 篩選 chip：單選用 `All` 開頭；選中變 `surface-active` 加 `brand-line` 外框。分類很多時用可搜尋的下拉，每項附數量。
- 下拉：按鈕加箭頭，打開後第一列是搜尋框，游標自動進去；選項可用 ↑↓ 和 Enter，Esc 關閉並回到按鈕。選好後不能清空，只能改選。
- 下拉、日期、帳號選單和全頁彈窗都開在瀏覽器最上層（popover），卡片、捲動區、面板、底部列都不能遮住或裁掉；下面空間不夠就往上開。
- 選單的選項：滑鼠移到哪一項，哪一項變灰；滑鼠在選單裡時，鍵盤預設停留的那一項不再灰底。已選的藍底不受影響。
- 料號搜尋選單：每列是縮圖、名稱、料號、`Remarks:`，庫存在右邊；列和列之間要有明顯的空白，不能被選單的最高高度壓扁。手機上名稱可以換行，庫存移到下一行。打字打開選單時下面放不下，頁面自動往上捲一次，捲到剛好放得下（見「自動捲動」）。
- 分頁（`All claims`／`Drafts`）用底線分頁：選中的黑字加 2px `brand` 底線，貼著工具列下緣。不用灰底分段按鈕。
- 改數值（價格）：平常是文字，下方灰色虛線、右邊藍色鉛筆圖示，點了才變輸入框；Enter 或點別處存、Esc 取消。清空後點別處或按 Enter，恢復原本的值，不存空白。沒有值的時候（例如零件沒有型錄價），一樣顯示成文字：灰色、一般字重的 `Not set`，加鉛筆和虛線，點了才變輸入框；由這些值算出的結果寫 `—`。不要寫 `0.00`（看起來像免費，也分不出真的 0 和還沒填），也不要寫 `No price`（容易讀成不用錢）。四種狀態都要設計到：有值、沒有值、編輯中、錯誤。改過後在數字正下方顯示刪除線原價，右緣和數字切齊。打錯時紅框加 `Numbers only.`，放在輸入框正下方、右緣和輸入框切齊；改價時先藏起原價和 `Reset`。Select replacement 的排法見「單據頁的規則」。
- 搜尋框：全站同一個，36px 高、6px 圓角、14px 字；左側放大鏡，有文字時右側出現清除 ×，清除後焦點回到框內。選單裡的搜尋框 34px，一樣有放大鏡。
- 多行輸入框：全站固定 88px（約四行），不能拉高，內容在框裡捲。唯一例外是 Conversation 的回覆框，打字時自動長高到約六行。並排的欄位（例如 Customer Reference 和 Customer Requisition）標籤列等高，框和字數左右切齊。
- 欄位說明：欄位名稱需要解釋時，後面放 22px 的 (i) 圖示（`ink-icon-muted`，滑過變藍），滑過或聚焦顯示深色 Tooltip，和 Cost elements 同一個做法。
- 標籤（tag）：只放狀態，18px 高、`radius-pill`、字重 600，不加打勾；顏色照上面的狀態色。屬性標示（Alternative、Dealer、Internal note）用白底細框。
- 步驟列：完成打勾（`surface-active` 圓圈、`brand` 勾）、目前 `brand` 實心、之後 `line-ring` 描邊；完成的步驟可以點回去看。目前建單的零件頁和確認頁不放步驟列。
- 說明圖：一次看一張的位置說明用 Carousel。它是說明不是選項，所以不用 tab，文字置中，用圓點表示第幾張，可循環，不自動輪播。
- 金額放在一起：一個品項的價格、費用和合計都在同一張 AmountsTable，原價永遠看得到。
- 照片格：所有上傳照片的地方用同一個 PhotoTile。4:3 的照片加一列標題，空格和有照片的格子等高；虛線 `line-ring` 外框，標籤標示 Required / Recommended / Optional，必填的標題加紅色星號，可以拖放。零件自己的照片可以移除，整張單共用的照片只能 `Replace`。
- 提示：黃色提示用在要注意的事（缺貨、重複申請、替代零件），灰色提示用在一般說明，紅色提示用在讀取或送出失敗。三種同一個樣子：8px 圓角、13px、沒有外框，只換底色和字色。要使用者做的動作寫在同一句話裡，用同色、粗體、一直有底線的文字按鈕：`Couldn't load existing claims. Reload claims`。
- 查詢不到：在輸入框正下方一行紅字（`No product found for "X1234567".`、`No part found for "fff".`），不用大區塊。這一行的位置一開始就留著，下面的內容不會移動。
- 彈窗：固定高度（660px 或視窗高減 48px）；只有一句話加兩個按鈕的小確認框（例如 `Delete draft?`）例外，高度跟著內容、標題 16px。標題和底部列固定、中間捲動；彈窗裡的表格外框只包到最後一列，不要撐滿高度；需要的動作才能關：建單第一步點外面可關，送出成功只能按 ×。全站彈窗 12px 圓角、同一種陰影、20px 標題。打開彈窗時 header 和頁面一起變暗，不能被內容蓋住。
- Toast 和新訊息通知 12px 圓角（`radius-lg`）。期間分頁 13px；Phase 篩選選單 14px。
- 底部列：左邊是項目縮圖列，右邊只有主要按鈕，不寫進度也不列缺項；缺什麼由按下按鈕後的標紅和 Toast 說明。內容左右邊緣對齊卡片裡的內容，不是對齊卡片外框。手機時上下排列。
- 新動態：未讀訊息用疊在圖示上的數字（CountBadge）表示，header 鈴鐺、列表每列、單據頁的 Conversation 按鈕三處同步，讀過一起消失。鈴鐺打開是 MessageList。不要用只有滑過去才看得懂的圖示。經銷商的階段更新用 `Status updated` 文字標籤（`need` 樣式）。
- 「開過沒有」這類狀態要記在後端，不要存在瀏覽器：換裝置或同事開過都會變得不準。

## 用 shadcn（Base UI）實作

前端用 shadcn/ui 的 Base UI 版本實作共用元件，不使用 Radix。這一節說明這份設計系統怎麼套在 shadcn 上。

### 分工

- **外觀聽這份設計系統。** 顏色、字級、圓角、間距、陰影、動態都以這裡的 token 和元件說明為準。shadcn 的預設樣子不是設計依據。
- **行為聽 shadcn。** 鍵盤操作、焦點管理、ARIA、彈出層的定位和關閉，用 Base UI 內建的，不重寫。
- **兩邊不一樣時**，先看下面的「行為差異」。那裡沒列到的，外觀照原型、行為照 shadcn，並回報給設計。
- shadcn 有而這裡沒用到的元件（例如 Accordion、Calendar），要用之前先問設計，不要直接用預設樣式上線。

### 套用主題

載入 `shadcn-theme.css`（在 `tokens.css` 之後）。它把 shadcn 的變數接到這裡的 token，所以大部分元件裝好就是對的顏色、圓角和字體。只有淺色主題，沒有 `.dark`。

| shadcn 變數 | 這裡的 token | 說明 |
|---|---|---|
| `--background` | `page` | 頁面底色 |
| `--foreground`、`--card-foreground`、`--popover-foreground` | `ink-body` | 內文。標題另外用 `text-ink` |
| `--card`、`--popover` | `surface` | 卡片、選單、彈窗 |
| `--primary` / `--primary-foreground` | `brand` / 白 | 主要按鈕、選中的控制項 |
| `--secondary`、`--muted` | `surface-muted` | 表頭、次要底色 |
| `--muted-foreground` | `ink-muted` | 說明文字 |
| `--accent` / `--accent-foreground` | `surface-muted` / `ink` | 選單列和 ghost 按鈕滑過時 |
| `--destructive` | `danger` | Rejected、錯誤、Remove |
| `--border`、`--input` | `line` | 外框 |
| `--ring` | `brand` | 焦點 |

shadcn 沒有位置的顏色，在主題檔裡另外開了 utility：`text-ink`、`text-ink-strong`、`text-ink-faint`、`bg-selected`、`bg-active`、`text-brand-text`、`border-brand-line`、`border-line-card`、`bg-ok-bg` / `text-ok-text`、`bg-warn-bg` / `text-warn-text`、`bg-danger-bg`、`bg-disabled` / `text-disabled-foreground`。陰影是 `shadow-card`、`shadow-menu`、`shadow-dialog`、`shadow-focus`。

圓角固定三階，不用 shadcn 從 `--radius` 算出來的值：`rounded-sm` 6px 給按鈕、下拉按鈕和選單選項，`rounded-md` 8px 給輸入框、分段選項和其他控制項，`rounded-lg`、`rounded-xl` 12px 給卡片和彈窗。

### 元件對照：直接用 shadcn

| 這裡的元件 | shadcn | 要調整的地方 |
|---|---|---|
| Button | `Button` | 主要動作用 `default`，其餘用 `outline`；高 40px、`rounded-sm`、字重 500。停用是實色灰底，不是半透明。 |
| TextField | `Field + Input／Textarea／Input Group` | 高 38px、`rounded-md`。搜尋框用 Input Group：左邊放大鏡，有字才出現清除鈕，清除後焦點回到框內。必填星號自己加在 `FieldLabel` 裡。 |
| Dropdown | `Combobox（可搜尋）／Select（選項少）` | 搜尋框放在選單第一列並自動聚焦。不放清除鈕：選好後只能改選。每項可附數量。 |
| Segmented | `Toggle Group` | 單選、不預選。選了之後不能取消成空值：`onValueChange` 收到空值時不更新。每個選項高 38px、等寬、之間留 8px。 |
| Toggle | `Switch` | 標籤在左、開關在右，整列可點。 |
| FilterChip | `Toggle Group` | 單選、第一個是 `All`，高 30px、`rounded-full`。選中是 `bg-active` 加 `border-brand-line`。 |
| Tag | `Badge` | 自訂五個 variant：`ok`、`warn`、`danger`、`pending`、`outline`。高 18px、字 12px、字重 600，不放圖示。 |
| CountBadge | `Badge` | 疊在圖示右上角，自己定位。數字為 0 時不顯示。 |
| Card | `Card` | 外框 `border-line-card`、`shadow-card`、12px 圓角。內距照本系統，不用 shadcn 預設的 `py-6`。 |
| DataTable | `Table（需要排序時加 Data Table）` | 表頭 `bg-muted`。寬度不夠時在表格內橫向捲動，品名欄和總計欄固定，這部分自己加。770px 以下改成卡片式。 |
| Dialog | `Dialog／Alert Dialog` | 用 shadcn 的 Sticky Footer 排法：標題和底部列固定、中間捲動。高 660px 或視窗高減 48px。送出成功那一步不能點外面關閉。會刪掉資料的確認用 Alert Dialog。 |
| Sheet | `Sheet` | Ticket Verdict 用 `side="bottom"`，上方圓角 16px。Conversation 在 1200px 以下用 `side="right"`。 |
| Tooltip | `Tooltip／Popover` | 深色底、13px（`text-sm`）字，只給一行的短提示。說明圖示在觸控裝置上滑不出 Tooltip，所以帶說明的「i」圖示用 Popover，點一下打開。要閱讀的長文字不用 Tooltip，在原地展開（見 Issue description）。 |
| Notice | `Alert` | 自訂兩個 variant：`warn`（黃）和 `neutral`（灰）。不用 shadcn 的 `destructive` 當一般提示。 |
| Skeleton | `Skeleton` | 只在進頁和換階段出現，形狀跟實際版面一致。 |
| FoldRow | `Collapsible` | 收合時是一行摘要加 `View details`。一次只展開要處理的那一塊。 |
| ConfirmDialog | `Dialog` | 用 Sticky Footer 排法。Esc、× 和 `Cancel` 都是取消，關閉後焦點回到觸發的按鈕。確認按鈕用 `default`。 |
| Carousel | `Carousel` | 設成可循環、不自動播放。圓點自己加在下方並可點。名稱和說明置中放在圖片下方。 |

### 元件對照：用 shadcn 的零件組

| 這裡的元件 | 用到的 shadcn | 做法 |
|---|---|---|
| PhotoViewer | `Dialog + Carousel` | 左右鍵切換、Esc 關閉、關閉後焦點回到原本的縮圖。影片原地播放。 |
| Coachmark | `Popover` | 開關由程式控制，錨定在目標元件上。按過按鈕或點了目標就不再出現，這個狀態記在後端。 |
| MessageList | `Popover + Item + Scroll Area` | 鈴鐺打開的清單。未讀的列有藍點，讀過後三處的數字一起消失。 |
| Composer | `Input Group（Textarea）+ Button` | ⌘ + Enter 送出，隨內容長高到約五行。寫內部備註時輸入框不換色，送出鈕用棕色。 |
| OptionCard | `Radio Group + Field + Button` | 目前使用的零件一張卡，不放 radio；下方 Button（link）展開其他選項，清單是 Radio Group，整列可點，不顯示 radio 圓點。每張卡只有一列零件，價錢區從引導線開始；選中的卡片列出 Claimed part price、Replacement price 和結果，價錢用 Button 切換成 Input（不加幣別前綴），共用一個原因 Select。最多 4 張加 Manual。 |
| CheckCard | `Checkbox + Collapsible` | 勾選後欄位在卡片內展開，不開彈窗。 |
| ItemTabs | `Tabs` | 觸發鈕換成縮圖、編號和狀態條。鍵盤行為用 Tabs 內建的。寬度不夠時左右捲動。 |
| AmountsTable | `Table + Input Group + Checkbox + Select` | 欄位寬度固定，`List price` 靠右對齊。幣別只寫在區塊標題（`Amounts in HUF`），金額輸入框不加幣別。改價原因用 Select，不能清空。 |
| AltPartCard | `Card + Checkbox + Dialog` | 黃色是自訂底色，勾選後換成 `bg-ok-bg` 一系。照片點了開 Dialog，不觸發勾選。 |
| ThumbStrip | `Button + Dialog + Carousel` | 縮圖是 44px 的 Button。彈窗裡用 Carousel 切換，可循環，顯示第幾張。 |
| MaterialTable | `Table + Input + Select + Button` | Repair 的 Material fee。四欄 Part｜Qty 104px｜Unit price 136px｜刪除 36px；區塊本身是 container，窄了改兩行。單價改成 0 才出現 `Reason *`。 |
| PartPicker | `Popover + Command + Checkbox` | `Add component`（兩階）和 `Add part`（一階）共用。可以勾好幾個，按 `Add` 才加入；已加的顯示 `Added`。 |
| ReturnedParts | `Card + Button + Badge` | Upfront repl. 的退件：`Confirm delivered` → `Accept`／`Reject`；全部處理完才能 Close Claim。 |
| ChangedBy | `Avatar + Tooltip` | 刪除線原價右邊 `Changed by` 加 20px 頭像，滑過顯示名字和時間；Overview 只放頭像。 |

### 要自己做的

shadcn 沒有這幾個，照元件說明和 `preview.html` 自己做，樣式用同一組 token：

- **Stepper**：shadcn 沒有步驟列。用 `<ol>` 自己做，目前步驟加 `aria-current="step"`，完成的步驟是連結。
- **BottomBar**：固定在底部的版面，裡面放縮圖列和 Button，不放進度和缺項。主要按鈕不停用；缺資料時按下去帶到第一個缺的欄位、標紅，並顯示 Toast。
- **PhotoTile**：用 `<input type="file">` 加拖放自己做。照片區用 Aspect Ratio 固定 4:3，空格和有照片的格子等高。動作用 Button，標籤用 Badge。
- **FieldList**：唯讀的標籤和值，用 `<dl>` 自己做，不需要 shadcn。

### 行為差異

shadcn 預設和這裡不一樣、要照這裡做的地方：

| 項目 | shadcn 預設 | 這裡 |
|---|---|---|
| 控制項高度 | 36px | 按鈕 40px，輸入框、分段選項 38px，下拉 36px，chip 30px。和 36px 搜尋框同一排的工具列按鈕和 chip 用 36px |
| 焦點樣式 | `ring-ring/50` 外環 | 邊框變 `brand`，加 3px、12% 的柔和外環（`shadow-focus`） |
| 停用 | 整個元件 50% 透明 | 實色 `bg-disabled`、字 `text-disabled-foreground`。主要按鈕不因缺資料而停用，見 BottomBar |
| 必填 | 沒有內建標示 | 標籤後面紅色星號；被擋下或回到做到一半的項目時，缺的欄位標紅 |
| 分段選項 | 可以取消選取 | 不預選；選了之後只能改選，不能變回空的 |
| 下拉 | 可以清空 | 選好後不能清空 |
| 彈窗關閉 | 點外面和 Esc 都會關 | 送出成功那一步只能按 × 關閉 |
| 說明圖示 | Tooltip，觸控裝置打不開 | 用 Popover，點一下打開 |
| 彈窗動態 | 縮放加淡入 | 0.24 秒上移加淡入，不縮放 |
| 側邊面板動態 | 較慢的滑入 | 0.14 秒滑入、0.1 秒淡出 |
| 卡片內距 | `py-6`、`px-6` | 標題列左右 20px、上下 14px；內容上下 16px、左右 20px |
| 表格 | 整個容器橫向捲動 | 品名欄和總計欄固定，其餘捲動 |
| 通知 | 各種結果都用 Toast | Toast（Sonner）兩種，都在上方中間、約 4 秒（Toast 裡有可以點的動作，例如 `Undo`、`View in Drafts`，留 8 秒，2026-12-07）、滑過暫停、同時只有一個：主要動作被擋下時用黃色警告；完成一個動作（存成草稿、刪除草稿、送出品項）用白底加綠色勾勾，只寫結果（`2 items submitted.`）。其他結果直接顯示在頁面上 |

Base UI 內建、原型沒有特別做但應該保留的：彈窗的焦點鎖定和關閉後焦點歸位、選單的方向鍵和輸入搜尋、Tabs 的方向鍵切換。

### 給開發的檢查清單

- 新元件先查上面的對照表，有對應就從 shadcn 裝，不要從頭寫。
- 裝好之後和 `preview.html` 並排比對：高度、圓角、顏色、焦點、停用五項都要一樣。
- 顏色只用主題變數或上面列的 utility，不寫死色碼。
- 不確定的地方截圖問設計，不要自己用 shadcn 的預設值決定。

## 單據頁的規則

- 版面由上到下：單號和狀態、Product & Applicant、Item review、底部列。Verification 階段上方不放 Overview 卡片，從底部列的 `Overview` 打開；後面的階段底部列沒有 `Overview`，上方保留 Overview 卡片。結案的單在單號下方多一張結案摘要卡，沒有獨立的 Closed 分頁；分頁只有 `Verification` 和 `Follow-up & close`。
- 一次處理一個品項：用 ItemTabs 切換，左邊證據（照片和經銷商填的資料）、右邊表單（Investigation、Judgement），兩欄間距 44px。品項最下方有「下一個」文字連結，跳到下一個還沒完成的品項：灰色方底的編號加品項名稱（`4 Front hub RD01-F →`），不寫 `Next:`；全部完成時變成藍色按鈕，編號改半透明白底。建單零件頁的面板底部同一個寫法；它永遠貼在這一列的底部，和左欄底部切齊，不因右邊內容長短而上下移動。
- 選項不預選：Confirmed resolution、Warranty handling、Product condition 都由審核者選；和經銷商申請不同時在欄位下方說明。
- Confirmed resolution 是三張一列的圖示卡片（Replacement、Credit、Repair），放在 Investigation 上方，決定下面要填哪些欄位。和經銷商申請不同時，卡片下方小字 `Dealer requested: Replacement`，不放 Reset。
- Repair（2026-11-17，11-19 更新）：經銷商建單時必填 `Tracking reference`（零件要寄回 Giant 修），單據頁的經銷商資料顯示這個單號；Repair 沒有 Awaiting physical return 開關。審核者改判成 Repair、經銷商沒有給單號時，顯示一行 `No tracking reference from the dealer yet.`。不顯示 Warranty handling 和 Disposition；Judgement 多 `Service item`（見下方「Repair 的 Service item 和 Material fee」），`Repair fee` 輸入框拿掉了（2026-11-26），改成 Material fee 零件清單的加總 `Total fee`。Cost elements 改成向經銷商收費的 `Labor fee`、`Shipping fee`，沒有 Shipping expense。Accept 和 Reject 都有這兩個費用：Reject 時收已經做的工和寄回運費。下方結果是 `Dealer pays`（Total fee、Labor fee、Shipping fee 相加）。Repair 的 ERP order type 還沒確認（暫定 Debit note）。
- Cost elements 下方的結果（`Dealer pays`、`Credit total`）是一般的一行：上方一條分隔線，不用灰底、不寫說明，金額右緣和上方輸入框的數字切齊。
- 分批送出（2026-11-19）：判定完成的品項可以先送，規則寫在 ConfirmDialog。送出的品項唯讀、標籤 `Submitted`，品項下方顯示 ERP 區塊；底部列寫 `2 of 6 submitted.`。整張單全部送完才進下一個階段。
- 超過門檻要核准、等退回零件的「Before this credit is sent」區塊先拿掉（2026-11-19），Credit 和其他品項一起送。
- 欄位順序固定，不因選項不同而換位置（Disposition 永遠在 Judgement note 下方）。
- 唯讀的 Investigation 和 Judgement（送出後）共用一組 4 欄，兩區的欄線對齊：判定在第一列，金額從第二列開始；Rejection reason 佔 2 欄；卡片 640px 以下改 2 欄。金額標籤用短的：`Unit cost`、`Unit price`、`Unit credit`。Repair 不顯示 Warranty handling 和 Disposition，改顯示 `Service item`、`Material fee`（每一列 `名稱 × 數量 · 金額`）和 `Total fee`。改過的價格下方一行 `Changed by` 加頭像（見「改價的人」）。
- 送出後品項下方的 ERP 小表：剛送出是 Pending，ERP 回覆後（原型約 3 秒）變成 Succeeded，帶出 ERP ID 和時間。
- 幣別寫在區塊標題右側（`Amounts in HUF`），儲存格只放數字；總計才帶幣別。
- 表格不隱藏欄位：寬度不夠時表格內橫向捲動，品名和總計欄固定。770px 以下改成卡片式。
- 底部列：左邊 `Overview` 按鈕（開 Sheet）和品項縮圖列，右邊只有主要按鈕。`Confirm Decisions` 一直可以按，缺資料時帶到第一個沒完成的品項並標紅。後兩個階段的按鈕仍會停用，旁邊用一句話說明原因。不放總金額。
- 替換零件用 OptionCard，每張卡只有一列零件：縮圖、名稱、`料號 · 庫存`、`Remarks:`。沒有 Remarks 時名稱最多兩行，有 Remarks 時名稱一行，卡片高度一樣。不放 Same part 標籤，也沒有下方的 `Claimed part` 列；零件來源只用下面的來源 tag。
- 平常只顯示一張卡片：目前使用的零件，一開始是經銷商申請的零件。卡片不放 radio，白底灰框，價錢區照下面的規則。
- 卡片下方一個文字按鈕，一律寫 `Change part`，點了在卡片下方展開其他選項，再點收起來，只換箭頭方向。這個零件沒有替代零件時，按鈕寫 `Manual compatible part`，點了卡片直接變成搜尋框。
- 展開的清單在同一個框裡，一列一個選項，整列可點、hover 淡藍底：68px 縮圖（手機 56px，和上面的卡片一樣）、名稱、`料號 · 庫存`、`Remarks:`，右邊從引導線開始只放 `Replacement price`。順序是經銷商申請的零件（換過時才出現）、最多 3 個替代零件（一個零件的替代品可能有 3 到 4 個，只列前 3 個）、最後一列 `Manual compatible part`。
- 選了替代零件，清單收起來。選 `Manual compatible part` 時清單不收，搜尋框出現在那一列；找到零件後才收起來，上面的卡片換成找到的零件。搜尋到一半按 `Change part`，回到原本的零件。
- 換過零件後，卡片上方一行灰字 `Dealer requested: Rear hub R29-R · 1520-R29R-0001`，後面接 `Undo`，按了換回經銷商申請的零件。換零件時價格回到型錄價，改過的價錢和原因一起清掉。
- 零件來源用 tag 標在名稱上方：清單裡經銷商申請的那一列寫 `Dealer requested`；換過後上面的卡片寫 `Alternative` 或 `Manual part`。經銷商的零件在上面卡片時不放 tag，清單裡的替代零件也不放。三個 tag 都是白底細灰框、4px 圓角、12px（`text-xs`）字；它們是來源，不是狀態，不用狀態色。
- 打開或收起清單時，上面卡片的價錢位置不動：名稱欄和金額欄的寬度連收起來的選項一起量。
- 價錢區從引導線開始，也就是表單右半欄的起點（和上面 Warranty handling、Material condition 同一條線），每張卡片都一樣。零件名稱在引導線前 32px 截斷；中間一條細分隔線（1px、`#ebeef3`），放在名稱和價錢區正中間（引導線前 16px），上下離卡片邊 20px，拉滿卡片高度。
- 價錢區四欄：名稱、金額、`×1`、`Reset`。名稱和金額之間約 32px，多的空間留在最右邊；所有卡片的名稱欄和金額欄用同一個寬度，金額右緣對齊。右半欄太窄放不下時（約 1100 寬），改成金額靠右、名稱可以換行。名稱、金額、`×1`、`Reset` 在同一條水平線上，`Reset` 緊接在 `×1` 後面（約 7px），原價在金額下方。
- 選中的卡片在價錢區列出 `Claimed part price`（被申請零件的價格）、`Replacement price`（選中零件的價格）和結果 `Dealer pays` 或 `Credit to dealer`。結果不放算式、不加分隔線，用上方留白和粗體分開。改價時輸入框剛好等於金額欄的寬度，不加 `HUF` 前綴，不會蓋到名稱。
- 幣別只寫一次：`Select replacement *` 標題右邊寫 `Amounts in HUF`，金額和結果都只寫數字。（Overview 的總計仍帶幣別；這裡的結果就在三行價錢裡、標題在正上方，所以不重複。）
- 只要有任何一個價錢改過，價錢區下方出現一個 `Reason *`：兩個價錢共用同一個原因。下拉從金額那一欄開始，拉到卡片右邊的內距。兩個都 Reset 回去，原因才清掉。
- 清單裡的每一列右邊只顯示 `Replacement price`，方便比較。Overview 表格的 `Unit price` 就是這個值（Credit 時是每件退款金額）。
- 零件的 Remarks 前面加灰色 `Remarks:`（後面有空格），在選項卡和料號搜尋選單都寫在料號下一行；沒有就不寫。
- 都不能出貨時用清單最後一列 `Manual compatible part`（沒有替代零件時由卡片下方的 `Manual compatible part` 按鈕直接打開），選了以後它就是上面那張卡片。三個狀態用同一個骨架：左邊一直是白底虛線框加通用零件圖示（「這裡會放一個零件」），第一行一直是 `Manual compatible part`。按之前第二行是 `When none of the above can ship.`，停在分隔線左邊、放不下就換行；選了以後說明的位置換成搜尋框（左邊放大鏡，模糊搜尋，右緣停在引導線）；找到零件後顯示縮圖、名稱、`Change`、料號和庫存，名稱上方是 `Manual part` tag。找不到用紅字說明。右邊不放標籤。打字打開選單時下面放不下，頁面自動往上捲一次。
- 替代零件的來源（ERP 相容表或審核者自己查）、優先順序、缺貨能不能選，還要跟 Giant 確認。`Dealer requested`、`Change part`、`Manual part` 這些文案是原型定的，也還沒跟 Giant 確認。手動零件卡片裡名稱旁的 `Change` 要不要拿掉（讓換零件只有 `Change part` 一個入口）還沒決定。舊系統的 Change item 就是這裡的 Manual compatible part。
- 選項卡和零件卡都要有縮圖：替換零件用型錄圖，沒有圖用類別圖示。庫存寫在料號後面（`1220-FC4700A02 · In stock`）。
- 改過的價格和原因會一路帶到 ConfirmDialog 和 ERP order 的出貨列（`Replacement price adjusted · Warranty`）。原因清單目前只有 `Warranty` 是會議確認過的，其他是佔位。
- Cost elements（Labor refund、Shipping refund、Shipping expense）只在 Accept 時出現；Credit 的金額在 Cost elements 右邊。
- Overview 表格維持唯讀。價格被改過時顯示新價格，原價以刪除線放在下方。
- 送出只有一條路：按 `Confirm Decisions` 先開 ConfirmDialog，勾選的品項送到 ERP。全部送出或拒絕後，整張單直接進 Follow-Up & Close，下一步就是 `Close Claim`。
- `Follow-up & close` 分頁：最上面是 Upfront repl. 品項的 `Returned parts`（有才出現，見「退件與 Disposition」），下面是 Follow-up actions（Follow-up note）。QIR 改到每個項目建立（2026-12-10，見「QIR」）。RTV 已拿掉（2026-11-24）。舊的 ERP order 區塊拿掉了，ERP 的資料在 Overview 的 ERP details 看。
- `Close Claim` 每次都先開小確認框（結案後不能再打開）：標題 `Close this claim?`，一句話寫這次會記錄什麼（例如 `No follow-up action is selected.`），後面接 `A closed claim can't be reopened.`。按鈕 `Cancel` 和 `Close Claim`，打開時焦點在 `Cancel`；Esc、點背景、`Cancel` 都是取消。
- ERP 是黑盒子（Dylan 11/19）：畫面不照 SAP 的規則排（訂單類型、一種類型一個 ERP ID、同一張單還有哪幾件），只說有沒有送到。細節在 ERP details 裡，ERP 回傳什麼就列什麼。

### Repair 的 Service item 和 Material fee（2026-11-26）

- Service item 在 Decision 右邊（和 Reject 時的 Rejection reason、Replacement／Credit 的 Warranty handling 同一個位置）。多選：選了的顯示成「代碼 名稱」標籤，✕ 移除；欄位最多兩行高（約 72px），再多就在欄位裡捲；箭頭固定在右上。選單有搜尋，勾選框是藍底白勾，選了的列不變底色；選單開著可以連續勾，標籤照清單順序排。標籤旁灰色圓底寫選了幾個。不用瀏覽器原生 title 提示。
- Material fee 在 Cost elements 上方。標題右邊三顆外框按鈕（沒有 + 圖示）：`Add component ▾`、`Add part ▾`、`Add manual line`；寬度不夠時換到標題下方。
  - `Add component`：這個零件的 Sub-BOM，兩階的零件樹（和建單頁一樣），可搜尋、勾選、底部 `N components added` 和 `Done`。零件沒有 Sub-BOM 時這顆按鈕不出現。
  - `Add part`：同一種面板，標題 `Find a part`，搜尋零件目錄，沒打字時寫 `Type a part number or name.`。
  - 同一個料號只能出現一次；已經從另一個面板加過的列顯示 `Added`、變淡、點了沒反應。
  - `Add manual line`：多一列，填品項名稱（`Item name, e.g. Grease and cleaning kit`），沒填就離開時紅框加 `Enter an item name.`；已經有一列空的時再按，會跳回那一列。
  - 打開面板時，如果面板下緣被底部列擋住，頁面捲一次到剛好露出整個面板（不讓按鈕捲到上方固定標題下）。
- 清單欄位 `Part ｜ Qty ｜ Unit price ｜ ✕`；Qty 置中，Unit price 136px 靠右；單價點鉛筆才改，改過顯示原價和 `Reset`（Material fee 不顯示 Changed by），沒定價寫 `Not set`。改成 0 時，`Reason *`（標籤在上）和下拉佔 Qty 到 ✕ 那一區，選項和價錢的 Reason 同一份。
- 底部 `Total fee  Sum of N lines`，金額右緣和上面的單價數字切齊（鉛筆左邊）。沒有項目時不顯示表格，只有一行圓角的 `Total fee  No materials added  —`。這一塊依自己的寬度切換窄版（`container-type:inline-size`）。
- 送出後的唯讀：Service item、Material fee（每列 `名稱 × 數量 · 金額`）、Total fee、Line total。

### 退件與 Disposition（2026-11-26）

- 2026-12-07：拿掉 Investigation 的 `Awaiting physical return` 開關，和 Judge／Upfront repl. 重複。Scrap 不再因為它不能選。
- Replacement 的 Disposition 按鈕用 Eric 的說法：`Scrap`、`Upfront repl.`、`Judge`（系統代碼仍是 Scrap／Advanced／Standard，要和 Eric、SAP 確認）。771 以上每顆按鈕至少和文字一樣寬，不換行。說明句用 Eric 的原文。
- Upfront repl.：Disposition 右邊 `Shipment tracking reference`（Giant 寄出換件的追蹤碼，選填，2026-12-07），可以送出。
- Judge：Disposition 右邊 `☐ Confirm defective part received *`，和按鈕垂直置中；勾了以後 `Shipment tracking reference` 在它下方出現，標籤和左邊 Disposition 說明句同一行。只有勾選必填，追蹤碼選填（2026-12-07）。手機上排到 Disposition 下方。
- Follow-up & close 的 `Returned parts`（Upfront repl. 才有）：每個品項一列，`Waiting for the part` 加 `Confirm delivered`；按了顯示 `Delivered 時間` 和 `Accept`／`Reject`。Accept 馬上發出 Credit note（`Credit note sent 時間 · ERP 號碼`，Toast 提示），Reject 不發（`No credit note`）。還有沒處理的就按 Close Claim 時，不開確認框，Toast 說要先確認退件並捲到那一列。結案後保留結果、拿掉說明句。

### 改價的人（2026-11-26）

- 價格被改過時，刪除線原價右邊一行灰字 `Changed by` 加 20px 頭像（顏色和列表 Handled by 同一套），左緣和 Reset 切齊；滑過整行顯示黑底提示 `Changed by 名字 · 時間`。窄卡片（約 1100–1300 寬）放不下時換到下一行、靠價錢區右緣。
- 用在 Claimed part price、Replacement price、Credit 金額、送出後唯讀畫面的單價。Overview 表格欄位窄，只放頭像（滑過看名字）。Material fee 不放。

### 價錢卡的窄版（2026-11-26）

- 卡片寬 1000px 以下（約 771–1000 視窗）：卡片改成「選取框｜縮圖｜名稱」，價錢區和 Reason 各自整列放在下面（Reason 在價錢之後）；`×1` 和 Reset 之間留 8px，Reset 和 Changed by 不往左縮。
- 手機：每個價錢的標籤自己一行，金額、`×1`、Reset 在下一行靠左。
- 品項標題固定在上方時，名稱先縮，再截斷其他資訊，不讓頁面橫向捲動。

### QIR（2026-12-10）

範例 QIR 的號碼和內容都是編的。

**入口：每個項目最下面的提示列**

- 每個項目都可以建立自己的 QIR，一張單可以有好幾個。提示列在所有判定欄位之後、下一個項目連結之上，位置固定：`line` 外框、`radius-lg`、`surface-soft` 底、內距 14px 16px；左邊 40px 方框加 QIR 圖示，粗體 `Quality Incident Report (QIR)` 加一行灰字說明，右邊次要按鈕 `Create QIR`。770px 以下按鈕移到文字下方。選填，不加 `*`，不影響 Incomplete，也不擋 Accept、Reject。Closed 不能建。
- 送出後：標題後接綠色 `Sent` tag，灰字換成 `QI26120007 · Sent Dec 10, 2026`，按鈕換成 `View QIR`，位置不變。`Sent` 是暫定的狀態名稱。送出後不能修改（12/10 決定）。

**Create QIR 彈窗**

- 標題 `Create QIR`，下面一行灰字寫零件名稱和料號。寬 880px，770px 以下全螢幕。按鈕 `Cancel` 和主要按鈕 `Send to QIR`，主要按鈕不停用。
- 版面是一個兩欄 grid，左右 32px、上下 14px：
  - 第一列：左 Subject*（上限 500）；右 GMC*（144px，用全站的下拉，8 個代碼，依車子帶入，可改）和 Need R order（No、Yes），兩格隔 32px，Need R order 撐到右欄底，右緣和下面的 High 切齊。卡片內寬 420 以下兩格各半、隔 16px。
  - 選 Yes 時下一列是 R order request*（上限 500）。
  - 再來 Priority（Low、Medium、High，預設 Low），三格撐滿右欄；最後 Photos。
  - 左欄 Description*（預設帶入 Issue description）從第二列開始，框的下緣和照片下緣切齊；字數 `N / 上限` 在框下方靠右。
  - 卡片內寬 640 以下改一欄：Subject、Description、GMC 和 Need R order、R order request、Priority、Photos。
- Photos 帶入這個項目的照片，影片不帶。永遠一列，多的左右滑，加照片按鈕固定在最右邊、一直看得到。
- Description 的上限是 1000 減去 Riding status 已填的字數（QIR 系統把它們串在一起，共 1000 字），超過數字變紅。
- Riding status 收成一行，點了原地展開。左欄 Rider height、Rider weight（只收數字，cm、kg）和 Purchase date（帶入 Invoice date，用全站的日曆）；右欄 Riding situation、Road condition 兩個單行輸入框。左右兩列上下切齊。
- 錯誤：紅框加紅字在欄位正下方靠左（`Enter a subject.`、`Describe the problem.`、`Explain the R order request.`、`Numbers only.`），焦點到第一個缺的欄位，並跳 Toast（`Please complete "Subject".`，缺幾個列幾個）。錯的數字不存。關掉彈窗不會清掉已填的內容。
- 送出後馬上拿到 QIR number（`QI` + 年月 + 四位流水號），Toast 寫 `QIR QI26120007 sent.`。

**View QIR 彈窗（唯讀）**

- 標題 `QIR QI26120007` 加綠色 `Sent` tag，下面一行灰字：零件名稱 · 料號 · `Sent Dec 10, 2026`（手機可換行）。只有右上 X。
- 最上面一個灰框放短資料：GMC、Need R order、Priority、Purchase date、Rider height、Rider weight。標籤 12px 灰字，值 14px、500 字重；每兩項之間固定 40px；沒填寫 `—`。卡片內寬 640 以下三欄、420 以下兩欄。
- 下面長文字一欄由上往下讀，最寬 720px：Subject、Description、R order request（Yes 才有）、Photos、分隔線（拉滿內容寬度，和灰框同寬）、Riding situation、Road condition。每段灰色標籤加 14px 一般字重的內容；沒填的整段不顯示。
- 每段最高 6 行，超過在框裡捲動，底部淡出到捲到底為止；鍵盤可以 Tab 進去捲。沒有 Show more。

**其他入口**

- Overview 表格料號下方的 `QIR QI26120007` 是藍字連結（13px，滑過加底線），點了原地打開 View QIR；已結案的單沒有項目卡片，也從這裡看。同一零件多筆各一行。
- 列表 RMA number 下方：見「列表」一節。從列表的 QIR 選單點進來，單據頁直接打開那一筆的 View QIR（網址帶 `&qir=`）。

**還沒決定**

- Reject 的項目能不能建 QIR、主管審核、R order 和 Upfront repl. 有沒有重疊、`Sent` 的正式名稱，都在等 Eric 和 Henry。

### Overview 表格（2026-11-19）

- 一張表，照品項序號排，不分 To submit／Submitted 兩組。頁面上的 Overview 卡片和底部列打開的 Overview 是同一張表。
- Item 欄：56px 縮圖，品項序號壓在左上角（16px 深色方塊，和底部列、確認框一樣），不另開編號欄（2026-11-24）。
- 7 欄：Item、Decision、Action、Claimed part price、Unit price、Line total、Status，最後是 `ERP details` 按鈕。1440 寬一次看完。
  - Decision 寫判定加處理方式（`Accepted · Replacement`）；還沒判定時用灰字寫經銷商申請的處理方式。
  - Unit price 後面接數量（`640.00 ×2`）；沒有單價只寫 `—`。
  - Line total 下方小字寫方向（`credit`、`charged`）；有額外費用時再一行 `incl. costs 500.00`。保固換貨不寫方向。
  - Status 是進度：`Incomplete`、`Ready`、`Submitted`（深色，送出後直接是這個）、`Sync failed`（實心紅，ERP 同步失敗，只有 IT 能處理，不放按鈕），和底部縮圖用同一個詞。有同步失敗時標題寫 `Overview ③ · 1 sync failed`（紅字）。（2026-11-24）
  - Problem type 不放，點進品項看。
- 寬度不夠（表格最小 1314px）時表格內左右捲，Item、Status 和按鈕固定；只有在捲動時固定欄旁邊才有分隔線。770px 以下改成一筆一張卡片，每個值前面加欄名。
- `ERP details` 在那一列下方展開，一個 ERP ID 一張卡片，由上往下排：
  - 標題列：訂單類型、一句說明、右邊 `Succeeded` 或 `Pending`。
  - 欄位是 ERP 回傳的清單（目前 `ERP ID`、`Sync time`、`Amount`），沒有值的不顯示，狀態只在標題列出現一次。欄寬 `repeat(auto-fill,minmax(160px,1fr))`，排不下自動換行；換別的 ERP 或多欄位都不用改版面。
  - `Documents from ERP`：每份文件名稱、號碼、時間，和上面的欄位用同一組欄寬（名稱對 ERP ID、號碼對 Sync time、時間對 Amount），不放勾勾圖示；還沒建立的號碼寫灰色 `Not created yet`。
- 展開或收合時只重畫內容：底部 Overview 面板的開啟動畫不重播，面板裡的捲動位置保留。
- 標題 `5 of 6 decided`：送出或鎖定的品項都算已判定；鎖定後品項的 Decision 也直接顯示判定，不再檢查後來加的必填。
- 送出後（Follow-Up & Close、Closed）每一項都已判定，標題改成灰色圓底總數 `Overview ③`（`tk-gn`，和其他群組標題一樣），不寫 `N of N decided`；有同步失敗時後面接紅字 `· 1 sync failed`（2026-11-24）。
- 送出後的 Verification：Overview 卡片不限高度、跟著整頁捲，表格放得下時（1414px 以上）表頭固定在標題列下方；上方不放 `Locked` 那一行；下方保留 Item review，點表格的列跳到那件品項。
- 已結案的 Follow-up actions 只顯示做過的事；沒有時寫 `No follow-up actions.`。結案後不能收合（沒有 Hide details），標題後只寫結案時間。
- 照片：品項大圖點擊原地放大，影片原地播放並有音量；大圖下方的縮圖列不用 `+N`，全部列出、可以左右滑（確認頁名稱旁的 ThumbStrip 仍是 2 張加 `+N`）。影片放大時只有那支影片和播放控制，看照片時左右切換會略過影片。照片類型跟建單時的上傳欄位一致。對話訊息附圖時，訊息下方顯示縮圖，點了用同一個放大檢視。
- 載入：要向後端拿資料的都用 Skeleton，只在畫面上切換的不用。進頁（列表、零件頁、確認頁、單據頁）和換階段整區骨架；列表的篩選、搜尋（停止打字 0.3 秒後）、排序只換表格內容；第一次切到 Drafts、第一次打開訊息面板和 Conversation、料號搜尋時用骨架列。打開已載入的面板、切換品項不用。回應很快（約 150ms 內）時不顯示，避免閃一下。

### Item review 的捲動

- 只保留一個捲動區。左邊的照片和經銷商資料固定在畫面上，但不會自己捲；不管滑鼠在左邊還是右邊，往下捲都是整頁在動，確保使用者能看到下方的欄位。
- 照片跟著視窗高度縮放（最小 160px），讓左邊剛好放進底部列上面的空間。視窗太矮、左邊放不下時，左邊改成跟著整頁一起捲。手機上左右改成上下排，整頁一起捲。
- 位置要穩定：捲到頁面最底時，左邊不被卡片底邊推動；判定前後（右邊內容變長變短）左邊和 `Next` 的位置都不變。
- Issue description 太長時先收成三行加「…」，下面放 `Show more`。按了以後灰色資料區的高度和位置不變，內容在灰色區裡捲，並自動捲到說明開始的位置；沒有 `Show less`（2026-11-26），展開後就維持展開。在灰色區捲到底不會帶著整頁捲。換品項就收回。這是唯一的第二個捲動區，只在使用者自己按了才出現。
- 說明區不用 hover 浮動框，也不套全站的截斷提示（黑底 Tooltip、瀏覽器 title），避免同時跳出好幾種。
- 第一次按 `Accept` 或 `Reject` 時，下面會長出新欄位；如果新欄位有一部分在畫面外，頁面平順地往上捲一次，讓 Decision 那一列貼在品項標題下方。見「自動捲動」。
- 單號旁的複製按鈕和狀態標籤之間留 10px，hover 的底色不能貼到標籤。

## 建單流程的規則

- 零件頁：左邊是零件清單，右邊是選中零件的面板，寬 540px。面板開啟時清單保留全部欄位，放不下就橫向捲動，名稱不折行。
- 面板裡的順序固定：Resolution 和數量、Problem type、（有替代零件時的 AltPartCard）、Issue description、Part photos、分隔線、Bike photos。分隔線以上是這個零件，以下是整張單共用的。
- Resolution 用和單據頁一樣的三張圖示卡片（Replacement、Credit、Repair，13px 字）；Problem type 和 Quantity 在下一列，和卡片的欄線對齊（Problem type 佔兩張卡片寬）。選 Repair 時，Issue description 下方多一個必填 `Tracking reference`（`Carrier and tracking number`，最多 40 字），說明 `Ship the part to Giant for repair, then enter the tracking reference.`。確認頁的 Resolution 欄在 Repair 下方顯示這個單號。
- 整車照片（Frame number、Whole bike）只要傳一次。它出現在每個零件的面板裡，方便經銷商在同一個地方完成，但資料是整張單一份。
- 缺項分兩層：零件的缺項算在該零件；共用照片的缺項只算一次。清單和面板只在填完時顯示 `Ready`，沒填完不放標籤。按 `Review Claim` 時先帶到第一個沒填完的零件或照片格，標紅並顯示 Toast。
- 底部列和單據頁同一種排法：左邊是已選零件的縮圖，右邊只有 `Review Claim`。縮圖只有 Incomplete 和 Ready 兩種，整車照片沒傳時所有零件都不算 Ready。面板底部沒有 `Done`，關閉用 ×。
- 打開做到一半的項目（建單的零件、單據的品項）時，缺的欄位標紅，畫面捲到第一個缺的欄位並把焦點放上去。還沒開始和已完成的項目不標紅。
- 零件頁上方：產品圖 96×68、名稱和規格，沒有 `Change product`；選錯產品就刪除草稿再重新建單。下面一行是搜尋框（最寬 480px）和篩選，數量寫在表頭 `Product 20`。
- 草稿：建單途中自動存，每張單各一筆。按左上返回直接回列表，Toast 寫 `Your claim is saved as a draft.` 加 `View in Drafts` 連結，不問要不要離開。連結留在列表頁，切到 Drafts 分頁，剛存的那一列淡藍底亮約 2 秒；要繼續編輯從那一列點進去。標題右邊的 `Delete draft`（紅字加垃圾桶）先開確認框（`Cancel`／`Delete draft`），刪除後回到 Drafts 分頁並顯示 `Draft deleted.`；送出的單自動從草稿移除。
- 零件清單（2026-11-26）：Product、Category、Remarks，沒有 Stock 欄也沒有 `In stock` 篩選（BOM 是工廠料號，多半沒有庫存，Eric）。庫存只在零件面板標題下顯示（`料號 · 分類 · In stock`，缺貨時面板上方黃色提示），單據頁的替換零件也顯示。`Open claim` 標籤是連結：滑過黑底提示寫單號，點了在新分頁打開那張單；點有 open claim 的零件時提示 `TK-… is still open for this part. View claim`。名稱可以折行，不做橫向捲動。Remarks 最多兩行。
- 零件頁往下捲時，標題、搜尋列加表頭、右側面板都固定，左邊的搜尋區塊和右邊面板的頂端對齊；固定後搜尋區塊上方顯示卡片的圓角。面板上下各留 16px。
- 確認頁由上到下是 Product、Parts、Applicant and Customer；`Submit Claim` 一直可以按。
- 確認頁的底部列：勾選 `I confirm the claim information is correct *` 放在 `Submit Claim` 左邊，左緣對齊內容右欄；不放縮圖列，勾選框不鎖（2026-11-24）。
- 沒勾就按 `Submit Claim`：勾選區變紅，Toast 寫 `Confirm the claim information first.`。送出成功的彈窗只顯示 RMA number 和兩顆按鈕。勾選文字用 information 還是 application 還在等 Eric 確認。
- 確認頁的 Parts 卡片：表格直接接在標題下面，標題下不加分隔線。
- 確認頁的內容：零件的照片用 ThumbStrip 顯示在名稱右邊；Product 左邊是欄位清單、右邊是兩張整車照片，都可以點擊放大，不能在這一頁上傳。
- 確認頁的對齊：零件表格的第二欄、整車照片、Contact person 和 Customer Reference 都從卡片中線開始。
- 日期或期間的篩選一律預設「全部」。
- Create Claim 彈窗在桌機寬 800px。
- 查不到序號：輸入框下方一行紅字 `No product found for "X1234567".`，說明圖 `Not sure where the number is?` 留在原位不動。
- 查不到 Service BOM：結果區的空狀態（圖示、標題 `No parts list for <序號>`、一行說明），不能建單。
- Existing claims 讀不到：那一區原地放一句紅色提示 `Couldn't load existing claims. Reload claims`，只重新讀這一區；`Start Claim` 一樣可以按。
- Existing claims 表格和 Overview 同一種：RMA number、Submitted、Phase、Part；日期 `Nov 02, 2026`；期間順序 All history 在最前；整列可點。每一欄最長的文字後面留約 24px。
- Existing claims 的 Part 欄（2026-11-19）：收合時每列一行，第一個零件加灰色 `+5`；Part 欄最左邊放箭頭（和零件頁群組列同一個），點了展開全部零件，一行一個。只有一個零件的列留出箭頭的位置，零件名稱都從同一個位置開始。Part 表頭右邊有 `Expand all`／`Collapse all`（手機沒有表頭，放在期間分頁那一排右邊）。點零件名稱打開那張單、直接停在那個零件；點列的其他地方打開單據最上面。
- 說明圖撐滿圖片框的高度，上下不留白。
- 示範選單（原型專用）：點序號輸入框才列出 `Demo samples`，聚焦時不自動打開。號碼都是編的。
- 零件面板：Issue description 最多 300 字、沒有最少字數，空白時才顯示 `Describe the issue.`。數量不能超過這台車的用量，超過時顯示 `You can claim at most 1.`。照片和零件縮圖都可以點開放大。`Remove from claim` 紅字。
- 確認頁 Parts 表格欄位：Part、Problem、Issue description、Resolution、Qty（沒有 Stock，2026-11-26）；料號後面接分類，有 Remarks 的多一行。Customer Requisition 最多 100 字。

## 列表頁的規則

- 標題位置是兩個分頁：`All claims` 和 `Drafts`。`All claims` 的數字是總數。重新整理一律回到 `All claims`；只有刪除草稿後回到列表時直接打開 `Drafts`。
- 階段篩選在 Phase 表頭：滑桿圖示，點了開多選選單（`All phases` 加四個階段，各帶筆數），勾了就生效。選一個時表頭顯示階段名稱（太長用 `…`），兩個以上寫 `2 phases`，後面有 ✕ 清除。上方四張階段卡片是同一個篩選，可以同時亮好幾張。這一欄不排序。
- 第一欄是 `RMA number`。寬度不夠時表格橫向捲動，第一欄固定在左邊。桌機寬 166px（2026-12-10 從 150px 加寬，1201 也放得下 QIR）。
- RMA number 下面的灰字是來源，有 QIR 時接在後面：`Portal · 1 QIR`、`Portal · 2 QIRs` 加向下箭頭（一筆也一樣），點了開清單（做法和 `parts to be returned` 一樣）：每一筆左邊 40px 方框加 QIR 圖示，粗體 QIR number，下面零件名稱最多兩行；點了打開那張單並直接打開那一筆的 View QIR。搜尋框找得到 QIR number。
- RMA number 表頭有滑桿篩選：`All claims` 和 `QIR` 加數量，樣式和 Phase 篩選一樣；開啟時表頭變藍、旁邊出現 ✕，表格上方顯示結果數，和其他篩選同時成立。
- Drafts 分頁：只留搜尋框（`Search by serial number or product`）和 `Create Claim`，階段卡片變淡不能點。欄位是 Serial number、Product、Parts、Created by、Last edited；Created by 寫建立者的名字，自己建的也寫名字（範例是 `Jack Kirby`），不寫 `You`。最新編輯的在最上面，今天的寫 `Today, 14:20`。沒有動作按鈕，點整列打開草稿。
- 搜尋框的 placeholder 寫要找的東西：`Search claims`、`Search by serial number or product`。
- Drafts 的 Created by 和 All claims 的 Applicant 一樣：圓形縮寫、名字、Email。
- 單據頁的 Other claims 彈窗：
  - 標題後面是灰色圓底的總數（`Other claims on serial number G7GF06144 9`），標題下有和其他彈窗一樣的分隔線。
  - 上方只有一排：搜尋框（最寬 340px，`Search claims`）加期間分頁 `All history`、`Last year`、`Last 6 months`、`Last 90 days`、`Last 30 days`、`Custom`。分隔線到搜尋列、搜尋列到表格各 20px。
  - 欄位 RMA number、Submitted、Phase、Applicant、Line items。Phase 和 Line items 用表頭篩選（和列表頁的 Phase 一樣），Line items 篩 `Accepted`、`Rejected`、`Incomplete`，任一零件符合就列出。Submitted 可以排序。
  - Line items 每列狀態 tag 在左、零件名稱在右，tag 同寬讓名稱對齊。
  - 有篩選時表格上方一行結果數加 `Clear`；用 Custom 時後面接日期範圍（`· Oct 01, 2026 – Oct 31, 2026`）。
  - 彈窗固定高度，表格外框只包到最後一列，多的空間留在框外；放不下時在框裡捲動。寬螢幕欄寬固定，篩選後欄位不跳。
  - 整列點了開新分頁。
- 自訂日期範圍（Custom）：點 `Custom` 在它下方開一個浮層，上面 From、To 兩個欄位，下面一個月曆，最下面 `Cancel` 和 `Apply`。先點開始日再點結束日，中間淡藍底；按 `Apply` 才套用，Esc、點外面、`Cancel` 都不存。打開時月曆顯示今天所在的月份；Custom 一打開就變藍，取消後回到原本的期間。不要在期間分頁下面另外放一排日期欄位。
- header 鈴鐺的提示卡寫 `Get notified of new messages`，箭頭對準鈴鐺中間。
- 分頁的數字永遠是總數，不跟著搜尋變。有搜尋或篩選時，表格上方多一行小字寫結果數（`4 claims match “33”`、`5 claims match the filters`），後面接 `Clear`，清掉搜尋和所有篩選；0 筆時只顯示 `No claims match`。

## 卡片與表格

- 卡片之間、最後一張卡片到底部列都是 16px。內容比畫面短時底部列固定在最下方，中間的空白是正常的。
- 卡片最下方的元素如果有底色，要跟著卡片做下方圓角（卡片 12px、內層 11px），不然會把卡片的圓角蓋成直角。不要用整張卡片 overflow 裁切的方式處理，卡片裡的下拉選單會被裁掉。
- 卡片裡的表格內縮 20px，有 1px 外框和 12px 圓角（`radius-lg`），表頭淺灰底、13px（`text-sm`）粗體，列 14px、內容垂直置中（Overview、ERP order、確認頁 Parts）。整張卡片就是表格時（列表頁、零件清單）滿版不內縮。
- 上下疊在一起的表格（Replacements 和 Credit note）共用同一組欄位，沒有的欄位留空，讓每一欄上下對齊。金額欄和後面的狀態欄之間多留 12px。
- 只有一筆時標題後面不寫數字（`Parts`，兩筆以上才寫 `Parts 2`）。
- 欄位不多的表格（例如 Drafts）：欄寬依內容、正常間距從左排過去，右邊空著；表頭灰底和分隔線仍拉滿整張卡片。
- 同一張卡片裡的金額靠右對齊同一條線（包含結果列）；鉛筆和 `×數量` 放在數字右邊，不算在對齊線內。並排的控制項等高、上緣切齊。
- 「送出前還差什麼」用一個淺黃底（`#fffaf0`）、1px 黃框（`#ecd79f`）的區塊，標題 `Before this credit is sent`，一行一個條件，名詞開頭（`Returned part`、`Approval`）。`On hold` 只在 Status 欄出現一次。和替代零件確認卡同一個樣式。
- 選填欄位的 placeholder 寫成祈使句，句尾加 `(optional)`，例如 `Add a note to identify this claim (optional)`。
- 必填的勾選確認不加外框：主句一般內文顏色、字重 500，後面紅色星號，補充說明放在下方灰色小字。沒勾就送出時主句變紅。

## 圖示

- 全部是行內 SVG，24 的 viewBox、`stroke="currentColor"`、線寬 1.8 到 2，顯示 16px（header 圖示 18px）。沒有 icon font。
- 零件沒有照片時用類別線條 icon（輪組、花鼓、輻條、車架、頭碗、大齒盤、鏈條、培林、通用零件），線寬 1.3、顏色 `ink-icon-muted`，放在 `surface-muted` 的方格裡。
- Logo 用 `assets/Logos/logo.svg`，header 高 32px；不要重畫或換色。
- 篩選用滑桿圖示（兩條線各一個圓鈕），不用漏斗；三點只代表「更多動作」，不用在篩選。
- 可以改的數值用 pencil-line 圖示（鉛筆加底線），`brand` 色。刪除用垃圾桶，紅字。

## 動態

- 只用小幅位移加淡化：換頁內容 0.25 到 0.35 秒，送出成功的進場約 1.2 秒。彈窗 0.24 秒上移淡入。
- 常用的開關要快：Conversation 面板 0.14 秒滑入淡入、0.1 秒淡出，主內容寬度直接改變不做動畫；底部浮層 0.16 秒。不用誇張的展開效果。
- 每個動畫都要有 `prefers-reduced-motion` 的版本（直接顯示結果）。
- 滑過不改變游標的項目就不要有 hover 變化。
- 自動捲動：只在使用者做了動作、而且是帶他去下一步時才捲。只捲一次、只捲到剛好的距離、平順捲動。使用者正在打字、只是修改先前的選擇、或東西本來就看得到時不捲；減少動態的設定下直接跳到位置。目前用在兩處：第一次做出判定後讓 Decision 貼著品項標題；料號搜尋選單下面放不下時往上捲到剛好放得下（要捲太多會讓搜尋框被標題蓋住時，改成往上開）。
