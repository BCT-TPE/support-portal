# MessageList

header 鈴鐺打開的未讀訊息清單。

每一則依序是：單號（最顯眼）加狀態、誰回覆（店名加 `Dealer` 或 `Internal note`）、訊息內容一行和未讀數。

- 寬 384px，最多顯示約五則，超過在清單內捲動。
- 點一則同時算已讀。在列表頁，右側直接打開那張單的 Conversation，不換頁；在其他頁，進該單據並直接打開 Conversation。
- 右上 `Mark all as read`；全部讀完顯示 `You’re all caught up`。
- Esc 關閉並回到鈴鐺，↑↓ 在項目間移動。

使用者提供：單號、狀態、發言者、訊息、時間、未讀數。

## 用 shadcn 實作

用 shadcn 零件組：`Popover + Item + Scroll Area`。鈴鐺打開的清單。未讀的列有藍點，讀過後三處的數字一起消失。
