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
| `wc-msg-read-v1`、`wc-msg-live-v1`、`wc-msg-tip-v1` | 訊息的已讀、新訊息、提示卡 |
| `dc-seen-v1` | Documents 打開過的文件。重新整理會清掉，藍點回來 |
| `dc-pin-v1` | Documents 釘選的文件，會保留 |
| `wc-qir` | Claims 建立的 QIR，每張單一個清單，範例一定在 |
| `wc-store` | Create Claim 選的店（只留在這個分頁） |
| `wc-cols-claims` | Claims 列表的欄寬和欄位順序 |

Documents 裡送審、核准、退回這些改動只留在目前的分頁，重新整理就回到範例資料。

## 檢查

`review/` 是 review-prototype 的結果：`review/report.html` 列出和設計系統不一樣的地方，`review/token-check/` 是不在 token 裡的數值。
