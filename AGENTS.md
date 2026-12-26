# de-mietminderung 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes de-mietminderung`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。先累積的事項待確認後才施工。跨案問題回報，不代改其他 App。
- App 交付內容修改後先核對 origin/main，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、共用庫 `stability-lint.mjs` 與 `stability-smoke.mjs`，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。

## 本專案特有需求與地區歸類

- **地區類別**：**(A) 類硬法規／硬格式地區限定 App**
- **地區代碼（ISO 3166-1 alpha-2）**：`DE`（公開清單 `webApps` 需標記 `data-region="DE"`）。
- **法規與格式依據**：綁定德國住宅租賃法（BGB §§ 536, 536a, 536c, 814；BGH Bruttomiete 判決 VIII ZR 225/03）與德國商務書信格式 DIN 5008。
- **語系豁免（Beta 期）**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，產品介面僅提供德國母語（`de`）與英文（`en`），其餘語言優先序回退至 `en`；對外輸出的正式《Mängelanzeige》信件內容維持**德文（`de`）**以確保房東與管理公司可受理。公開清單 `tools/directory-names.json` 仍完整維護 18 語系簡短名稱並標註適用德國（DE）。
- **Beta 標記**：首版標記為 `v001 · Beta`（`version.js` 維持 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。轉正式版前須依 `PERSONA-QA.md` 通過 5 角色黑盒驗貨並視需要決定是否擴展 18 語系 UI。
- **儲存隔離相容**：所有 `localStorage` 操作僅使用 `getItem` / `setItem` / `removeItem`（不呼叫 `localStorage.clear()` 或其他 API），以確保 `tools/history.mjs` 的封存沙盒替換邏輯能正常運作。
