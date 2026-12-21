# Giant Support Portal 提案原型

Giant 售後 Support Portal 的提案原型，依據 BRD Draft v0.1（`../Support Portal Business Requirements.pdf`）。每一頁都是獨立 HTML，直接用瀏覽器打開，不需要伺服器。人名、單號、文件和日期都是範例資料。

改動紀錄見 [CHANGELOG.md](CHANGELOG.md)。設計規則見 [design-system/project/README.md](design-system/project/README.md)，底子是 Service Management 的設計系統。

## 頁面

| 檔案 | 畫面 |
|---|---|
| `home.html` | Home |
| `index.html` | Claims 列表 |
| `ticket.html` | 單據頁 |
| `bom.html` | Service BOM |
| `parts.html` | 零件 |
| `docs.html` | Documents（技術文件） |
| `firmware.html` | Firmware |
| `admin.html` | Admin |
| `home-proposal.html` | Home 的提案比較頁（不交付） |

共用檔：`tokens.css`、`pages.css`、`pages.js`、`nav.js`（header 和角色切換）、`owners.js`、`claims-data.js`、`assets/`。

## 切換角色

網址加 `?as=<角色>`，或用右上角頭像選單的 View as。

`ops`（Service Ops）、`quality`、`approver`、`finance`、`logistics`（Parts & Logistics）、`bom`（BOM owner）、`content`（Content owner）、`admin`、`dealer`。

例：`docs.html?as=approver`。

其他網址參數：

- `docs.html?read=GD-0207&at=4`：文件閱讀頁（代表 Vins 的閱讀器），`at` 是頁碼或 `video`，標出 AI 引用的地方；沒有 `at` 就從第 1 頁開始、不標。加 `rev=N` 打開指定版本，沒有就是現行版本。SB-26-014 和 GD-0207 有寫好的內容，其他文件用示意內容。
- `bom.html?hl=152A-11SP12-01,152C-ACCESO-02#defy`：Service BOM 標出 AI 引用的零件列。
- `bom.html?rev=B#tcr`：Service BOM 打開那個車款的那一版（Home 的 BOM 待辦、單據頁的 BOM 連結）。

## Service BOM 要看的狀態

- **BOM owner**：按標題列的 `No Service BOM yet`，點 Defy Advanced Pro 1 2026，AI 建議卡按 `Use this`，再按 `Start the Service BOM`；草稿裡 AI 標出兩個要檢查的零件，處理完按 `Send for review`；Defy 點 Revisions 那一行的 `Rev D in review` → `Withdraw from review` → `Edit Revision D`，在 Substitute and notes 欄改替代件和備註。
- **Approver**：Home 的「BOM revisions to review」→ `Approve and release` Revision D。之後打開單據 TK-26-11-7C2A，Triage 的 Service BOM 有 `Use Revision D`。
- 左邊搜尋可以打組件（Rear wheel）；第二個下拉是生效日期。
- **左下角流程演練**：Service BOM 改版的每一步誰做什麼，還有待決事項 Q8、Q9、Q28–Q33。按 × 可以藏起來，重新整理或按 G 叫回來。
- `docs.html?read=SB-26-014&at=1&c=w`：標出 Warranty 那一句（AI 結論卡的保固列）。
- `parts.html?part=CODE#CODE`：Parts 打開那個零件（AI 結論卡的零件列；`?part=` 讓 Parts 換另一個零件時也會重新進頁）。

## Documents 要看的狀態

- **Approver**：工具列 `Needs your review`；打開 GD-0241 看最完整的審核面板，裡面有 Compared with。
- **Content owner**：`Returned to you`，打開 GD-0207；`Upload document` 表單；打開已發布的 MAN-0388 看 Withdraw 和 Upload new revision。
- **Quality**：藍點、New／Updated、圖釘；打開 GD-0098 看 Service BOM 和 Claims 分頁。
- **Dealer**：只有 Published；點開啟 PDF 圖示。
- **左下角流程演練**：每一步誰做什麼，還有待決事項 Q10–Q27。按 × 可以藏起來，重新整理或按 G 叫回來。

## 存在瀏覽器裡的資料

| key | 內容 |
|---|---|
| `sp-role` | 目前角色 |
| `sp-ai-chat`（sessionStorage） | 助理的對話、面板開著沒有、最後點的出處；換頁後接著顯示，重新整理就清空。`sp-ai-chat-handoff`（localStorage）只在單據頁開新分頁時用一次 |
| `wc-msg-read-v1`、`wc-msg-live-v1`、`wc-msg-tip-v1` | 訊息的已讀、新訊息、提示卡 |
| `dc-seen-v1` | Documents 打開過的文件。重新整理會清掉，藍點回來 |
| `dc-pin-v1` | Documents 釘選的文件，會保留 |
| `wc-qir` | Claims 建立的 QIR，每張單一個清單，範例一定在 |
| `wc-store` | Create Claim 選的店（只留在這個分頁） |
| `wc-cols-claims` | Claims 列表的欄寬和欄位順序 |
| `bm-state-v1`（sessionStorage） | Service BOM 的改動（草稿、送審、核准、新 BOM）。Home 的 BOM 待辦、單據頁的「Use Revision D」都讀它。在 Service BOM 重新整理就回到範例資料 |
| `tk-bomrev-v1`（sessionStorage） | 單據改用的 BOM revision；Service BOM 的「Claims that locked Revision X」跟著它 |

Documents 裡送審、核准、退回這些改動只留在目前的分頁，重新整理就回到範例資料。

## 檢查

`review/` 是 review-prototype 的結果：`review/report.html` 列出和設計系統不一樣的地方，`review/token-check/` 是不在 token 裡的數值。
