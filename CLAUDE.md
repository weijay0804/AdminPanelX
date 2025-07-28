## 🚨 重要規則 - 必讀

這個平台能統一管理公司內部的設備（例如伺服器、NAS、路由器等），每個設備上可能執行多個服務（例如 Web、MySQL、Redis 等），這些服務會有執行方式（如 Docker 或直接執行）、埠號、帳號密碼、依賴資源等資訊，也可能存在 port 衝突等問題

### ❌ 絕對禁止
- **絕不** 在根目錄建立新檔案 → 使用適當的模組結構
- **絕不** 直接輸出檔案到根目錄 → 使用指定的輸出資料夾
- **絕不** 建立文檔檔案 (.md) 除非用戶明確要求
- **絕不** 使用 git 指令的 -i 旗標 (不支援互動模式)
- **絕不** 使用 `find`, `grep`, `cat`, `head`, `tail`, `ls` 指令 → 使用 Read, LS, Grep, Glob 工具
- **絕不** 建立重複檔案 (manager_v2.py, enhanced_xyz.py, utils_new.js) → 總是擴展既有檔案
- **絕不** 建立同一概念的多個實作 → 單一真實來源
- **絕不** 複製貼上程式碼區塊 → 抽取成共享的工具/函數

### 📝 必須遵循
- **使用 TASK AGENTS** 處理長時間運行的操作 (>30秒)
- **TODOWRITE** 處理複雜任務 (3步以上)
- **先讀取檔案** 再編輯 - Edit/Write 工具需要先讀取檔案
- **債務預防** - 建立新檔案前，檢查是否有類似功能可擴展
- **單一真實來源** - 每個功能/概念只有一個權威實作

## 🎨 前端開發規範 - DaisyUI 優先

### 🚨 DaisyUI 使用規則
- **優先使用 DaisyUI 原生組件** - 按鈕、表單、卡片、模態框等
- **避免自定義 CSS** - 除非需要非常特殊的客制化樣式
- **使用 DaisyUI 的 class 命名** - btn, card, modal, form-control 等
- **利用 DaisyUI 主題系統** - 支援多種內建主題
- **響應式設計** - 使用 DaisyUI 的響應式 utilities

### ✅ 正確的 DaisyUI 使用方式
```tsx
// 使用 DaisyUI 原生組件
<button className="btn btn-primary">主要按鈕</button>
<div className="card bg-base-100 shadow-xl">
  <div className="card-body">
    <h2 className="card-title">卡片標題</h2>
    <p>卡片內容</p>
  </div>
</div>

// 表單組件
<div className="form-control">
  <label className="label">
    <span className="label-text">標籤</span>
  </label>
  <input type="text" className="input input-bordered" />
</div>
```

### ❌ 錯誤的做法
```tsx
// 不要自定義 CSS 樣式，除非絕對必要
<button style={{backgroundColor: 'blue', color: 'white'}}>按鈕</button>

// 不要重新發明輪子
<div className="custom-card"> // 應該用 DaisyUI 的 card
```

## 🎯 專案特定規則

### 前端架構規範
- 使用 **功能模組化架構**
- 每個 feature 都是自包含的資料夾
- 包含: components, pages, hooks, services, types
- 共享功能放在 `src/shared/` 中


## 🔍 任務開始前檢查清單

**步驟 1: 規則確認**
- [ ] ✅ 我確認並將遵循 CLAUDE.md 中的所有重要規則

**步驟 2: 任務分析**  
- [ ] 這會在根目錄建立檔案嗎？ → 如果是，改用適當的模組結構
- [ ] 這會超過 30 秒嗎？ → 如果是，使用 Task agents 而非 Bash
- [ ] 這是 3 步以上的任務嗎？ → 如果是，先使用 TodoWrite 分解
- [ ] 我將要使用 grep/find/cat 嗎？ → 如果是，改用適當的工具

**步驟 3: DaisyUI 優先檢查**
- [ ] 我需要的組件 DaisyUI 有提供嗎？ → 如果是，使用 DaisyUI 原生組件
- [ ] 我是否要自定義 CSS？ → 只有在絕對必要時才這樣做
- [ ] 我有使用 DaisyUI 的 class 命名嗎？ → 確保一致性

**步驟 4: 技術債務預防 (必須先搜尋)**
- [ ] **先搜尋**: 使用 Grep pattern="<功能>.*<關鍵字>" 找出既有實作
- [ ] **檢查既有**: 讀取找到的檔案了解目前功能
- [ ] 是否已有類似功能？ → 如果是，擴展既有程式碼
- [ ] 我是否要建立重複的類別/管理器？ → 如果是，改為整合
- [ ] 這會建立多個真實來源嗎？ → 如果是，重新設計方法


## 🌟 開發最佳實踐

1. **功能模組化**: 每個功能都是獨立的模組
2. **DaisyUI 優先**: 優先使用 DaisyUI 原生組件，避免自定義 CSS
3. **組件重用**: 共享組件放在 `src/shared/components/`
4. **類型安全**: 充分利用 TypeScript 的類型系統
5. **響應式設計**: 使用 DaisyUI 的響應式類別
6. **地圖最佳化**: 考慮地圖渲染效能和使用者體驗
7. **主題一致性**: 利用 DaisyUI 的主題系統保持視覺一致性

## 🎨 DaisyUI 常用組件參考

### 基本組件
- **按鈕**: `btn`, `btn-primary`, `btn-secondary`, `btn-accent`
- **卡片**: `card`, `card-body`, `card-title`, `card-actions`
- **表單**: `form-control`, `input`, `textarea`, `select`
- **導航**: `navbar`, `menu`, `breadcrumbs`
- **模態框**: `modal`, `modal-box`, `modal-action`

### 佈局組件
- **容器**: `container`, `grid`, `flex`
- **分割**: `divider`, `drawer`
- **標籤**: `badge`, `chip`, `tag`

## 🔗 重要資源

- **Vite 文檔**: https://vitejs.dev/
- **React 文檔**: https://react.dev/
- **DaisyUI 文檔**: https://daisyui.com/
- **DaisyUI 組件**: https://daisyui.com/components/
- **TypeScript 文檔**: https://www.typescriptlang.org/docs/

---

**⚠️ 預防勝於治療 - 從一開始就建立乾淨的架構**  
**🎯 專注於單一真實來源和擴展既有功能**  
**🎨 DaisyUI 優先，減少自定義 CSS 的使用**  
**📈 每個任務都應該維持乾淨的架構並預防技術債務**