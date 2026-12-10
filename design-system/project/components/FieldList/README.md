# FieldList

唯讀欄位：標籤在上、值在下，橫向排成一列。

用在單據頁的 Product 和 Applicant。

- 標籤 13px（`text-sm`） `ink-muted`，值 14px 字重 500。
- 上下兩組共用同一組欄寬，讓欄位對齊。
- 值太長以 `…` 結尾，用 Tooltip 顯示全文；可複製的值（Email）滑過時在右側出現複製鈕。
- 窄螢幕改成三欄或兩欄。

使用者提供：標籤和值。

確認頁的 Product 區也用這個寫法：Serial number、Part number、Size、Color、Production date 一格一格分開，不擠在同一行。標籤和單據頁相同，送出前比較好核對。

## 用 shadcn 實作

自己做。唯讀的標籤和值，用 `<dl>` 自己做，不需要 shadcn。
