# de-mietminderung 接手紀錄

## 地區分類與產品定位

- **分類**：**(A) 類硬法規／硬格式地區限定 App**
- **地區代碼（ISO 3166-1 alpha-2）**：`DE`（公開清單 `webApps` 需標記 `data-region="DE"`）。
- **核心功能**：德國常見租屋瑕疵減租參考區間（含暖氣故障、暖氣不足、發霉、噪音、無熱水、漏水、窗戶漏風、電梯／對講機故障），以 BGH Bruttomiete（Warmmiete）為基準試算每月與按天比例參考金額，並即時產生符合 **DIN 5008** 與 **BGB § 536c** 規範的正式德文《Mängelanzeige》信件（含自動換算修繕期限與 § 814 BGB 保留追討權利條款）。
- **語系政策（Beta 期）**：依 `webapp-kit/languages.md` 豁免條款，介面內文實作 `de`（德文）與 `en`（英文），其餘語系回退至 `en`；信件正文固定為正式德文以確保房東受理；`tools/directory-names.json` 備齊 18 語系簡短公開名稱並註明 DE／德國。

## 施工前查核與適用條件

- 查核日期：2026-12-26
- 查核文件：`C:\projects\webApp\AGENTS.md`、`webapp-kit/AGENTS.md`、`webapp-kit/languages.md`、`webapp-kit/publishing.md`、`webapp-kit/docs/TASTE.md`、`webapp-kit/design.md`、`webapp-kit/legal.md`。
- 裝置策略：桌機與手機全裝置適用（桌機雙欄對照、手機單欄大按鈕 ≥ 44×44px、支援直向列印 A4 DIN 5008）。
- 分享歸類（R053）：屬「生成器／帶參數計算型工具」，主頁設置分享按鈕；嚴格只分享瑕疵類型參考區間與公開網址，絕不洩漏房客／房東姓名、地址或租金金額。
- 不適用項目：Siri 捷徑（本工具無高頻語音啟動需求）；全 18 語系 UI（Beta 期依 (A) 類豁免先採 `de` + `en`）。

## 預覽編號與版本狀態

- 目前版本：`v001`（畫面顯示 `v001 · Beta by TaiOne`）
- `offline.html` 與 `icons/app-{180,192,512}.png` 均由 `tools/prepare-preview.mjs` 與 `tools/icons.mjs` 產製同步。

## 正式站瀏覽統計

- 使用 taione 的 GoatCounter，限定正式站 `/de-mietminderung/` 及其 `index.html`，不傳送網址參數或表單資料。

## 共用測試清單與公開目錄

- GitHub Repository：`https://github.com/peterkuo/de-mietminderung`（公開，HEAD `9c6196479d75b1736f5f4328ff0352b4a5c02540`）
- GitHub Pages：`https://peterkuo.github.io/de-mietminderung/`（來源：`main` / `/`，已建置上線，`pages-smoke` PASS：`v001`, index/version/offline 200）
- Local 測試清單：已執行 `catalog.mjs --add de-mietminderung "Rent Defect Notice (DE)"`（4417 背景服務未啟動，待服務啟動時自動載入）
- 公開目錄投遞：已透過 `node tools/publish-app.mjs de-mietminderung --publish --queue` 送入 `webApps` 公開佇列（Queue ID `202`，`status: pending`，待 `webApps` 窗口執行 `flush` 併入 `data-region="DE"` 與 `Beta` 標記）。

## 本機預覽、測試與發布指令

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs de-mietminderung
node ../webapp-kit/tools/stability-smoke.mjs de-mietminderung
```

## 已測項目與結果、待辦

- `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與同步 `offline.html`）
- `node --test tools/verify.mjs`：PASS（19/19 通過，含 DE 雙語回退、離線單檔一致性、GoatCounter 隱私隔離、DIN 5008 / BGB § 536c 邏輯驗證）
- `node ../webapp-kit/tools/stability-lint.mjs de-mietminderung`：PASS（0 errors, 0 warnings）
- `node ../webapp-kit/tools/stability-smoke.mjs de-mietminderung`：PASS（5/5 gates：clean-load、corrupt-storage、3 viewports overflow、offline-mode、rapid-clicks）
- 無頭 Edge 互動實測（390×844 手機視窗＋`file://offline.html`）：PASS（34 項可見控件 0 遮擋、0 水平溢位；實測 Schimmelbefall 切換、Beispiel laden、Konkrete Quote 切換、Reset＋Undo 還原、de/en 切換、Help 開關、離線單檔啟動皆正常；其中 `#useTemplateDesc` 為文字連結按鈕 `min-height: 36px`）
- 已知限制：本機 GitHub CLI OAuth Token 未包含 `workflow` scope，故首版推送暫未納入 `.github/workflows/verify.yml`（可於日後執行 `gh auth refresh -s workflow` 後補回）；所有本機自動化驗證（`verify.mjs`、`stability-lint`、`stability-smoke`）皆已於本機完整通過。
- 後續轉正（移除 `Beta`）待辦：通過 `PERSONA-QA.md` 5 角色黑盒驗貨，並視需要評估是否補齊 18 語系 UI。

## Wave 3 CSS 回補（v002，2026-12-27）
- 補齊全域 `[hidden] { display: none !important; }`（R105）及 `#toast:not(.show):not(:popover-open) { display: none; }`（R154），修正 `tools/verify.mjs` 寫死 `v001 · Beta` 斷言改讀 `version.js`，升版 `v001 -> v002` 並重建 `offline.html`。
- 驗證：`node --test tools/verify.mjs` 19/19 PASS、`stability-lint` 0 error、`stability-smoke` 8/8 PASS。
