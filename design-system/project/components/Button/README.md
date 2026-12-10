# Button

主要、次要、停用、圖示和連結樣式的按鈕。

一頁只有一個 `pri` 主要按鈕，放最重要的動作（Create Claim、Review Claim、Submit Claim）。其餘動作用白底次要按鈕。底部列的主要按鈕不因缺資料而停用，按下去帶使用者去補（見 BottomBar）；其他按鈕停用時旁邊要說明原因。

- 高度 40px，彈窗裡的搜尋按鈕 44px。例外：和 36px 搜尋框同一排的工具列按鈕（列表頁的 Unread、Export、Create Claim）36px。
- 圖示按鈕 32px、無外框，只用在表格和面板的小動作（複製、對話、關閉）。
- 連結樣式用在卡片右上的次要動作（Edit、View all）。
- 紅字 `danger` 只給 Remove（`Remove from claim`、`Delete draft`）。
- 停用的按鈕沒有 hover 和按下的效果。
- Create Claim 彈窗（2026-12-07）：查到車或零件、出現 `Start Claim` 後，`Search` 改白底次要按鈕，畫面上只有一個藍色按鈕；改了序號再變回主要按鈕。`Search` 不停用：序號空白時按下去，輸入框紅框、上方中間跳黃色警告 Toast `Enter a serial or part number.`（2026-12-08）。
- 送出中：主要按鈕維持藍色，轉圈加 `Submitting…`，送出期間其他控制項鎖住。
- 「下一個」連結：灰色方底編號加名稱（`1 R.Hub R29-R …`）加右箭頭，不寫 `Next:`；長名稱用 `…`。在藍色按鈕上編號改半透明白底。

使用者提供：文字（Title Case，動詞開頭）、圖示（選填，16px，放在文字前或後）。

主要按鈕的文字一律是動詞加對象、Title Case：`Start Claim`、`Review Claim`、`Submit Claim`、`Confirm Decisions`、`Continue to Follow-Up`、`Close Claim`。後面還有步驟的按鈕加右箭頭，按下去就結束的（建單和審核彈窗裡的 `Submit Claim`、`Close Claim`）不加。

## 用 shadcn 實作

直接用 shadcn：`Button`。主要動作用 `default`，其餘用 `outline`；高 40px、`rounded-sm`、字重 500。停用是實色灰底，不是半透明。
