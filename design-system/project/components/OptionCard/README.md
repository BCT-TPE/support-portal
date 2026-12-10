# OptionCard

用在 Select replacement：一張卡片顯示目前使用的零件，下方文字按鈕打開其他選項。

**目前使用的零件只有一張卡**：不放 radio，白底灰框。一開始是經銷商申請的零件。卡片裡是縮圖（68px，手機 56px）、名稱、`料號 · 庫存`、`Remarks:`，右邊是價錢區。

- 沒有 Remarks 時名稱最多兩行；有 Remarks 時名稱一行。兩種卡片一樣高。
- 庫存寫在料號後面，料號和庫存不加名稱。
- Remarks 寫在料號下一行：13px（`text-sm`），前面加灰色的 `Remarks: `（後面有空格），內容用內文色。沒有就不寫。
- 不放 Same part 標籤，也沒有下方的 Claimed part 列。零件來源只用下面的來源 tag 標示。

**卡片下方的文字按鈕**一律寫 `Change part`，點了展開清單、再點收起來，只換箭頭方向。沒有替代零件時寫 `Manual compatible part`，點了卡片直接變成手動搜尋。

**展開的清單**在同一個框裡，一列一個選項，整列可點、hover 淡藍底：

- 每一列：68px 縮圖（手機 56px，和上面的卡片一樣）、名稱、`料號 · 庫存`、`Remarks:`，右邊從引導線開始只放 `Replacement price`。
- 順序：經銷商申請的零件（換過時才出現）、最多 3 個替代零件、最後一列 `Manual compatible part`。
- 選了替代零件，清單收起來。選 `Manual compatible part` 時清單不收，搜尋框出現在那一列；找到零件後才收起來。搜尋到一半按 `Change part`，回到原本的零件。

**換過零件後**，卡片上方一行灰字 `Dealer requested: 名稱 · 料號`，後面接 `Undo`，按了換回經銷商申請的零件。換零件時價格回到型錄價，改過的價錢和原因一起清掉。

**來源 tag** 放在名稱上方，白底細灰框、4px 圓角、12px（`text-xs`）字，不用狀態色：

- 清單裡經銷商申請的那一列：`Dealer requested`。
- 換過後上面的卡片：`Alternative` 或 `Manual part`。
- 經銷商的零件在上面卡片時、清單裡的替代零件：不放 tag。

**文案**

| 位置 | 文案 |
|---|---|
| 標題 / 右邊 | `Select replacement *` / `Amounts in HUF` |
| 卡片下方按鈕 | `Change part`；沒有替代零件時 `Manual compatible part` |
| 換過後卡片上方 | `Dealer requested: {名稱} · {料號}` 加 `Undo` |
| tag | `Dealer requested`、`Alternative`、`Manual part` |
| 清單最後一列 | `Manual compatible part` / `When none of the above can ship.` |
| 手動搜尋 | `Search by part number or name`；找不到 `No part found for "…".` |

**價錢區從引導線開始**（表單右半欄的起點，和 Warranty handling、Material condition 同一條線），每張卡片都一樣。

- 零件名稱在引導線前 32px 截斷，中間一條細分隔線：1px、`#ebeef3`，在名稱和價錢區正中間（引導線前 16px），上下離卡片邊 20px，拉滿卡片高度。手機上不顯示。
- 打開或收起清單時，上面卡片的價錢不動：名稱欄和金額欄的寬度連收起來的選項一起量。
- 四欄：名稱、金額、`×1`、`Reset`。名稱和金額之間約 32px，多的空間留在最右邊。所有卡片的名稱欄、金額欄用同一個寬度，金額右緣對齊。
- 右半欄太窄時（約 1100 寬），改成金額靠右，名稱可以換行。手機上價錢區移到零件下面。
- 幣別只寫一次：`Select replacement *` 標題右邊寫 `Amounts in HUF`，金額和結果都只寫數字。

**清單裡的每一列**：只有一列 `Replacement price`，方便比較。

**目前使用的零件卡片**：

- 三列：`Claimed part price`（被申請零件的價格）、`Replacement price`（選中零件的價格）、結果 `Dealer pays` 或 `Credit to dealer`。
- 價錢平常是文字，下方灰色虛線、右邊藍色鉛筆。沒有價錢時寫灰色的 `Not set`，一樣有鉛筆和虛線；結果寫 `—`。點了變輸入框，寬度剛好等於金額欄，不加幣別前綴；Enter 或點別處存、Esc 取消；清空後離開會恢復原值。
- 只收數字，打錯時紅框加 `Numbers only.`，放在輸入框正下方、右緣切齊。
- 名稱、金額、`×1`、`Reset` 在同一條水平線上。改過的價錢在金額下方顯示刪除線原價，右緣切齊；`Reset` 緊接在 `×1` 後面（約 7px）。改價時先藏起原價和 `Reset`。
- 結果不放算式、不加分隔線，用上方留白和粗體分開。
- 任何一個價錢改過，下方出現一個 `Reason *`，兩個價錢共用。下拉從金額欄開始，拉到卡片右邊的內距。兩個都 Reset 回去，原因才清掉。

**`Manual compatible part`** 三個狀態用同一個骨架：

- 左邊一直是白底虛線框加通用零件圖示，第一行一直是 `Manual compatible part`。
- 按之前：第二行 `When none of the above can ship.`，停在分隔線左邊，放不下就換行。
- 選了以後：說明換成搜尋框（左邊放大鏡，模糊搜尋），右緣停在引導線；選單附縮圖、料號、`Remarks:` 和庫存。打字打開選單時下面放不下，頁面自動往上捲一次。
- 找到零件後：顯示縮圖、名稱、`Change`、料號和庫存，名稱上方是 `Manual part` tag。找不到寫 `No part found for "…".`。


使用者提供：替代零件清單（最多 3 個）、被申請的零件和 Claimed part price、目前選中的項目、改過的價格和原因。

## 用 shadcn 實作

用 shadcn 零件組：`Radio Group + Field + Button`。目前使用的零件是一張普通卡片；下方的 `Button`（link）展開清單，清單用 Radio Group，整列可點，不顯示 radio 圓點，hover 用 `bg-selected`。

- 來源 tag 用 `Badge`（outline variant，圓角 4px）。
- 卡片是 3 欄 grid：縮圖、零件、價錢區；價錢區那一欄寬度是卡片內容的 50% 減 8px，讓它從引導線開始。
- 價錢區是 4 欄 grid（名稱、金額、`×1`、`Reset`），名稱欄和金額欄的寬度由程式量出所有卡片的最大值，設成同一個值。
- 價錢用 `Button`（ghost，pencil-line 圖示）切換成 `Input`。原價和 `Reset` 放在同一個 grid，讓原價對齊金額。
- 原因用 `Select`，標籤 `Reason` 加紅色星號。
- Manual compatible part 的料號搜尋用 `Combobox`。
