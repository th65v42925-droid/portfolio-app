# Portfolio Design System (`DESIGN_SYSTEM.md`)

> 本文件為 Portfolio App 所有 UI 開發、迭代與跨模型協作的硬性設計憲法，對齊使用者提供的 4 張深色極簡風格 UI 參考圖。

---

## 1. 🎨 語意色彩 Token (Semantic Color Tokens)

```css
:root {
  /* 背景與表面階層 */
  --bg-canvas: #0A0A0A;       /* 主畫布底色 */
  --bg-surface: #121214;      /* 頂部列 / 底部導覽列 / Modal 底色 */
  --bg-card: #1E1E22;         /* 瀑布流卡片 / 列表項目 / 輸入框底色 */
  --bg-card-hover: #26262C;   /* 卡片與按鈕 Hover 態 */
  --bg-overlay: rgba(10, 10, 12, 0.78); /* 彈窗與選單遮罩 */

  /* 文字階層 */
  --text-primary: #F5F5F7;    /* H1 / H2 / 標題 / 重要數值 */
  --text-secondary: #A1A1AA;  /* 副標題 / 創作者 ID / 次要說明 */
  --text-muted: #6B6B73;      /* Placeholder / 時間戳 / 未選中圖示 */

  /* 強調與語意色 */
  --accent-red: #EF4444;      /* 選中底線 / 未讀紅點 / 釘選圖示 / 導覽指示點 */
  --accent-red-hover: #DC2626;
  --accent-red-soft: rgba(239, 68, 68, 0.14);
  --success: #22C55E;
  --warning: #F59E0B;

  /* 邊框與分隔線 */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);
}

/* 淺色極簡模式 (Light Mode) */
[data-theme="light"] {
  --bg-canvas: #F8F8FA;
  --bg-surface: #FFFFFF;
  --bg-card: #EFEFF4;
  --bg-card-hover: #E4E4EC;
  --bg-overlay: rgba(20, 20, 24, 0.45);

  --text-primary: #111114;
  --text-secondary: #52525B;
  --text-muted: #8E8E98;

  --border-subtle: rgba(0, 0, 0, 0.08);
  --border-strong: rgba(0, 0, 0, 0.16);
}
```

---

## 2. 🔤 雙語字體階梯 (Typography & CJK Hierarchy)

- **Font Family**: `'Inter', -apple-system, BlinkMacSystemFont, 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif`
- **英文／數字字距**：`-0.02em`（緊縮現代感，適用 `Portfolio`、`ID_1144A019`、`2.4K`）
- **中文行高保護**：內文與說明文字統一 `line-height: 1.6`（`1.5 ~ 1.7` 之間），避免筆畫擁擠。
- **字級階梯**：
  - `H1` (App 標題 / 頁面主標): `20px` / `700` / `line-height: 1.3`
  - `H2` (區塊標題如「你的追蹤」「為你推薦」): `18px` / `700` / `line-height: 1.35`
  - `Body` (列表標題、標籤): `14px` / `500` / `line-height: 1.6`
  - `Caption` (卡片 ID、成員數、時間): `12px` / `500` / `line-height: 1.4`

---

## 3. 📐 空間、圓角與陰影系統 (Spatial, Radius & Elevation)

- **手機容器寬度**：最大 `430px` 置中呈現（桌面瀏覽時模擬手機框並保留清晰邊界），行動裝置 100% 滿版。
- **間距基準**：`4px` 網格（頁面左右留白 `16px`，瀑布流欄距 `10px`，區塊間距 `20px`）。
- **固定圓角階梯**：
  - 瀑布流卡片 / 大卡片：`16px`
  - 列表列項目 / 小縮圖 / 輸入框：`12px`
  - 標籤膠囊（Chip）/ 按鈕 / 頭像：`9999px`
- **陰影（Subtle Elevation）**：
  - 浮動快捷選單 / Modal：`0 12px 32px rgba(0, 0, 0, 0.55)` + `1px solid var(--border-strong)`

---

## 4. 🎚️ 互動反饋四態 (4-State Interaction Fidelity)

1. **Default**：依語意 Token 呈現低調深色對比。
2. **Hover**：桌面端微提亮背景（`var(--bg-card-hover)`）或微上移 `translateY(-1px)`。
3. **Active (Pressed)**：所有可點擊卡片與按鈕按下時統一 `transform: scale(0.96)`。
4. **Focus**：輸入框與可聚焦元件使用 `outline: 2px solid var(--accent-red); outline-offset: 2px;`。

---

## 5. ⏱️ 動效速度與緩動曲線 (Motion Timing & Easing Curves)

- **微互動**（按鈕按壓、標籤切換、紅點出現）：`160ms cubic-bezier(0.16, 1, 0.3, 1)`
- **面板／彈窗展開**（快捷選單、Modal、頁面轉場）：`260ms cubic-bezier(0.16, 1, 0.3, 1)`

---

## 6. 🧩 標準原子元件範本 (Atomic Component Templates)

### 標籤膠囊 (Tag Chip)
```css
.tag-chip {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 9999px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: all 160ms cubic-bezier(0.16, 1, 0.3, 1);
}
.tag-chip.active {
  color: var(--text-primary);
  border-color: var(--border-strong);
  position: relative;
}
```

### 瀑布流卡片 (Masonry Card)
```css
.pin-card {
  position: relative;
  border-radius: 16px;
  background: var(--bg-card);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}
```

---

## 7. ⛔ 絕對禁止紅線清單 (Negative Constraints)

1. 嚴禁在元件中隨意使用未定義於本文件的 inline HEX 色彩。
2. 嚴禁使用純黑 `#000000` 搭配純白 `#FFFFFF` 的刺眼硬對比，請使用 `--bg-canvas` 與 `--text-primary`。
3. 嚴禁破壞圖片比例或造成 `390px` 視窗下的水平溢出（`overflow-x`）。
4. 嚴禁在「退出」按鈕寫死跳回首頁，必須呼叫導覽堆疊的 `goBack()`。
