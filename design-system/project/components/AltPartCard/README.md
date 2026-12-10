# AltPartCard

替代零件確認卡：原零件不再供應時，告訴經銷商會改寄什麼，並請他確認。

只在兩個條件都成立時出現：這個零件有替代零件，而且 Resolution 選的是 Replacement。位置在 Problem type 下方。

- 第一行說原因，第二行說會寄什麼，接著是替代零件的名稱和料號。
- 中間是替代零件的照片，點了放大（PhotoViewer 的彈窗）。點照片不等於接受。
- 最下面是必勾的確認框。沒勾時卡片是黃色，勾了變綠色；沒勾列在缺項，名稱是 `Alternative part confirmation`。
- 確認頁要顯示經銷商已同意替代零件。

使用者提供：替代零件的名稱、料號、照片、是否已確認。

## 用 shadcn 實作

用 shadcn 零件組：`Card + Checkbox + Dialog`。黃色是自訂底色，勾選後換成 `bg-ok-bg` 一系。照片點了開 Dialog，不觸發勾選。
