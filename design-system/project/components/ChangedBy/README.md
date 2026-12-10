# ChangedBy

改過的價錢旁邊，誰改的。單據頁 `.tk-chg` 加 `.tk-by`。

- 放在刪除線原價右邊：`Changed by`（`text-sm`、`ink-muted`）加 20px 圓形頭像（姓名縮寫、`text-xs`）。
- 頭像顏色三種：`t1` 綠（`ok-bg`／`ok-text`）、`t2` 黃（`warn-bg`／`warn-text`）、`t3` 灰（`line-row`／`ink-body`），依人固定。
- 滑過頭像用全站 Tooltip：`名字 · 時間`。不用原生 title。
- 用在 Claimed part price、Replacement price、Credit、唯讀畫面；Overview 只放頭像不寫字；Material fee 不放。
- 窄版和手機：`Changed by` 換到原價下一行，靠右對齊 Reset 左邊。

範例改價人 Júlia Szabó 是原型編的。
