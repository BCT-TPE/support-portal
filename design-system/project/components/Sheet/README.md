# Sheet

從底部動作列上方滑出的浮層。

用在單據頁的 `Overview` 按鈕：不用捲回頁面上方就能看整張表。

- 頁面變暗（`scrim` 較淡的版本）且不能捲動，底部列仍可操作。
- 內容和頁面上的那一塊完全相同，寬度、欄位對齊一致。
- 點一列會收起並跳到該項；Esc、點浮層外、再按一次按鈕都會收起，回到原本的捲動位置。
- 0.16 秒上移淡入。

使用者提供：內容。

## 用 shadcn 實作

直接用 shadcn：`Sheet`。Ticket Verdict 用 `side="bottom"`，上方圓角 16px。Conversation 在 1200px 以下用 `side="right"`。
