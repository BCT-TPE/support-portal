# MaterialTable

Repair 品項的 Material fee：修理用到的零件和耗材，加總算進 Dealer pays。單據頁 `.tk-mat`。

**結構**

- 標題列：左邊 `Material fee`，右邊三個白底次要按鈕，高 36px：`Add component`、`Add part`（後面有向下箭頭，打開 PartPicker，打開時藍框）、`Add manual line`。這個 36px 和 Button 的 40px 不同，見設計系統檢查的回報。
- 表格四欄：`Part`（彈性）｜`Qty` 104px 置中｜`Unit price` 136px 靠右｜刪除 36px。表頭 `surface-muted` 底。
- 每列：零件圖示、名稱、料號（`ink-muted`）。手動列是輸入框，placeholder `Item name, e.g. Grease and cleaning kit`。
- 最後一列 `Total fee`，`surface-soft` 底，下圓角；金額右緣對齊單價的數字（鉛筆左邊）。

**行為**

- 同一個料號只能加一次；已加的在 PartPicker 裡顯示 `Added`、不能再選。
- 單價是可改的數值（灰色虛線加鉛筆，見 AmountsTable 的改數值規則）。改過顯示刪除線原價。
- 單價改成 0 時，這一列下方出現 `Reason *`，下拉在右邊 304px 欄、標籤在上；沒選時紅框，連標籤一起紅。
- 手動列名稱空白、離開後顯示 `Enter an item name.`；一次只能有一列空白的手動列。
- 缺項：底部列的 `Material price`、`Material price reason`、`Manual item name` 點了都帶到這一區。
- 只有一列（沒有表頭時）四角都是圓角。
- 不放 Changed by。

**尺寸與窄版**

- 區塊自己是 container（`container-type:inline-size`）。區塊寬度不夠時表頭藏起來，每列改成兩行：名稱一行，數量和單價在下一行；Reason 和標籤滿寬。
- 文字太長：名稱換行，不截斷。

範例的零件、價格、品項名稱是原型編的。
