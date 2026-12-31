# de-mietminderung 多觀點產品評審報告（v2.0）

- **評審日期**：2026-12-27｜**批次**：B7-A（DE）｜**版本**：`v001 · Beta`
- **總分**：**81 / 100**（🟡 **堪用待打磨 `polish`**｜需補 `R110 #moreApps`、修桌機下拉截字與精簡手機長頁）

## 五維評分表

| 維度 | 分數 | 核心評語 |
|---|---:|---|
| 價值與痛點定位 | 92 | 查德國法院減租區間（Warmmiete 基數）＋一鍵產出 BGB § 536c 德文 DIN 5008 通知信，實用度高 |
| 視覺美學與克制 | 86 | 左欄 8 張細線條 SVG 瑕疵卡極具質感，但桌機下拉選單微截字、手機頂列三行偏高 |
| 雙端佈局與互動 | 76 | 零溢位零重疊，但桌機 `Repair deadline` 選單截字（`3 days (Emergenc`）＋`smallBtn=1`；手機 `hdrH=131` 且 `shRatio=4.61` 過長 |
| 規範與隱私底線 | 75 | 零 CDN、零錯誤、不含個資分享 PASS；但 **漏放 `R110 #moreApps`** 且缺 `R105 !important` |
| 在地法規完整度 | 90 | 正確強調 Warmmiete（BGH VIII ZR 225/03）與 § 814 BGB 保留追討權付款提示，信件固定正式德文 |

## 合規與底線核查

- **R105 全域 `[hidden]`**：⚠️ 缺 `!important`（靜態 `R105=N`，實機 `hidViol=0`）
- **R110 雙導流與分享**：❌ **漏放 `#moreApps`**（`moreApps=[NONE]`、`moreVisInHelp=false`）；`#shareBtn` 放主頁且不帶個資
- **R042 / 穩定度**：✅ PASS（`console=0`、`page=0`、`failReq=0`、`extReq=0`、`CDN=0`、`NativeDlg=[]`、`Offline=Y`）
- **地區法規與免責**：✅ 標示 `DE · BGB §§ 536, 536c`、判例出處與非法律意見免責

## 尊重 `KNOWLEDGE.md` 定位確認

- 尊重「介面雙語但正式信件固定德文」及「分享文案絕不帶姓名／地址／租金」兩項憲法原則。

## 實機截圖觀察（桌機 1280×800 ＋ 手機 390×844）

- **桌機**：左欄 8 個瑕疵卡片搭配細線條圖示清晰易懂，但右欄 `Apartment & Defect Details` 三欄並排時，最右邊 `Repair deadline` 下拉框寬度不足，文案被截斷成 `3 days (Emergenc`。
- **手機**：頂列因標題、`DE · BGB §§ 536, 536c` 徽章與語言下拉分佔三行而拉高至 `131px`；全頁因表單與信件預覽垂直展開導致 `shRatio=4.61` 捲動偏長。

## Top 3 高槓桿建議

1. **補齊 R110 `#moreApps` 與 R105 `!important`（必修）**：於「？」彈窗底部補回 `#moreApps` 並於 CSS 加入 `[hidden] { display: none !important; }`。
2. **修正桌機 `Repair deadline` 下拉截字與過小按鈕**：放寬該下拉框寬度或精簡選項文案（如 `3 days · Urgent`），並將桌機 `smallBtn=1` 調整至 ≥ 44px。
3. **精簡手機頂列與垂直長度**：將手機版頂列徽章與標題整併縮減高度，並考慮以「Reference / Notice」雙頁籤將 `shRatio=4.61` 減半。
