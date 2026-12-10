# PartPicker

Material fee 的 `Add component` 和 `Add part` 打開的面板。單據頁 `.tk-cpk-pop`。

- `Add component`：這個品項的元件（Sub-BOM）兩階樹，第一階可以展開收合（左邊箭頭），第二階是可以勾的零件。
- `Add part`：零件目錄搜尋，同一個面板樣式，只有一階。
- 觸發按鈕是 MaterialTable 標題列的白底按鈕加向下箭頭，打開時藍框、箭頭朝上。
- 面板：白底、`line` 外框、`radius-lg`、`shadow-menu`；寬 600px，不超過視窗減 48px；窄版滿寬。
- 上方一行灰字（`Components of <零件名稱>`／`Find a part`）加搜尋框，placeholder `Search part name or number`；下方清單最高 320px 在面板裡捲；底部一列寫已加了幾個（`2 components added`），右邊 `Done` 文字按鈕關閉面板。
- 每列：勾選框、零件縮圖、名稱和料號、單價（靠右、tabular 數字）。勾了馬上加進 Material fee，取消勾選就移除；面板不關，可以連續勾。同一個料號已經從另一個面板或 Material fee 加過時，這一列顯示 `Added`、半透明、不能勾。
- 打開時畫面自動捲到整個面板露出（不被底部列擋住）；點面板外面、按 Esc 或 `Done` 都是關閉，已勾的留著。
- 和 Dropdown 不同：Dropdown 是選一個值，PartPicker 是挑好幾個東西加進清單，所以有勾選框和 `Done`。

範例零件和價格是原型編的。
