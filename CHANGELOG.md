# Changelog

新的寫在最上面。每一批寫：改了哪個畫面、行為規則、文案、還沒決定的事。

## 2026-12-22 每個分頁進頁都有骨架

（Candace：「這些 tab，進去會需要骨架 loading」）
- Home、Service BOM、Parts、Documents、Firmware 進頁時約 0.9 秒顯示骨架，和 Claims 一樣；時間是代替 API 的示意。
- 有資料的區塊（清單、表格內容、詳細頁、標題旁的數量）變成灰色條，位置和真的內容一樣，線條、表頭、搜尋和篩選維持原樣，載完淡入。
- Home 的 Ask the assistant 和 Go to 是固定內容，不加骨架。Claims 維持原本的骨架列；Service BOM 的 AI 卡片用自己的 loading。
- 共用一段程式（nav.js），以後新增的頁面只要有 `is-loading`，就會套用。

## 2026-12-21 Service BOM 版本比對只在有顏色時出現

- 編輯中不顯示 `Compared with Revision X`，因為編輯時零件列不上色。存草稿或送審後才顯示。
- 顏色說明只列這一版有出現的（Added、Changed、Removed）；有修改的列才寫「Grey text shows what Revision X had.」。
- 範例：TCR Advanced Pro 1 2026 的 Rev B 多一筆刪除（F.Hub RD01F），可以看到 Removed。資料是編的。

## 2026-12-21 Service BOM 拿掉 Exploded view 連結

- 拿掉花鼓那一列的 `Exploded view`，因為還沒有圖，按了只有一行說明。BRD 沒有要求。等 Giant 確認有沒有爆炸圖、圖上的編號有沒有對到料號，再決定怎麼放。
- `Shared · used in 12 BOMs` 改成不能按的標籤。12 是編的。

## 2026-12-21 Service BOM 替代件用選的，不用打料號

- 按 `Add alternative` 直接打開零件選單，樣子和 Add part 一樣，用名稱或料號搜尋。一次選一個，選好就關閉並加進列表。
- Parts 有建議替代件時排在第一個，標 `Suggested by Parts`；每列有縮圖、名稱、料號和庫存。`Use it` 保留，按一下就套用建議。
- 不能選的零件排在最後，灰色並寫原因：`This part`、`Obsolete`、`Added`、`Current`。
- 選好後顯示縮圖、名稱、料號和 `Change`。類型、使用時機、最多三個都不變。
- 順序改用文字：第一個標 `Suggest first`，其他的有 `Make first`，按了移到最上面。拿掉上下箭頭和數字，因為看不出是在改順序。只有一個時兩者都不顯示。
- 類型下拉自己一行，`Interchangeable` 不再被截斷。`Add alternative` 旁邊寫 `1 of 3`，滿了寫 `3 of 3 alternatives`。
- `When to use it` 改叫條件，收成 `Add condition`，按了才在原地出現輸入框（提示字 `e.g. Disc frames only`）；沒寫就離開會收回。`Note` 同樣收成 `Add note`。已經有內容的直接顯示。
- 送審中的版本，沒寫條件的替代件顯示 `No condition given`，讓審核的人看得出來是沒寫。
- 選單只有一筆符合時，按 Enter 就選；Esc 或點外面關閉，不會留下空白的替代件。

## 2026-12-21 Service BOM 左邊列表

- 選中的車款左邊藍線從 3px 改成 2px。
- Add part、Add component 選單的零件名稱從 16px 改成 14px，和表格一樣（原本沒有設字級）。
- `No Service BOM yet` 改成灰框標籤，和 `Rev C · Released` 這類文字分開。不用警示色，因為多數車款都是這個狀態。

## 2026-12-21 Service BOM 上方固定，左右兩塊同高

（Candace：「往下滑的時候希望紅框可以固定位置」「下方 padding 都一樣，不會有的高有的低」）
- 平板和桌機（771px 以上）：頁面標題、左邊的搜尋和表頭、右邊的車款名稱都固定，左右兩塊各自捲動，頁面本身不捲。做法和 Documents 打開側面板時一樣。
- 兩張卡片一樣高，下緣離視窗底部 16px。內容少時，卡片下面留白。
- 操作後（展開、勾選、篩選）保留捲動位置；換車款時，右邊回到最上面。
- 手機不變，維持整頁捲動。

## 2026-12-21 AI 建議改成一張卡片，按一次就開始

（Candace：「照建議定，交給原型」。取代下面同一天那批的 `Use this`、Copy parts from 下拉和 `Start the Service BOM`。）
- 卡片 `Suggested BOMs to copy`：同車系最多 3 台，順序不變。每台分兩組：灰色小字寫有多接近（`1 year earlier · Different level`），隔 8px 再寫零件數和問題，問題前面有黃色警示圖示（`8 parts ⚠ 1 obsolete with no alternative, 1 not for all sizes`）。已經有替代件的停產零件不算；沒有問題就只寫零件數。
- `Start from this` 按一次就開 Revision A 草稿。按鈕都是白色；有兩台以上時，最接近的一台車名後面加 `Recommended`。草稿裡的 Copied from、檢查標記、What changed 預填都不變。
- `Other models with a Service BOM`：其他有已發布 BOM 的車款，收合在同一張卡片，點了原地展開，內容和按鈕跟上面一樣，不同車系寫 `Different series`，不同大類寫 `Different category`。超過 10 台先列最相近的 10 台，並出現搜尋框。
- 按下 `Start from this`：按鈕原地變成轉圈加 `Copying…`（約 0.8 秒），其他按鈕先不能按；進草稿後內容淡入，上方的 Copied from 提示亮一下。複製途中換車款就取消。失敗時在那一列寫 `Couldn't copy the parts. Try again`，示範網址加 `?as=bom&copy=fail`。`Start empty` 沒有東西要複製，直接進草稿。
- `Start empty`：開空白草稿。固定在卡片最後一列，前面寫「No BOM to copy from?」，寬度和 `Start from this` 一樣（126px）。
- 同車系沒有 BOM：保留 AI 標題，標題改成 `No BOM to suggest`，寫「No Propel has a released Service BOM yet, so there is nothing close to suggest.」和 `Start empty`，不列其他車款。
- 新的 revision 還沒改過任何東西時，按 Cancel 不再問要不要放棄；改過才問。
- Loading：1px 的藍色亮光沿著邊框慢慢繞，外圍有約 8px 的淡光暈，結束時 0.2 秒淡出；裡面是灰色骨架列，標題依序寫 `Looking for similar bikes…`、`Checking parts…`。原型約 1.5 秒，每次打開車款都出現；從草稿按 Cancel 回來時直接顯示結果；正式版照實際時間，不要故意拖慢。loading 時下面兩顆按鈕都能按。系統設定減少動態時都不動。
- 失敗：`Couldn't load suggestions. Try again`，其他車款一樣收合。示範網址加 `?as=bom&sug=fail`。
- 漸層邊框只用在這張卡片，其他 AI 區塊還沒決定。

## 2026-12-21 新的 Service BOM 有 AI 建議；標題列加 No Service BOM yet

**AI 建議複製哪一台**（Candace：「AI 放進實際工作裡」）
- 位置：還沒有 BOM 的車款頁，BOM owner 才看得到。沿用單據頁 Suggested fix 的卡片樣式。
- 內容：同品牌、同車系、有已發布 BOM 的車款，年份差一年以內的同等級優先，其他先看年份，年份差距一樣再選同等級（「一年」是原型先抓的，多久改款要問 Giant）；等級不同會寫「Different level, so parts may differ.」，寫原因、零件數、要檢查的零件和來源。同車系沒有就不顯示卡片。
- 要檢查的零件有兩種：已停產而且沒有替代件；只適用部分尺寸，這台車還有別的尺寸。
- `Use this` 只填好 Copy parts from，還是要自己按 `Start the Service BOM`。預設 `Don't copy`，不自動選。
- Copy parts from 的選項照相近程度排：同車系、同類型、同大類；同車系裡的順序和建議一樣，其他再看年份。`Don't copy` 現在可以選回來。
- 草稿上方寫「Copied from … · Rev B. 2 parts to check.」，零件列有 AI 標記；都處理完寫「All flagged parts checked.」，一個都沒標到寫「No parts flagged.」。加上替代件、刪掉零件，或按 `Mark as checked`，標記就消失。沒檢查完也能送審，審核的人看得到還有幾個沒檢查。
- What changed 先填好「First service release. Copied from …」，可以改。
- 這是我們的延伸提案，BRD 的 AI 範圍沒有寫。原型是照範例資料算的，沒有接真的 AI。
- 待問 Giant：AI 拿不拿得到新車的規格表。拿得到才能逐項比對零件。

**標題列加 `No Service BOM yet`**（Candace：「希望可以引導 user」）
- 在 Returned to you 左邊，灰色數字。按了只留這些車款並全部展開，再按一次恢復。和表頭 Status 的同名選項是同一個篩選。
- 只有 BOM owner 看得到，編輯時收起來。送審後數字減一，篩選留著，可以接著做下一台。
- 剛從產品主檔進來、還沒打開過的車款有藍點（範例：Defy Advanced Pro 1 2026、TCR Advanced 2 2026）。
- 修好：New BOM 拿掉後 Returned to you 變扁，改回和其他按鈕一樣 40px。
- 修好：「Shared · used in 12 BOMs」標籤露出瀏覽器預設的深色外框。

**範例資料**：補 Defy Advanced 2 2025（Rev A、B）和 Defy Advanced 2 2024（Rev A）的 Service BOM，都是編的。沒有 BOM 的車款從 24 台變 22 台。
- 備份：`bom.html`、`pages.js`、`README.md`、`CHANGELOG.md` 的 `.before-1221b`

## 2026-12-21 日曆選單和其他篩選統一；日曆按鈕置中

**單選選單統一**（Candace：「單選形式有兩種，可以統一嗎」→「照建議」）
- 全站規則：篩選選單單選用圓點、多選用勾選框；欄位下拉（按鈕上直接顯示目前的值）用淺藍底加勾。圓點是原型自己定的，Service Management 沒有寫。
- Service BOM 搜尋框右邊的日曆原本是欄位下拉的樣子，改成和 Status、Documents 的 Effective 一樣的圓點選單。
- 選單第一行灰色小標 `Effective date`；選項 `All dates`、`Last 30 days`、`Last 90 days`、`Last year`，數量在右邊。
- Status 和日曆共用同一段程式（`oneMenu`）。順便修好：選單開著時點頁面其他按鈕，第一下就有作用，不會只關選單。
- 備份：`bom.html.before-1221`

**日曆按鈕置中**
- Service BOM 搜尋框右邊的日曆按鈕，圖示原本偏左，滑過出現底色時看得出來（Candace：「hover 底圖設計歪一邊」）。改成置中，選了期間的藍底和選單打開時也一起修正。

## 2026-12-18 選中列改成淡藍底加淡藍框；Service BOM 在車款上開始

**Service BOM 在車款上開始，拿掉 New BOM**（Candace：「那不如直接用圖一的介面去加功能？」→「照建議」）
- 定案（Candace 12/18）：車款來自 Giant 的產品主檔，網站不建車款。開始 Service BOM 是幫一台已經存在的車加上零件清單。
- 拿掉標題列的 New BOM 按鈕和彈窗（Model 下拉、Start from）。
- 點還沒有 BOM 的車款，右邊寫「This model has no Service BOM yet.」，BOM owner 看得到：
  - `Copy parts from`，預設 `Don't copy (optional)`，選項是已發布的車款和版本，例如 `Defy Advanced 3 2021 · Rev C`。複製是原型推論，BRD 沒寫。
  - 主要按鈕 `Start the Service BOM`，按了直接進 Revision A 的草稿。取消就不留下。
- 車款樹表頭的 Status 篩選多一項 `No Service BOM yet`（範例 24 台），BOM owner 一篩就知道還有哪些車要補。
- 流程演練第一步、Q30、README 跟著改。
- 備份：`bom.html.before-1218b`

**選中列**（Candace：「被選中項目，他的底色會跟背景的淺藍很接近」→ 示意圖 A／B／C，選 B）
- 全站規則：打開右側面板或正在看的那一列，用很淡的藍底（`surface-selected`）加一圈 1px 淡藍框（`brand-line-soft`）。和 Revisions 列表選中的版本同一個樣子。
- Service BOM 車款樹：原本是 `surface-active` 淺藍底，和頁面背景太像。改成上面的樣子，左邊的藍線保留。
- Documents、Firmware 等有右側面板的表格：原本只有淡藍底，加上淡藍框。
- 選中列上的藍色標籤（in review）改回原本的淺藍底。12/17 改成白底是因為當時底色太深；現在底色很淡，淺藍標籤看得清楚。
- 示意圖：`_proposals/selected-row-ABC.png`（不在 git 裡）。
- 備份：`*.before-1218a`

## 2026-12-17 流程演練改成 logo 旁的 i；Revisions 預設收合；Service BOM 篩選精簡、狀態改成表頭篩選

**流程演練按鈕**（Candace：「prototype 左下角 button 變成一個 i，放在左上角 logo 右邊，小小的一個就好」）
- Service BOM、Documents、Home 三頁，左下角的深色按鈕改成 logo 右邊一顆 22px 的 i（先做 28px，Candace：「再小一點」），灰色虛線圓框，滑過顯示「Prototype 流程演練」。
- 點 i 打開或關上說明卡；打開時 i 變成藍色。桌機的說明卡照舊停在左側，平板從 i 下方打開，手機照舊從下方升起。
- 拿掉隱藏用的 ×，和按 G 叫回來的鍵。

**藍底列上的標籤**（Candace：「底色會跟背景太接近」）
- 選中的列是淺藍底，in review 標籤也是淺藍，所以糊在一起。全站規則：選中列（`aria-current`）上的藍色標籤改用白底。

**Revisions 預設收合**（Service BOM、Documents）
- 只顯示一行：`Revisions · Rev C · Released · 日期 · Locked on 3 claims`，最右邊 `3 revisions ⌄`。點這一行或數字展開版本列表，再點收回。
- 正在看哪一版，這一行就寫哪一版。展開的狀態在這次瀏覽裡跟著車款或文件記住。
- 有進行中的版本，這一行加一個藍字連結 `Rev D in review`，點了直接打開那一版。編輯中不顯示。

**Changed、Reviewed、Effective from 收進 Revisions**（Candace：「這一區也想收起來，放在 Revisions」）
- Service BOM 的 Changed／Reviewed／Effective from，和 Documents 的 Uploaded／Reviewed，改成展開 Revisions 後才看到，放在版本列表上面。

**Service BOM 左邊篩選**（Candace：「All models 拿掉，Effective date 可以放進 search bar 裡面嗎？右邊有一個日曆 button」）
- 拿掉狀態下拉（All models／Revision in review／Draft or returned／Released only）。
- Effective date 改成搜尋框右邊的日曆按鈕，點了打開同一份選單：Effective on any date、last 30 days、last 90 days、last year，後面帶數量。選了任何一個期間，按鈕變藍；上方照舊寫「N models match · Clear」。
- 搜尋框的清除 × 移到日曆按鈕左邊。
- 狀態篩選改放在車款樹的表頭（下一段）。

**車款樹加表頭，狀態改成表頭篩選**（Candace：「照建議做」；補回 BRD BOM 05「Filter by revision, status, and effective date」）
- 車款樹上方加一列灰底表頭：左邊 `Model`，右邊 `Status` 加滑桿圖示，和 Documents 表頭篩選同一個樣子。
- 點 Status 打開選單，一次選一個：All statuses、In review、Draft or returned、Released only，後面帶數量。選了就套用並收起；用方向鍵可以邊選邊看結果，Enter 或 Esc 收起。
- 有篩選時，表頭寫選中的狀態、變藍色，後面一個 × 可以清掉；上方照舊寫「N models match · Clear」。
- 選單開在最上層，不會被卡片裁掉。這次瀏覽裡記住選擇，回到列表時還在。
- 選項名稱原本是 All models、Revision in review，改成 All statuses、In review，放在 Status 表頭下比較好懂。
- 備份：`bom.html.before-1217b`

**Returned to you 搬到標題列**（Candace：「位置是希望跟 doc 那邊差不多，搬到 New BOM 旁邊」）
- BOM owner 的 Returned to you、Approver 的 Needs your review，改放在標題列最前面，在 New BOM 和這台車的按鈕左邊，高度和旁邊的按鈕一樣。手機的車款頁不放。
- 流程演練裡的「在左邊篩 …」改成「按標題列的 Returned to you／Needs your review」。

**What changed 收進 Revisions**（Candace：「照建議」）
- Released、Superseded 的 BOM 版本，Published、Superseded、Withdrawn 的文件版本：What changed 不再獨立一段。改成 Revisions 那一行的灰字摘要，太長用 `…` 截斷。展開後在最上面看完整文字。
- In review、Draft、Returned 和編輯中：What changed 照舊獨立顯示，Approver 核准前要看。
- Documents 的第一版沒有 What changed，這一行就不加摘要。
- 備份：`*.before-1217c`

**Add part 改成搜尋清單**（Candace：「這邊會秀東西嗎？清單，像是圖二這種」→「照建議做」；照 Service Management 的 Add component）
- 草稿裡按分組列的 Add part、總成列的 Add component，打開一個浮在最上層的面板，不再是只能輸入完整料號的那一列。
  - 上面寫「Parts in Front wheel」或「Components of R.Hub R29-R …」，下面是搜尋框，名稱或料號都可以搜。
  - 每列有勾選框、縮圖、名稱、料號，右邊是零件狀態：Active 或紅色 Obsolete（BRD BOM 06）。不放庫存和價錢，建 BOM 用不到。
  - 勾了就加進草稿，數量先帶 1，在表格那一列改。取消勾選就拿掉。
  - 已經在 BOM 裡的零件寫 Added，不能再勾，當場擋掉重複（BRD BOM 02）。
  - 在總成底下加時，自己有零件的總成不列出來，維持最多三層。
  - 底部寫「N parts added · Done」。按 Done、Esc 或點外面都會關上。下方空間不夠時往上開。
- 拿掉原本的料號輸入列（Part in … / Qty / Add / Cancel）和它的錯誤訊息。
- 空白 BOM：零件表最上面加一句「Add parts to each group.」。（概念分析建議）
- 順手修：空白草稿時，表格最後一列把卡片下方的圓角蓋成直角。
- New BOM 彈窗不變：只選車款和從哪一台複製，零件在草稿裡加（BRD BOM 01）。
- 備份：`bom.html.before-1217d`

**拿掉 Open Revision D (in review)**
- BOM owner 頁首的這顆按鈕拿掉，改用 Revisions 那一行的連結。沒有進行中的版本時，`Start a new revision` 照舊。

## 2026-12-16 Service BOM 改回左右並排；車款標籤修正

**Service BOM 左右並排**（Candace：「之前的左右版本比較好，左邊樹狀右邊是內容」）
- 寬度 771 以上：左邊是車款樹，桌機 360px、平板 300px；右邊是打開的車款，同一頁。
  - 左邊的搜尋框、兩個篩選、Returned to you 按鈕由上往下排。車款列的版本狀態排在車名下面。
  - 正在看的車款，在左邊用選取底色加左側藍線標出。
  - 點左邊另一台車，右邊就換成那台；網址改成 `#車款`，不會多一筆瀏覽紀錄。編輯中換車，會先問要不要放棄修改。
  - 打開頁面時先顯示 Defy Advanced 3 2021。
  - 頁首寫「Service BOM 27」，卡片裡再寫一次車名。New BOM 還是在頁首的最左邊。
- 寬度 770 以下：維持列表頁 → 詳細頁，詳細頁有返回箭頭。
- 流程演練的文字改回「在左邊篩」。
- 備份：`bom.html.before-split`

**車款標籤修正**（Documents 上傳表單）
- 標籤原本用 50% 的圓角，太寬的標籤會變成橢圓形。改成膠囊形。
- 整年的車都選了時，合併成一個標籤，例如「All 2026 models (17)」，點 × 就一次移除那一年的車。
- 車款樹的搜尋框，字從 16px 改成 14px，和列表的搜尋框一樣。原因是彈窗不會繼承列表的字級。
- **點了才展開**（Candace：「照這個建議改成『點了才展開』」）：
  - 上傳表單裡，Applies to 平常是一個欄位：已選的車排成標籤，後面接輸入框。沒選時寫「Model, frame or part number」，選了之後寫「Add a model」。
  - 點欄位或開始打字，下方就展開車款樹。浮層開在最上層，不會被彈窗的底部列蓋住；下方空間不夠時往上開。
  - 點外面或按 Esc 收起，彈窗不會跟著關。收起時清掉打到一半的搜尋字。移除標籤時不會展開。
  - 列表表頭的 Applies to 篩選照舊，本來就是點了才出現的樹。
  - 沒有加「全部展開／收合」和其他篩選。
- Applies to note 的 placeholder 照設計系統的規則，改成「Add a limit, like tubeless-ready wheels only (optional)」。
- 備份：`docs.html.before-mtcombo`
- **標籤收成選到的那一層、搜尋框固定**（Candace：「照這兩個建議改」）：
  - 搜尋框固定在 Applies to 下方，已選的標籤排在搜尋框下面，選再多搜尋框也不會移動。
  - 標籤代表「整個選到的最高一層」：整年是「All 2026 models (17)」，整個品牌是「2026 Giant (13)」，整個類別是「2026 Liv Road (2)」；只選了一層裡的幾台車，就列車名。
  - 點標籤的名稱，就打開車款樹、展開到那一層並捲到最上面，那一列會亮一下。點 × 移除整組。
  - 搜尋框的 placeholder 固定是「Model, frame or part number」，不再換成「Add a model」。
- 備份：`docs.html.before-mtgroup`
- **整列都可以點**（Candace：「點擊範圍應該要整列，不要只勾 checkbox」）：
  - 原因：按在名稱上時，焦點會移到彈窗本身，車款樹以為是點到外面就收起來，所以勾不到。
  - 現在點一列的任何地方都會勾選或取消，包括右邊的數字和空白處。左邊的箭頭還是只負責展開和收合。
  - 滑過整列時，游標是手指。
- 備份：`docs.html.before-rowhit`
- **All models 也寫數量**（Candace：「all 也要寫數量，然後點擊 pill 會展開」）：
  - 上傳表單的車款樹，All models 那一列右邊寫 27，標籤寫「All models (27)」。
  - 點「All models (27)」標籤，會打開車款樹並捲到最上面，All models 那一列亮一下，和其他標籤一樣。
  - 列表表頭的 Applies to 篩選不變，All models 那一列寫的是文件數 23。
- 備份：`docs.html.before-allcount`
- 備份：`docs.html.before-tagfix`

## 2026-12-16 Documents：Applies to note（選填備註）

Candace 說「加回選填備註」，規格見 `docs-applies-to-model-tree.md` 的「補充」一節。

**做了什麼**
- **表單**：上傳表單和新增版本，車款樹下方多一個選填的「Applies to note」欄位。
  - 單行，最多 80 字，placeholder 寫「Optional, e.g. Tubeless-ready wheels only」。
  - 新增版本時帶入上一版的備註。
- **只用來顯示**：備註不參與搜尋，也不參與「同語言、同車款」的取代規則。
- **列表**：Applies to 欄寫「All models · Tubeless-ready wheels only」，一行放不下就截斷，滑過顯示全文。
- **閱讀頁**：備註顯示在車款清單下方，是一行灰字。
- **從單據打開時**：「Your claim’s bike」下方改寫「Check: Bikes with the R29-R rear hub」，只是提醒，不會自動判斷。
- **What changed**：前後兩版的備註不同時，也會列出來。

**放回的資料**
- GD-0233：Tubeless-ready wheels only
- GD-0207：Bikes with the R29-R rear hub
- GD-0177：All claims，先照原文，要改成更清楚的字等確認。
- 原本的年份寫進備註：
  - GD-0260：2024–2026 models
  - GD-0098：2021–2026 models
  - MAN-0342：2022–2024 models
  - GD-0190：2022–2026 models
  - GD-0118：2023–2026 models

**檢查**
- 列表上 GD-0233、GD-0207、MAN-0342 的備註都顯示出來，滑過會顯示全文。
- 搜尋備註裡的字不會命中。
- 新增版本會帶入備註；全新上傳時，備註是空的。
- GD-0207 從單據打開時，顯示「Check: …」。
- 都沒有錯誤。

**備份**：`docs.html.before-apnote`

## 2026-12-16 Firmware：用車款搜尋

Candace 選了「只讓搜尋認得車款」，表單不加欄位。

**原因**：Firmware 沒有 Applies to 欄位。一個版本是用 Product（RideControl Go、SyncDrive Pro motor、EnergyPak battery）和 Hardware 來定義，能不能裝，看的是零件和硬體版本，不是哪一台車。

**做了什麼**
- 搜尋框可以輸入車名或車架編號，列出這台車上的零件可以用的韌體。
- 只搜到一台車時，結果行寫「7 releases work with Trance X 29 2 2026」。
- 搜尋框的 placeholder 改成「Search firmware or model」。
- 「哪台車用哪個零件」的對照表放在 `pages.js`（`SP.PARTS_ON`），是編的：
  - SyncDrive Pro motor：Trance X 29 2 2026、Trance X 29 1 2026，和 GD-0241 一致。
  - RideControl Go、EnergyPak battery：Trance 的 2025、2026 年車款，和 SB-26-009 一致。
- 表單、表格、面板都沒有改。

**檢查**
- 以 Content owner 搜尋 FR-006，列出 7 筆；以 Dealer 搜尋，只列出它看得到的 3 筆。
- 搜尋「Defy」沒有結果，因為範例資料裡 Defy 沒有電動零件。
- 搜尋零件名稱的結果照舊。
- 都沒有錯誤。

**備份**：`*.before-fwmodel`，firmware.html、pages.js。

## 2026-12-16 Documents：Applies to 改用 Service BOM 車款樹

照 `docs-applies-to-model-tree.md` 做（Candace 看過提案後說：「要，交給原型」）。

**原因**：Applies to 以前只能勾 Defy、TCR、Trance 這種車系，年份寫在另一個自由文字欄。所以搜尋「Defy Advanced 3」找不到文件。

**共用車款目錄**
- 車款目錄從 `bom.html` 搬到 `pages.js`（`SP.CATALOG`），Service BOM 和 Documents 用同一份。
- 新增 4 台車，都是編的、沒有 BOM：Defy Advanced 2 2021、Defy Advanced 2 2024、TCR Advanced Pro 1 2024、TCR Advanced Pro 1 2025。
  - 加在目錄最後面，所以原本的車架編號不變。
  - Service BOM 列表因此多一個 2024 年份，2025、2021 年份裡也各多一台。

**上傳表單、新增版本**
- Applies to 改成車款樹，層級和 Service BOM 列表一樣：年份 → 品牌 → 類別 → 車種 → 車款。
- 上方有搜尋，可以找車名、車架編號或料號。
- 勾年份或群組，就勾選底下全部的車；只勾了一部分時是半勾，旁邊寫「2 of 3 selected」。
- 已選的車排在樹上方，顯示成標籤，點 × 移除。
- 拿掉「Model years or detail」自由文字欄。
- 新增版本時，帶入上一版選的車。

**列表**
- Applies to 欄顯示第一台車，其他寫「+N」，滑過顯示全部。
- 搜尋也會比對適用車款的車名、車架編號，以及這些車的 BOM 裡的料號。
  - 搜到車名時，標成 All models 的文件也會列出來，因為它們適用每一台車。
- 搜尋只命中一台車時，結果行寫「6 documents apply to Defy Advanced 3 2021 · Open its Service BOM」。那台車沒有 BOM 時，不顯示後半句。
- 命中的字用淡黃底標出。
- 表頭的 Applies to 篩選也改成同一棵車款樹，每台車旁邊寫有幾份文件。

**詳細面板**
- Service BOM 分頁列出的是適用車款中有 BOM 的那幾台。
- 標成 All models 的文件，照原本連結的 BOM 列出。

**閱讀頁**
- 右欄的 Applies to 一台一行。有 BOM 的車，右邊有「Service BOM →」連結；沒有的寫「No BOM yet」。Dealer 看不到這兩種標示。
- 從單據頁打開文件時（Related documents，或 AI 的來源），網址會帶上 `claim=`。閱讀頁就多一行：
  - 適用時寫「✓ Your claim’s bike: Defy Advanced 3 2021」。
  - 不適用時用黃字寫「Your claim’s bike is not listed.」。
- 原型裡每張單的車，都是範例的 Defy Advanced 3 2021。
- 修正：上一批做的內文料號連結沒有樣式，顯示成瀏覽器預設的藍色。現在改成品牌色、粗體加底線。

**資料轉換**：原本 23 筆文件版本的適用文字，都轉成了車款清單。對不上或有改動的地方：
- GD-0233 tubeless-ready wheels、GD-0177 all claims、GD-0260 2024–2026、GD-0098 2021–2026：改成 All models。原本的說明拿掉了。
- MAN-0342 TCR 2022–2024、GD-0190 2022–2026、GD-0118 2023–2026：目錄裡沒有 2022、2023 年的車，所以只選到 2024 年以後的車。
- GD-0207「bikes with the R29-R hub」：照原本的文字，選 Defy Advanced 3 2021 和 Trance X 29 2 2026。不會從 BOM 自動帶入。
- TQ-2026（2026）、GD-0150（2025）、SB-26-004（2025 models）：選那一年全部的車。

**不在這次**
- 上傳時打料號，自動勾出用到這個零件的車。
- 用序號查車款。
- Firmware 的 Applies to 還是車系，沒有動。

**檢查**
- 搜尋「Defy Advanced 3」：6 份文件，結果行有 Open its Service BOM，命中的字標黃。
- 搜尋車架編號 FR-021、料號 1520-M629R，都找得到文件。
- 篩選選 2024：表頭寫「2 models」，列出 11 份文件。
- 上傳表單：
  - 沒選車就送出，出現「Choose at least one model.」。
  - 勾 2026 選到 17 台，移除一台後變成半勾，寫「16 of 17 selected」。
  - 搜尋 FR-021 會留下那一台。
- SB-26-014 新增版本時，帶入 2 台車。
- 閱讀頁：
  - SB-26-014 從單據打開，顯示 ✓。
  - GD-0241 從單據打開，顯示黃字。
  - Dealer 看不到 BOM 連結。
- Service BOM 列表正常。
- 同一組車款永遠照目錄排序存成同一段文字，所以「同一份文件、同一組車款」的判斷（Publish 只取代同語言舊版、新增版本）照樣有效。GD-0241 核准時，英文 Rev 1 仍保持 Published。
- audit-polish 跑了列表、閱讀頁、上傳表單、Service BOM 列表，都沒有要修的。
- 都沒有錯誤。

**備份**：`*.before-mtree`，6 個檔：docs.html、nav.js、pages.js、pages.css、bom.html、ticket.html。

## 2026-12-16 Documents 好用度修正 11 項

照 `docs-usability-fixes.md` 修（Candace：「其他可以先修」）。「Applies to 改用 Service BOM 車款樹」不在這次，要先看提案。

**Bug**
1. **閱讀頁標題列**：在右欄按核准、退回或撤回後，標題下的狀態、「Open Rev N, in use」、Status、版本下拉，都會跟著更新。原本核准後還寫 In review。
2. **欄位錯誤**：欄位改了，該欄的錯誤字就清掉，和 SM 一樣。寫在 `pages.js`，全站的表單都適用。單選題選了也會清掉錯誤。

**還剩什麼**
3. **Needs your review**：審核人回列表時，按鈕還是按下的狀態，存在 `sp-docs-need`。
4. **核准或退回之後**：Toast 寫「GD-0241 Rev 2 published.」，後面接一個「Next to review」連結，點了打開下一份待審。在列表會開面板，在閱讀頁會開閱讀頁。沒有下一份時寫「… Nothing left to review.」。`nav.js` 的 toast 因此多了一個參數，可以在訊息後面放一個動作。

**防呆**
5. **重複文件**：上傳時，Title、Type、Applies to 和現有文件相同或很像，就在標題下方提示「MAN-0412 Defy service manual 2026 already exists (Rev 7 in review).」。提示不擋送出。
   - 那份文件沒有進行中的版本時，連結寫「Add a revision instead」，點了打開新增版本。
   - 有進行中的版本時，連結寫「Open Rev 7」。因為這時候不能再新增版本。
6. **語言版本並列**：
   - 核准時，只取代同一個語言、同一組車款的舊版。GD-0241 匈牙利文 Rev 2 核准後，英文 Rev 1 還是 Published。
   - 列表的 Language 欄寫「Hungarian, English」。
   - 閱讀頁的語言旁邊，可以點另一個語言切換過去；「in use」只看同一個語言。
   - 新增版本時換了語言，Language 下方提示「This adds a Hungarian version. The English version stays.」。
   - 流程演練第 4 步的文字也改了。
7. **Publish 確認框寫出影響**：會取代哪一版、哪一版保持 Published、Who can see it、Effective from。
8. **Who can see it**：新上傳的文件預設不選，必填，沒選時紅字寫「Choose who can see it.」。新增版本時沿用原本的設定。

**直接到**
9. **料號連結**：閱讀頁內文裡的料號，點了打開 Parts 的那一筆，網址是 `parts.html?part=料號#料號`。

**一致**
10. **新文件編號照類型**：MAN-、GD-、SB-26-，取同類型最大號加 1。例如新增一份 Guide，會是 GD-0312。
11. **1201 以上不橫捲**：列表放不下時，Applies to 欄縮窄，最窄 160px，文字用 … 截斷，滑過顯示全文。1200 以下照舊橫捲。審核人看到的列表，原本在 1440 寬多出 92px。

**檢查**
- 以 Approver 在閱讀頁核准 GD-0241：標題變 Published，英文版保持 Published，Toast 有 Next to review，點了打開 MAN-0412 Rev 7。
- 從閱讀頁回列表，Needs your review 還是按下的。
- 上傳表單：空白送出出現 5 個錯誤，打字後 Title 的錯誤清掉；重複提示出現；新增 Guide 的編號是 GD-0312。
- SB-26-014 內文的 3 個料號都變成連結。
- 1440 寬：Approver 和 Content owner 的列表都剛好放得下。
- 都沒有錯誤。audit-polish 跑了列表和閱讀頁，5 個寬度都沒有要修的。

**備份**：`*.before-docfix`，四個檔：docs.html、nav.js、pages.js、pages.css。

## 2026-12-15 單據頁的替代品改讀單據鎖住的 BOM 版本（A 方案）

Candace 選了 A：「用 A，照鎖定版本」。

- **卡片從哪裡來**：替代品卡片改從這張單鎖住的 Service BOM 版本讀，不再用單據頁自己的清單。
- **什麼時候出現**：照 SM 的 AltPartCard，原零件在 BOM 是 Obsolete、而且這個品項的處理方式是 Replacement 才會出現。
- **Rev C 的單**：沒有替代品卡片，只有 Manual compatible part。
- **Rev D 的單**：Rev D 核准，單據按「Use Revision D」之後，R29-R 會出現 1 張 M629-R 卡片。
  - Remarks 照 BOM 寫：「Disc 142x12 frames only · with freehub body 1529-165DQ2-03」。
  - 價錢和庫存從零件目錄讀。
- **拿掉的**：
  - 三個編出來的料號：152A-11SP12-02、1520-R29R-0002、1520-R29R-0003。
  - 花鼓座的替代品。
  - 這三個料號的 Remarks。
- **用詞**：「Use Revision」的理由選項改成「Alternative approved in the new revision」。
- **檢查**：
  - 7C2A 示範單還走得通：品項 3（R29-R）選 Replacement、Accept 後，只有 Manual compatible part，可以打開手動輸入。
  - 到 Service BOM 核准 Rev D，回單據按 Use Revision D，出現 M629-R 卡片，5,900，Out of stock。
  - 沒有錯誤。
- **備份**：`ticket.html.before-altA`。

## 2026-12-15 AI 助理的回答不再是整段文字

照 `ai-answer-formats.md` 和 `ai-followups-warranty.md` 的最後一節做（Candace：「要，交給原型」）。只改了 `nav.js`。

- **五種格式**。每種都是先一句粗體結論，再接可以點的列，數字做成標籤或數字塊：
  - A 事實列：替代件、文件、韌體。
  - B 工單卡：512A。
  - C 小表格：M629-R 各倉庫的庫存。
  - D 數字塊：Credit 和 ERP。
  - E 提示列：拒絕查詢、問序號、找不到序號、沒有答案。
- **追問**：
  - Rounded teeth：結論「Replace the whole rear hub.」，下面兩列：
    - R29-R：Obsolete，3 available。
    - M629-R：Alternative · Rev D in review，加 freehub body 和 disc 142x12 only；庫存「0 · 40 on Dec 04」，旁邊有 07:40 的小警示，滑過顯示原因。
    - 最後一行：「Until Rev D is released, the BOM owner decides.」
    - 拿掉黃色的過時框，也拿掉「Rev C has no approved substitute」。
  - Torque：兩列數值，加一行「TQ-2026 is in review, not used.」。
  - Hungarian：維持原樣。
- **「What can replace the R29-R rear hub?」**：和追問用同一組兩列。
- **用詞**：AI 的文字全部改用 alternative，nav.js 裡已經沒有 substitute。
- **不變**：主回答（後花鼓卡片）、來源清單、句尾編號、Was this right?。
- **AI 面板自己帶標籤樣式 `.ai-tag`**：Claims 列表和單據頁沒有載入 pages.css，原本的 sp-tag 在那兩頁不會有顏色。
- **找不到序號之後**：繼續等序號，按 Try again 會回到輸入框。
- **檢查**：
  - 在 Claims 列表問了 16 題，涵蓋 ops、logistics、approver、dealer、quality、content、finance 七個角色，都沒有錯誤。
  - 逐張截圖看過，沒有被裁掉的文字。
  - audit 有兩個 ✗：鈴鐺和帳號選單被 AI 面板蓋住。改之前的版本跑出來也一樣，是已知的誤判。
- **備份**：`nav.js.before-aifmt`。

## 2026-12-15 Service BOM 詳細頁的版本區照 Documents

照 Documents 的 Revisions 做（Candace：「要，交給原型」）。

- **Revisions 清單**取代三樣東西：Revision 下拉、標題旁的狀態標籤、最下面的 Revision history。
  - 清單放在車款資料下方，最新的在最上面。
  - 每列有四欄：Rev、狀態標籤、日期、理由的第一句。
  - 被單據鎖住的版本，右邊多寫「Locked on N claims」，數字含從單據頁移過去的單。
  - 點一列就切到那個版本。
  - 超過 5 個版本時，先顯示 5 個，再加「Show all N revisions」，展開後在 5 列高的框裡捲。目前範例資料都不到 5 個。
  - 編輯中：正在改的那列寫 Editing，其他列不能點。
- **紀錄**分成兩格，Documents 也是兩格：
  - Changed：誰改的、什麼時候改的。
  - Reviewed：In review 時寫 Waiting for review。退回時寫誰、Returned 加日期。核准時寫誰、Approved 加日期。還沒送審時寫 Not sent for review。
  - 已發布和已取代的版本，再加一格 Effective from。
- **What changed**：原本的「Reason for this revision」改名，每個版本都顯示。
- **Compared with Revision C**：比較另外成一段標題，放在 What changed 下面，內容是變更數量和圖例。
- **核准**：Effective from 另外存，不再蓋掉修改日期。
- **退回**：記下退回的人和日期。紅色提示改成「Returned by Gábor Tóth: …」，原本寫 the reviewer。TCR Rev B 範例補上退回日期 Nov 16。
- **流程演練**：第 4 步的文字改成「Revisions 清單仍可打開舊版」。
- **檢查**：
  - Defy：D、C、B 三列，鎖單數 3 和 1。點 C 看到 Approved 和 Effective from。
  - Defy：核准 D 之後 C 變 Superseded；退回 D 之後顯示 Returned 和日期。
  - Trance：編輯時 Rev G 寫 Editing，其他列不能點。
  - TCR：Reviewed 顯示 Returned Nov 16。
  - 390 寬沒有橫向捲動，都沒有錯誤。
  - audit-polish 跑了 5 個寬度，沒有要修的。390 寬時理由第一句會截斷，完整的句子在 What changed。
- **備份**：`bom.html.before-revs`。

## 2026-12-15 Service BOM 列表的 Needs your review／Returned to you

照 Documents 做（Candace：「要，交給原型」）。

- **按鈕**：放在列表工具列右邊。
  - Approver 看到「Needs your review N」，BOM owner 看到「Returned to you N」。
  - N 是 0 時不顯示。其他角色沒有這個按鈕。
- **按下**：
  - 樹只留輪到你的車款，並全部展開。
  - 上方一行寫「1 needs your review · Clear」或「1 returned to you · Clear」。
  - 原本的狀態篩選和生效日篩選都保留。
- **藍點**：車款縮圖右上角有藍點，打開過就消失。
  - 和鈴鐺共用 SP_WORK，存在 localStorage `wc-msg-read-v1`。
  - key 是 `BOM-defy-D`、`BOM-tcr-B`。
- **打開**：Approver 直接停在 In review 的版本。BOM owner 也一樣，直接停在 Returned 的版本。
- **回列表**：按鈕狀態和篩選都保留，重新整理也還在（`bm-list-v1`）。
- **鈴鐺**：
  - `nav.js` 的 WORK 加上兩筆：
    - Approver：Defy Advanced 3 2021 Rev D，Sent for review。
    - BOM owner（新的 `bom` 角色）：TCR Advanced Pro 1 2026 Rev B，Returned。
  - 各頁的訊息選單：BOM 待辦標成「Service BOM」，點了打開 `bom.html#車款`。改了 admin、bom、docs、firmware、home、index、parts、ticket 八頁。
- **編輯中放棄修改後回列表，捲回最上面**：修好了。確認框關掉時會把焦點還回去，所以畫面捲到頂。現在等它關完，再捲回原本的位置。
- **用詞**：Defy Rev D 的理由從 substitute 改成 alternative。
- **檢查**：
  - Approver：按鈕、篩選、藍點、打開停在 D、回列表狀態還在、藍點消失。
  - BOM owner：Returned to you，打開停在 B。
  - Ops 沒有按鈕。
  - 首頁鈴鐺有 BOM 待辦，點了打開 Defy。
  - 放棄修改後捲回原本的位置。
  - 都沒有錯誤。audit-polish 在 1440、1201、1200、771、390 都沒有要修的。
- **備份**：`*.before-bmneed`，九個檔。

## 2026-12-15 Service BOM 詳細頁的零件層級、替代件對齊 SM

Candace 說「照建議定」和「照 SM 修正」。規格是概念分析的 service-bom-parts-tree.md 和 service-bom-sm-alignment.md，兩份衝突時以後者為準。

- **三層**：
  - 第 1 層是分組（Item group）：Rear wheel、Front wheel、Drivetrain。不能訂，沒有庫存。
  - 第 2 層是零件，或可以整組換的總成。
  - 第 3 層是總成底下的零件，沿用 SM 的 COMPONENTS。
  - R.Hub R29-R 現在是總成，原本平放的花鼓座、兩個端蓋、軸承放到它底下。總成列寫「4 parts」。
- **展開**：
  - 預設分組展開、總成收起。按箭頭展開或收起，換車才重設。
  - 找零件、勾 Show changes only、從 AI 來源（`?hl=`）進來、按 Add component 時，會自動展開需要的地方。
- **工具列**，放在零件表上方：
  - **Find a part in this bike**：用料號或名稱找。沒有結果時寫「No part matches “x”. Show all parts」。
  - **尺寸**：預設 All sizes，可以選這台車的尺寸。選了以後，不適用的零件會隱藏，寫「1 part hidden for size M. Show all sizes」。
    - 從工單（`?rev=`）或 AI 來源（`?hl=`）打開 Defy 時，自動選 XL，寫「Size XL from serial G7GF06144.」。
    - 也可以用 `?size=` 指定尺寸。
    - 編輯時固定是 All sizes，並寫明原因。
  - **Show changes only**：只在比對時出現，只留有改的零件和它們的上層。
- **比對的小點**：下層有改時，分組或總成旁邊加一個黃點，aria-label 是「Contains changes」。
- **編輯**：
  - 分組列有「Add part」，總成列有「Add component」。按了在那一層底下原地出現一列料號和數量，有 Add 和 Cancel。原本表格下方的「Add a service part」拿掉。
  - 擋三種情況：
    - 把總成加到自己底下：「A part can't be added under itself.」
    - 把有自己零件的總成加到總成底下（會變第 4 層）：「This part has its own components. A Service BOM has three levels at most, so add it to a group.」
    - 料號已經在 BOM 裡。
  - 第 3 層沒有 Add。刪掉總成會連它底下的零件一起刪。
  - 沒有零件的分組在編輯時也會顯示，所以空白的新 BOM 也能加零件。
- **尺寸資料**：Chainwheel FC-4700 從備註「For size XS/S」改成資料欄位，替代件欄顯示「Sizes XS, S」。TCR Rev B 的 chainwheel 只適用 M。這些都是編的。
- **只畫示意、不能操作**：R.Hub R29-R 列上有「Shared · used in 12 BOMs」和「Exploded view」，按了在下方原地展開一句說明，不開彈窗。12 是編的。
- **替代件對齊 SM**：
  - 每個零件最多 3 個，有順序，第 1 個是優先建議。
  - 編輯：每個替代件一塊，有編號、類型、料號、使用條件、上移、下移、移除。不到 3 個時有「Add alternative」。料號重複時顯示「Already in this list.」。
  - 用詞：Replacement、Alternate 改成 **Alternative**（停供改用）和 **Interchangeable**（兩個都能用）。Obsolete 的零件只能設 Alternative。
  - 查看畫面依序列出，例如「Alternative: 1520-M629R-0001 · Disc 142x12 frames only」。超過一個時加編號。
  - Was: 顯示整份舊清單。提醒文字改成「obsolete part with no alternative」。
  - Trance Rev F 的替代件改成 Interchangeable，revision 的理由也跟著改。
- **存檔**：sessionStorage key 從 `bm-state-v1` 改成 `bm-state-v2`，因為資料格式變了。`home.html`、`ticket.html` 讀 key 的地方一起改。
- **Service BOM 流程演練**：Q32 和第 1、2 步的說明改成三層和 Alternative 的寫法。
- **還沒做**：
  - 工單上顯示零件路徑（Rear wheel › R.Hub R29-R › …），規格寫可以晚一點做。
  - 編輯時改尺寸、把零件移到別的總成底下。
  - 爆炸圖只放了文字連結，沒有放縮圖。
- **等 Candace 選**：單據頁的替代品要不要改從鎖定的 BOM 版本讀。兩邊資料不一致，方案在回報裡。
- **檢查**：
  - 實際操作過這些情況：
    - Defy C：展開總成、Shared 說明、選尺寸 M 時藏起 chainwheel。
    - AI 連結：自動選 XL，標出 2 個引用的零件。
    - Defy D 比對：小點、1 added · 1 changed、Show changes only、找 bearing。
    - Trance 改版：替代件超過 3 個不能加、選自己或重複的料號會擋、排順序、加零件和元件、擋把總成加到自己底下、送審後的 Was:。
    - 核准 D 以後，單據頁的「Use Revision D」還在。
  - 都沒有錯誤。
  - audit-polish：Defy 查看、approver 比對、AI 連結、編輯，在 1440、1201、1200、771、390 都沒有要修的。
    - ⚠ 第 3 層的長零件名在窄寬度會截斷，和原本一樣。
    - ⚠ 新增列的 Cancel 是 38px，沿用 38px 例外。
- **備份**：`bom.html.before-ptree`、`home.html.before-ptree`、`ticket.html.before-ptree`。

## 2026-12-15 Service BOM 分成列表頁和詳細頁；首頁流程演練的收合

- **兩頁**（Candace：「用 A」）：原本左右並排，改成列表頁 → 詳細頁，和其他模組一樣。
  - **列表頁** `bom.html`：
    - 全寬的車款樹。上方一排是搜尋框（最寬 340px）、狀態篩選、生效日篩選。
    - 有搜尋或篩選時，下方一行寫結果數，例如「4 models match “trance” · Clear」。
    - 車款列：縮圖 84×52、車名、車架編號和尺寸。版本狀態放在右邊固定寬的一欄，例如「Rev C · Released」，加上待處理的版本標籤。手機上版本狀態排到車名下面。
    - New BOM 只放在列表頁。
  - **詳細頁** `bom.html#defy`：
    - 標題是返回箭頭加車名，和單據頁一樣。卡片裡的車名拿掉，避免重複。
    - 下面是零件表、版本、差異，內容不變。
  - **返回**：返回箭頭和瀏覽器的上一頁都回到列表。搜尋、篩選、展開的群組、捲動位置都保留，重新整理也還在（sessionStorage `bm-list-v1`）。
    - 編輯中返回，會先問要不要放棄修改。按 Cancel 就留在原地。
  - **網址**：`bom.html#defy`、`?rev=C#defy`、`?hl=…#defy` 照舊，打開就是詳細頁。從這種連結進來時，返回箭頭也回到列表。
  - **Approver**：從列表點車款時，直接打開等待審核的版本。以前只有從網址進來才會這樣。
  - **Service BOM 的流程演練**：「左邊篩」改成「在列表篩」。各步驟會直接打開詳細頁。
  - **拿掉的**：自動選第一台車的規則。詳細頁上沒有車款切換，要換車就回列表搜尋。
  - **檢查**：
    - 列表 → 詳細 → 返回箭頭；列表 → 詳細 → 瀏覽器上一頁；重新整理後搜尋還在。
    - 編輯中按返回，Cancel 和 Discard 兩種都試過。
    - 五種深連結都試過。流程演練的 approver 步驟會打開 Defy Rev D。
    - 都沒有錯誤。audit-polish 檢查列表、approver 的 Defy、Trance、沒有 BOM 的車，在 1440、1201、1200、771、390 都沒有要修的。
  - **已知小問題**：編輯中從確認框放棄修改回到列表時，捲動位置會回到最上面。一般返回不會。
  - **備份**：`bom.html.before-2page`。
- **首頁 AI 流程演練「展示時要知道」收不起來**（Candace 回報）：
  - 原因：清單的 CSS `display:grid` 蓋掉了 `hidden`，所以一開始就是展開的，按了也收不起來。加上 `.gd-note[hidden]{display:none}`。
  - 檢查：一開始收起，點一下展開，再點收起。Service BOM、Documents 的流程演練本來就有處理。

## 2026-12-15 Service BOM 的車款列表改成樹狀

- **起因**：Candace 說「列表照 DCF 樹狀做」。Dylan 說 Service BOM 就是「如何組一台車」，一開始就會有很多筆。這次只改找車的列表。車子裡面的零件層級是另一件事，不在這次範圍。
- **層級**：年份 → 品牌 → 類別 → 車種 → 車款，照 DCF console 的車架列表做。
  - 群組列：箭頭、名稱、灰色數量膠囊。右邊是待處理彙總，例如「1 in review」「1 returned」，沒有就不寫。DCF 這裡寫的是「2 visible」。
  - 預設展開最新年份，加上目前打開那台車所在的路徑。使用者手動展開或收合的，換車後還記得。
  - 有搜尋或篩選時，每個有結果的分支全部展開。
- **車款列**：
  - 縮圖：白底加外框，沒有圖用單車圖示。
  - 第二行：車款名、車架編號、尺寸，例如「FR-003 · XS / S / M / ML / L / XL」。
  - 第三行：版本狀態，例如「Rev C · Released」。有待處理版本時，加上現有的「Rev D in review」「Rev B returned」標籤。
  - 打開的那一列用選取底色，左邊加 3px 藍線，和 DCF 一樣。
  - 名字太長時換行，不截斷。平板寬度的縮圖小一點。
- **範例目錄**：23 台車，2026、2025、2021 三個年份，Giant 和 Liv 兩個品牌，Road、Mountain、Gravel、City 四個類別。
  - 車名、車架編號（FR-001～FR-023）、尺寸都是編的。
  - 只有 Defy Advanced 3 2021、TCR Advanced Pro 1 2026、Trance X 29 2 2026 有 BOM 內容。
- **沒有 BOM 的車款**：右邊顯示車名、品牌和類別、車架編號和尺寸，加一句「This model has no Service BOM yet.」。
  - BOM owner 會看到「Start the Service BOM」，按下去打開 New BOM，車款已經選好。
  - 其他角色看到「The BOM owner starts it.」。
  - New BOM 的車款下拉改成列出所有還沒有 BOM 的車款。
- **搜尋**：多了品牌、年份、車架編號可以搜，例如打 FR-018 會找到 Defy Advanced 2 2025。料號、零件名、零件群組照舊。
- **篩選**：狀態和生效日篩選保留。選了以後，只留下有 BOM 而且符合條件的車款。
- **頁首數字**：從 3 改成 23，也就是目錄裡車款的總數。
- **網址**：`bom.html#車款id` 可以直接打開任何一台，包括沒有 BOM 的。
- **還沒確定**：
  - 車架編號是不是 BOM 的識別碼，要問 Dylan。
  - 序號搜尋（缺口清單第 3 項）之後再接。
- **檢查**：
  - 實際操作過這些情況：預設展開、收合後換車、搜尋車架編號、搜尋料號、篩 Revision in review、沒有 BOM 的車按 Start 再 Discard。approver 進來仍然直接打開 Defy Rev D。都沒有錯誤。
  - audit-polish 在 1440、1201、1200、771、390 檢查預設畫面、approver、沒有 BOM 的車，都沒有要修的。
- **備份**：`bom.html.before-tree`。

## 2026-12-15 512A 也有 Suggested fix、首頁加 AI 流程演練

- **TK-26-11-512A 的 Suggested fix**（Candace：「要，交給原型」）：`ticket.html` 的 place() 在 512A 上掛到花鼓座項目，也就是 SHIMANO FREEHUB BODY FOR R29-R…；其他單一樣只掛在 Rear hub R29-R。TK-26-11-7C2A 不變。
  - 512A 用的就是範例車的資料，序號 G7GF06144、Defy Advanced 3 2021、XL，所以 AI 的「Checked against」那一行不用改。
  - 檢查：在 512A 上實際操作，走 missing → Request information → 收到發票，以及 missing → Not needed 兩條路線。保固列依序是 missing on TK-26-11-512A → requested from the dealer → Purchase date … Mar 12, 2024 → Service Ops confirms warranty。
  - 備份：`ticket.html.before-512a`。
- **首頁的 AI 流程演練**（Candace：「要幫 AI 寫流程演練 yes」）：左下角「Prototype · AI 流程演練」，膠囊、卡片、隱藏按鈕和 G 鍵都和 Service BOM 的流程演練一樣，CSS 從 bom.html 複製過來。
  - 五步：
    1. 問後花鼓問題：不是內部角色時，切換成 Service Ops。
    2. 給序號：G7GF06144。
    3. 看回答。
    4. 追問：三個按鈕。
    5. 單據頁的 AI 建議：打開 7C2A 或 512A。
  - 第 1、2、4 步按了直接在 AI 面板問。「展示時要知道」列 4 點：回答是範例、AI 不改資料也不判定保固、匈牙利文要請人看過、Dealer 不會有這個回答。
  - 和 Service BOM 不同：卡片浮在左下角，不把頁面往右推，因為右邊是 AI 面板。
  - 訊息選單和通知提示的層級提高到流程卡片之上。原本手機上打開流程卡片時，訊息選單會被擋住。
  - 檢查：從 Dealer 開始走完五步，沒有錯誤。audit-polish 檢查 1440、1201、390，打開流程演練也沒有要修的。
  - 備份：`home.html.before-aiguide`。
- **順帶發現，沒改**：
  - Service BOM、Documents 的流程演練在手機上應該也會擋住訊息選單，原因相同。
  - 512A 的 audit 有原本就有的 ✗：Triage 的 `.btn` 是 34px，設計系統規定 40px；畫面上還有「Action & Execution」這個舊階段名稱。

## 2026-12-15 AI 後花鼓回答：保固用語和三個追問（照「概念分析」的規格 ai-followups-warranty.md，Candace：「先修追問和保固用語」）

改了 `nav.js` 和 `ticket.html`。
- **保固**（BRD AI 08、Expected answer 4：AI 不判定保固）：
  - 結論卡原本寫 `Covered by warranty`，改成 `Bulletin covers this model`。灰字改成 `SB-26-014 · 2021 Defy Advanced 3. Warranty still needs the purchase date.`。
  - 從單據打開時，灰字跟著那張單的發票檢查走，和旁邊的檢查結果不會矛盾。單據頁用 `window.SP_TK_RECEIPT` 告訴 AI 目前的狀態。這是概念分析檢查後建議的，Candace 說「照這個建議改」：
    - 缺發票：`Purchase receipt is missing on <單號>.`
    - 已經向經銷商要：`Purchase receipt requested from the dealer.`
    - 已收到：`Purchase date on the claim: Mar 12, 2024. Service Ops confirms warranty.`
    - 不需要，或資料已齊全：`Service Ops confirms warranty.`，TK-26-11-7C2A 是這種。
    - 不是從單據打開：維持 `Warranty still needs the purchase date.`
  - 單據頁的 Suggested fix 用同一張卡，所以一起改了。
  - 給顧客的回覆不再承諾保固，改成請顧客帶購買證明。
- **三個追問**：以前都會掉到「I could not find a reliable answer」，現在各有寫好的答案。格式和主回答一樣：句末小編號標來源，最後列 Sources。
  - **Rounded ratchet teeth**：換整顆花鼓；R29-R 停產，Revision C 沒有核准的替代件；Revision D 還在審核；EU Central 的庫存，M629-R 的資料是舊的，所以加黃色提醒。
  - **Torque**：End caps 15 N·m、Cassette lockring 40 N·m，下面一行灰字說 TQ-2026 還在審核，所以沒有引用。
  - **Hungarian**：直接顯示譯文，下面放 Copy reply。按了之後標題改成「Copied…」。
- **和規格不同的地方**：
  - 編號每一則回答從 1 開始，規格寫 ²。
  - 40 N·m 連到 GD-0207 p.2，規格寫 p.3。閱讀頁的扭力表在第 2 頁，表上本來就寫 40 N·m。
- **檢查**：首頁問後花鼓、輸入序號、按三個追問和 Copy，都照規格顯示；來源編號點了會開到 GD-0207 p.2；單據頁 Suggested fix 的文字也對，都沒有錯誤。
- **沒辦法展示的地方**：Suggested fix 只出現在 TK-26-11-7C2A 的項目審核，那張單的發票是齊的。缺發票的 TK-26-11-512A 還在 Verification，看不到 Suggested fix。所以「缺發票」那句程式已經接好，但範例資料目前展示不到。
- **發票狀態一改就更新**（Candace：「要處理」）：
  - 單據頁的發票狀態一改，Suggested fix 只重畫結論卡；已經展開的步驟和捲動位置都不動。
  - 右側 AI 面板裡已經回答過的訊息不改，因為那是當時的回答；再問一次才會用新的狀態。
  - 檢查：用模擬的發票狀態走 missing → waiting → received 和 missing → notneeded 兩條路線，每一步卡片文字都跟著變。
  - 限制：範例資料走不到這個情況。Suggested fix 只出現在 TK-26-11-7C2A 的後花鼓項目，那張單的發票已經齊全，不能再改。缺發票的 TK-26-11-512A 只有花鼓座一個項目，沒有 Suggested fix。
  - 備份：`ticket.html.before-rclive`。
- **匈牙利文**：是 Claude 翻的，提案前要請懂匈牙利文的人看過。
- 備份：`scratchpad/bak-1208f/nav.js.before-aifu`、`ticket.html.before-aifu`。

## 2026-12-15 Service BOM 替代件 S1、S2（照「概念分析」的規格，Candace 12/15 照建議定案）

只改 `bom.html`，程式和 CSS 都標了 `2026-12-15 S1`／`S2`。
- **S1 每一行都能設替代件**：類型分 Replacement（舊件不再用）和 Alternate（兩個都能用）。
  - Obsolete 的行固定是 Replacement，替代件欄位直接顯示。
  - Active 的行預設收起來，按「Add substitute」才展開：Type、替代料號、When to use it、Remove substitute。
  - 每一行都可以改 Note，放在最下面；Obsolete 的行以前不能改 Note。
  - 查看畫面寫成 `Replaced by …` 或 `Alternate: …`。
  - Obsolete 的行沒有填替代件時，編輯畫面上方出現黃色提醒，寫「還是可以送審」；審核畫面也會看到這句。只提醒，不擋送審。
- **S2 比對差異**：
  - 改了的那一格下面加灰字 `Was: …`，包括數量、替代件、備註。拿掉替代件時新值顯示 `—`，下面寫原本的替代件。
  - 只改替代件或備註、數量沒改時，零件欄加小標籤 `Substitute changed`、`Note changed` 或 `Substitute and note changed`。
  - 原因下面加摘要，例如 `1 added · 1 changed (1 substitute)`，數量是 0 的項目不寫。
  - 修好 diff()：以前只看新版本有沒有替代件，現在和 Released 版本比，拿掉或改條件都會被標出來。
  - 圖例後面加一句 `Grey text shows what Revision C had.`，只在審核畫面顯示。
- **範例資料**：Trance X 的 Revision F 加一筆 Alternate：M629-R1 花鼓座缺貨時，可以用 M629-R 的花鼓座。原因也補上這句。這是原型自己編的資料。
- **檢查**：Defy D 審核畫面、Trance F 查看、Trance 新版本裡拿掉和新增替代件後送審、Defy D 清掉 Replacement 後送審，都照規格顯示，沒有錯誤。audit-polish 檢查審核、查看、編輯三種狀態 × 1440／1201／390，沒有要修的。
- **沒做**：規格建議 TCR Revision B 示範「改了條件」，但 TCR Revision A 沒有替代件，也沒有合適的零件可以編，所以先不加。單據頁、Parts、AI 的連動不在這次範圍。
- 備份：`scratchpad/bak-1208f/bom.html.before-subs`。

## 2026-12-15 照設計系統改（review-prototype 檢查 Service BOM，Candace：「照 DS 全部改」）

改在全站共用的 `pages.css` 最後一段（要復原刪掉那一段，加上 `pages.js` dialog() 裡標 `sm` 的那一行），所以每一頁都一起變：
- 按鈕 40px。和 36px 搜尋框同一排的工具列按鈕（Upload document、Register release）維持 36px。
- 表單的輸入框和下拉 38px、8px 圓角，多行框也是 8px 圓角。篩選和工具列的下拉維持 36px、6px（Service BOM 左邊兩個篩選、Revision 下拉）。
- 狀態標籤 18px 高。
- 欄位下的錯誤紅字 12px。
- 標題後的數量和 Service Management 一樣：12px、20px 高。
- 彈窗：有欄位的 640px 寬、660px 高（或視窗高減 48px）、12px 圓角；只有一句話的確認框照 Service Management 的 Delete draft?：440px、標題 16px、高度跟著內容。手機仍是底部抽屜。
- Service BOM 的 Add a service part：Add 按鈕 38px，和同一排的欄位等高。Candace 決定維持 38px，當成設計系統的例外，已寫進 `review/report.html`。

檢查：`review/report.html` 重跑，剩這 1 項；全站 6 個角色 × 3 個寬度沒有內容跑出畫面。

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
- 編輯時「Reason for this revision」加紅色必填星號（Candace 12/15），和其他欄位的星號同色、同間距；只看的時候不顯示。零件列有錯又沒寫原因時，兩個錯誤一起顯示（原本原因的紅字會被蓋掉）。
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
