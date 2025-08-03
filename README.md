# 🔍 API 搜尋平台

> 一個現代化的 API 發現與測試平台，提供類似 Google Search 的流暢搜尋體驗

[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)](https://vitejs.dev/)
[![Ant Design](https://img.shields.io/badge/Ant%20Design-5.12.8-red)](https://ant.design/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## ✨ 功能特色

### 🔍 智能搜尋系統
- **類 Google 體驗**: 即時搜尋建議、搜尋歷史、自動完成
- **進階篩選**: 支援分類、協議、認證方式、評分等多維度篩選
- **響應式設計**: 桌面端側邊欄、手機端抽屜式篩選器

### 🎯 API 管理平台
- **豐富展示**: 三種卡片模式（default、compact、detailed）
- **詳細資訊**: API 規格、使用範例、提供者資訊
- **即時測試**: 內建 API 測試工具，支援多種認證方式
- **收藏系統**: 個人 API 收藏管理

### 🌍 國際化支援
- **多語言**: 繁體中文、簡體中文、英文、日文
- **自動檢測**: 瀏覽器語言自動檢測和切換
- **本地化**: 完整的 UI 文字和日期格式本地化

### 📱 現代化 UI/UX
- **Material Design**: 基於 Ant Design 的現代化介面設計
- **深色模式**: 支援淺色/深色主題切換（規劃中）
- **無障礙**: 符合 WCAG 2.1 AA 標準
- **動效設計**: 流暢的過渡動畫和互動反饋

## 🏗️ 技術架構

### 核心技術棧
```
🎯 前端框架     React 18.2.0 + TypeScript 5.2.2
⚡ 建置工具     Vite 5.0.8
🎨 UI 框架      Ant Design 5.12.8  
🔄 狀態管理     Redux Toolkit 2.0.1 + RTK Query
🧭 路由管理     React Router v6
🌍 國際化       i18next + react-i18next
📝 程式碼品質   ESLint + Prettier + Husky
```

### 架構設計
- **微前端架構**: 模組化設計，便於擴展和維護
- **組件驅動開發**: 可復用的組件庫和設計系統
- **類型安全**: 完整的 TypeScript 類型定義
- **服務層封裝**: 統一的 API 調用和錯誤處理

## 🚀 快速開始

### 系統需求
- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **作業系統**: Windows 10+, macOS 10.15+, Ubuntu 18.04+

### 安裝與執行
```bash
# 克隆專案
git clone <repository-url>
cd micro-frontend-search

# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 開啟瀏覽器訪問
open http://localhost:5173
```

### 建置與部署
```bash
# 建置生產版本
npm run build

# 預覽生產版本
npm run preview

# 程式碼檢查
npm run lint

# 格式化程式碼
npm run format

# 類型檢查
npm run type-check
```

## 📁 專案結構

```
src/
├── 📁 components/          # 🧩 可復用組件庫
│   ├── api/               #   📊 API 相關組件
│   ├── common/            #   🔧 通用組件
│   ├── layout/            #   📐 版面配置組件
│   └── search/            #   🔍 搜尋相關組件
├── 📁 pages/              # 📄 頁面組件
│   ├── HomePage/          #   🏠 首頁
│   ├── SearchPage/        #   🔍 搜尋頁面
│   ├── DetailPage/        #   📋 API 詳情頁
│   └── DocsPage/          #   📚 文檔頁面
├── 📁 store/              # 🗃️ 狀態管理
│   ├── api/               #   🌐 RTK Query API
│   └── slices/            #   🍰 Redux Slices
├── 📁 hooks/              # 🎣 自定義 Hooks
├── 📁 types/              # 📝 TypeScript 類型定義
├── 📁 i18n/               # 🌍 國際化資源
├── 📁 theme/              # 🎨 主題配置
├── 📁 constants/          # 📌 常量定義
├── 📁 services/           # ⚙️ API 服務層
└── 📁 utils/              # 🛠️ 工具函數
```

## 📖 文檔導覽

### 🏗️ 架構與設計
- **[技術架構](./docs/architecture.md)** - 系統架構、設計模式、技術選型
- **[組件文檔](./docs/components.md)** - 組件 API、使用範例、最佳實踐

### 🛠️ 開發指南
- **[開發環境](./docs/development.md)** - 環境設置、開發流程、調試技巧
- **[API 文檔](./docs/api.md)** - API 介面規格、資料模型、範例

### 🚀 部署與維護
- **[部署指南](./docs/deployment.md)** - 建置配置、部署流程、環境管理
- **[故障排除](./docs/troubleshooting.md)** - 常見問題、解決方案、最佳實踐

### 🤝 參與貢獻
- **[貢獻指南](./docs/contributing.md)** - 開發規範、提交流程、代碼審查

## 🎯 核心功能演示

### 智能搜尋
```typescript
// 特色功能
✅ 即時搜尋建議
✅ 搜尋歷史記錄  
✅ 多維度篩選
✅ 智能排序
✅ 響應式設計
```

### API 管理
```typescript
// 展示模式
🔹 default  - 標準卡片模式
🔹 compact  - 精簡列表模式  
🔹 detailed - 詳細資訊模式
```

### 使用者體驗
```typescript
// 互動設計
🎨 流暢動畫效果
📱 手機端友好
🌍 多語言支援
♿ 無障礙設計
🔍 類 Google 體驗
```

## 🏆 專案亮點

- **🎯 業務價值**: 解決 API 發現難題，提升開發者效率
- **⚡ 技術創新**: 採用最新技術棧，確保代碼品質和可維護性
- **🎨 設計優秀**: 現代化 UI 設計，優秀的使用者體驗
- **🔧 開發友好**: 完整的開發工具鏈，標準化的開發流程
- **📈 可擴展性**: 微前端架構，支援功能模組化擴展

## 🤝 參與貢獻

我們歡迎任何形式的貢獻！請閱讀 [貢獻指南](./docs/contributing.md) 了解如何參與專案開發。

### 貢獻方式
- 🐛 回報 Bug
- 💡 提出功能建議  
- 📝 改善文檔
- 🔧 提交代碼
- 🧪 編寫測試

## 📄 授權協議

本專案採用 [MIT License](LICENSE) 授權協議。

## 🙏 致謝

感謝所有為這個專案做出貢獻的開發者和設計師！

---

⭐ 如果這個專案對您有幫助，請給我們一個星星！