# Segmented

兩到三個互斥選項，用在 Confirmed resolution、Material condition、Warranty handling、Decision、Product condition。

每個選項是一顆外框按鈕（白底、`line` 外框），看得出可以點。選中的變 `surface-active` 底、`brand` 外框、`brand-text` 文字。

- 用在表單裡的單選（Material condition、Warranty handling 這類），也用在帳號選單的語言切換（English／繁體中文），2026-11-19 起同一個樣式，不另做灰底軌道。
- 高度 38px，選項之間 8px，平均分寬。
- 預設不選，由使用者決定；沒選就按主要按鈕時，這一組標紅並跳 Toast（見 BottomBar）。
- Decision 的 Accept / Reject 選中時用狀態色（綠、紅）並帶圖示。高 38px、字 14px（`text-md`）；Returned part(s) 的 Accept / Reject 同樣大小（2026-12-07 統一）。
- 選項超過三個改用 Dropdown。

使用者提供：選項文字和目前的值。

不要拿來當頁面分頁。`All claims`／`Drafts` 這種切換整個內容的分頁用底線分頁（見 DataTable）。

## 用 shadcn 實作

直接用 shadcn：`Toggle Group`。單選、不預選。選了之後不能取消成空值：`onValueChange` 收到空值時不更新。每個選項高 38px、等寬、之間留 8px。
