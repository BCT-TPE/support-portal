# FilterChip

篩選列的單選 chip，含分隔線和停用狀態。

用在表格或清單上方的篩選列。第一個是 `All`。同一組 chip 單選，選中變淺藍；不同組之間放 `sm-sep` 分隔線。可切換的開關型篩選（In stock only、Selected 2）也用同樣的樣式。

- 高度 30px，`radius-pill`。例外：和 36px 搜尋框同一排時（零件頁的 In stock、Selected）36px。
- 分類很多時不要全部放成 chip，改用 Dropdown 並附數量。
- 沒有東西可選時停用（`Selected 0`）。

使用者提供：每個 chip 的文字和選中狀態。

表格上方的狀態篩選（例如 Accepted／Rejected／Incomplete）不用 chip，改成那一欄的表頭篩選（見 DataTable），讓上方只留搜尋和期間。

## 用 shadcn 實作

直接用 shadcn：`Toggle Group`。單選、第一個是 `All`，高 30px、`rounded-full`。選中是 `bg-active` 加 `border-brand-line`。
