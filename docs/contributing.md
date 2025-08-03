# 🤝 貢獻指南

## 目錄
- [歡迎貢獻](#歡迎貢獻)
- [貢獻方式](#貢獻方式)
- [開發環境設置](#開發環境設置)
- [代碼規範](#代碼規範)
- [提交指南](#提交指南)
- [Pull Request 流程](#pull-request-流程)
- [問題回報](#問題回報)
- [社群指導原則](#社群指導原則)

## 歡迎貢獻

感謝您對 API 搜尋平台的關注！我們歡迎各種形式的貢獻，無論是修復 Bug、新增功能、改善文檔還是提供建議。

### 為什麼要貢獻？

- 🚀 **提升技能**: 參與真實專案，提升開發技能
- 🌟 **開源社群**: 成為開源社群的一員
- 💡 **影響產品**: 直接影響數千名開發者使用的工具
- 🏆 **職涯發展**: 在履歷上展示開源貢獻經驗
- 🤝 **建立人脈**: 與來自世界各地的開發者協作

### 我們需要的幫助

- 🐛 **Bug 修復**: 修復已知問題
- ✨ **功能開發**: 實現新功能和改進
- 📚 **文檔改善**: 更新和改善文檔
- 🧪 **測試撰寫**: 增加測試覆蓋率
- 🎨 **UI/UX 改進**: 改善使用者介面和體驗
- 🌍 **國際化**: 翻譯和本地化支援
- 🔧 **工具改進**: 改善開發工具和流程

## 貢獻方式

### 🐛 Bug 回報

發現問題時，請先檢查是否已有相關 Issue，如果沒有請建立新的 Issue：

1. **詳細描述問題**
   - 預期行為 vs 實際行為
   - 重現步驟
   - 螢幕截圖或錄影

2. **提供環境資訊**
   - 作業系統和版本
   - 瀏覽器和版本
   - Node.js 版本
   - 專案版本

3. **附加資訊**
   - 錯誤訊息
   - 瀏覽器開發者工具的 Console 輸出
   - 相關的程式碼片段

### 💡 功能建議

建議新功能前，請：

1. **搜尋現有 Issue** 確認是否已有相似建議
2. **描述使用場景** 說明為什麼需要這個功能
3. **提供設計想法** 簡單描述實現方式
4. **考慮替代方案** 是否有其他解決方案

### 🔧 程式碼貢獻

1. **Fork 專案** 到您的 GitHub 帳號
2. **建立功能分支** 從 `develop` 分支建立
3. **開發功能** 遵循代碼規範
4. **撰寫測試** 確保功能正常運作
5. **提交變更** 使用規範的提交訊息
6. **建立 Pull Request** 詳細描述變更內容

### 📚 文檔貢獻

文檔同樣重要！您可以：

- 修正錯字和語法錯誤
- 改善說明的清晰度
- 新增範例和教學
- 翻譯成其他語言
- 更新過時的資訊

## 開發環境設置

### 前置需求

確保您的開發環境已安裝：

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0  
- **Git** >= 2.25.0

### 快速開始

```bash
# 1. Fork 並 Clone 專案
git clone https://github.com/your-username/api-search-platform.git
cd api-search-platform

# 2. 安裝依賴
npm install

# 3. 設定環境變數
cp .env.example .env.local

# 4. 啟動開發伺服器
npm run dev

# 5. 開啟瀏覽器
open http://localhost:5173
```

### 開發分支策略

```
main                    # 生產分支 - 穩定版本
├── develop            # 開發分支 - 整合分支
│   ├── feature/xxx    # 功能分支
│   ├── bugfix/xxx     # 修復分支
│   └── docs/xxx       # 文檔分支
└── hotfix/xxx         # 緊急修復分支
```

#### 分支命名規範

- `feature/api-search-enhancement` - 新功能
- `bugfix/search-filter-issue` - Bug 修復
- `docs/api-documentation-update` - 文檔更新
- `refactor/component-structure` - 重構
- `test/search-component-tests` - 測試

### 本地開發工作流程

```bash
# 1. 確保 develop 分支是最新的
git checkout develop
git pull upstream develop

# 2. 建立功能分支
git checkout -b feature/your-feature-name

# 3. 開發過程中定期提交
git add .
git commit -m "feat: add search functionality"

# 4. 保持分支與 develop 同步
git fetch upstream
git rebase upstream/develop

# 5. 推送到您的 Fork
git push origin feature/your-feature-name

# 6. 建立 Pull Request
```

## 代碼規範

### TypeScript 規範

#### 類型定義

```typescript
// ✅ 好的寫法
interface SearchFilters {
  category?: string;
  protocol?: APIProtocol;
  rating?: number;
}

// ❌ 避免的寫法  
interface SearchFilters {
  category?: any;
  protocol?: any;
  rating?: any;
}
```

#### 函數定義

```typescript
// ✅ 好的寫法 - 明確的參數和返回類型
const searchAPIs = async (
  filters: SearchFilters
): Promise<SearchResults> => {
  // 實現邏輯
};

// ❌ 避免的寫法 - 缺少類型註釋
const searchAPIs = async (filters) => {
  // 實現邏輯
};
```

#### 組件定義

```typescript
// ✅ 好的寫法
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  loading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = '搜尋 API...',
  loading = false,
}) => {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={loading}
    />
  );
};
```

### 程式碼風格

#### 命名規範

```typescript
// 組件 - PascalCase
const SearchResults = () => {};

// 函數和變數 - camelCase
const searchKeyword = 'react';
const handleSearchSubmit = () => {};

// 常數 - UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';
const MAX_SEARCH_RESULTS = 100;

// 類型和介面 - PascalCase
interface APIResponse {}
type SearchParams = {};

// 檔案名稱
SearchBar.tsx          // 組件
useSearch.ts          // Hook
searchUtils.ts        // 工具函數
apiConstants.ts       // 常數
```

#### 檔案結構

```typescript
// 組件檔案結構
import React, { useState, useCallback } from 'react';
import { Button, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

import { SearchBarProps } from './SearchBar.types';
import { useDebounce } from '@/hooks';
import { validateSearchQuery } from '@/utils';

import './SearchBar.styles.css';

export const SearchBar: React.FC<SearchBarProps> = ({ ... }) => {
  // 1. State 定義
  const [query, setQuery] = useState('');
  
  // 2. Hooks 使用
  const debouncedQuery = useDebounce(query, 300);
  
  // 3. 事件處理
  const handleSubmit = useCallback(() => {
    // 處理邏輯
  }, []);
  
  // 4. 渲染
  return (
    <div className="search-bar">
      {/* JSX 內容 */}
    </div>
  );
};

// 顯示名稱
SearchBar.displayName = 'SearchBar';
```

### 註解規範

```typescript
/**
 * 搜尋 API 的主要組件
 * 
 * @param value - 當前搜尋值
 * @param onChange - 搜尋值變更時的回調函數
 * @param onSearch - 執行搜尋時的回調函數
 * @param placeholder - 輸入框提示文字
 * @param loading - 是否正在載入中
 * 
 * @example
 * ```tsx
 * <SearchBar
 *   value={keyword}
 *   onChange={setKeyword}
 *   onSearch={handleSearch}
 *   placeholder="搜尋 API..."
 *   loading={isLoading}
 * />
 * ```
 */
export const SearchBar: React.FC<SearchBarProps> = ({ ... }) => {
  // TODO: 實現自動完成功能
  
  // FIXME: 修復快速輸入時的記憶體洩漏問題
  
  // NOTE: 這裡使用 debounce 來避免過度請求
  const debouncedQuery = useDebounce(query, 300);
  
  return (
    // JSX
  );
};
```

### 測試規範

#### 單元測試

```typescript
// SearchBar.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  const mockOnChange = jest.fn();
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with placeholder text', () => {
    render(
      <SearchBar
        value=""
        onChange={mockOnChange}
        onSearch={mockOnSearch}
        placeholder="搜尋 API..."
      />
    );

    expect(screen.getByPlaceholderText('搜尋 API...')).toBeInTheDocument();
  });

  it('calls onChange when user types', async () => {
    const user = userEvent.setup();
    
    render(
      <SearchBar
        value=""
        onChange={mockOnChange}
        onSearch={mockOnSearch}
      />
    );

    const input = screen.getByRole('textbox');
    await user.type(input, 'payment');

    expect(mockOnChange).toHaveBeenCalledWith('payment');
  });

  it('calls onSearch when form is submitted', async () => {
    const user = userEvent.setup();
    
    render(
      <SearchBar
        value="payment"
        onChange={mockOnChange}
        onSearch={mockOnSearch}
      />
    );

    const button = screen.getByRole('button', { name: /搜尋/i });
    await user.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith('payment');
  });
});
```

#### 整合測試

```typescript
// SearchFlow.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { SearchPage } from '@/pages';

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
};

describe('Search Flow', () => {
  it('performs search and displays results', async () => {
    const user = userEvent.setup();
    
    renderWithProviders(<SearchPage />);

    // 輸入搜尋關鍵字
    const searchInput = screen.getByPlaceholderText('搜尋 API...');
    await user.type(searchInput, 'payment');

    // 點擊搜尋按鈕
    const searchButton = screen.getByRole('button', { name: /搜尋/i });
    await user.click(searchButton);

    // 等待搜尋結果
    await waitFor(() => {
      expect(screen.getByText(/搜尋結果/i)).toBeInTheDocument();
    });

    // 驗證結果顯示
    expect(screen.getByText(/找到.*個結果/)).toBeInTheDocument();
  });
});
```

## 提交指南

### 提交訊息規範

我們使用 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

#### 格式

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

#### 類型說明

| 類型 | 描述 | 範例 |
|------|------|------|
| `feat` | 新功能 | `feat(search): add advanced filtering options` |
| `fix` | Bug 修復 | `fix(api): resolve authentication token refresh` |
| `docs` | 文檔更新 | `docs(readme): update installation instructions` |
| `style` | 代碼格式化 | `style(components): format with prettier` |
| `refactor` | 重構代碼 | `refactor(hooks): extract common search logic` |
| `test` | 測試相關 | `test(search): add unit tests for filters` |
| `chore` | 建置或輔助工具 | `chore(deps): upgrade react to v18.2.0` |
| `perf` | 效能改善 | `perf(search): optimize query debouncing` |
| `ci` | CI/CD 相關 | `ci(github): add automated deployment` |

#### 範例

```bash
# 功能開發
feat(search): add real-time search suggestions

Implement autocomplete functionality with:
- Debounced API calls to prevent excessive requests  
- Keyboard navigation support (arrow keys, enter, esc)
- Search history persistence in localStorage
- Loading states and error handling

Closes #123

# Bug 修復
fix(filters): resolve category filter reset issue

The category filter was not being reset when the reset button was clicked.
This was caused by missing state update in the resetFilters function.

Fixes #456

# 文檔更新
docs(api): add examples for search endpoints

Add comprehensive examples for:
- Basic search queries
- Advanced filtering options
- Response format documentation
- Error handling examples
```

### 提交檢查清單

在提交前，請確認：

- [ ] **程式碼風格**: 遵循專案代碼規範
- [ ] **類型檢查**: `npm run type-check` 通過
- [ ] **代碼檢查**: `npm run lint` 無錯誤
- [ ] **測試覆蓋**: 新功能包含對應測試
- [ ] **測試通過**: `npm run test` 全部通過
- [ ] **文檔更新**: 更新相關文檔
- [ ] **提交訊息**: 遵循 Conventional Commits 規範

### Git Hooks

專案配置了 Git Hooks 來自動執行檢查：

```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{md,json}": [
      "prettier --write"
    ]
  }
}
```

## Pull Request 流程

### 建立 Pull Request

1. **確保分支最新**
   ```bash
   git checkout develop
   git pull upstream develop
   git checkout your-feature-branch
   git rebase develop
   ```

2. **推送分支**
   ```bash
   git push origin your-feature-branch
   ```

3. **建立 PR**
   - 前往 GitHub 建立 Pull Request
   - 選擇目標分支為 `develop`
   - 填寫 PR 範本

### PR 範本

```markdown
## 📝 變更描述

簡潔地描述這個 PR 的內容。

## 🔧 變更類型

- [ ] Bug 修復 (非重大變更，修復問題)
- [ ] 新功能 (非重大變更，新增功能)
- [ ] 重大變更 (會導致現有功能無法正常運作的修復或功能)
- [ ] 文檔更新
- [ ] 其他 (請說明):

## 🧪 測試

描述您如何測試這些變更：

- [ ] 單元測試
- [ ] 整合測試
- [ ] 手動測試
- [ ] 效能測試

## 📷 螢幕截圖 (如適用)

如果變更涉及 UI，請附上螢幕截圖。

## ✅ 檢查清單

- [ ] 我的代碼遵循專案的代碼風格指南
- [ ] 我已經對自己的代碼進行了自我檢查
- [ ] 我已經為代碼添加了必要的註解
- [ ] 我已經更新了相關文檔
- [ ] 我的變更不會產生新的警告
- [ ] 我已經添加了證明修復有效或功能可用的測試
- [ ] 新的和現有的單元測試都通過了

## 🔗 相關 Issue

關閉 #(issue 編號)

## 📚 額外資訊

任何其他有用的資訊或背景資料。
```

### 代碼審查

#### 審查要點

**功能性**
- [ ] 功能是否按需求正常運作
- [ ] 邊界情況是否被正確處理
- [ ] 錯誤處理是否充分

**代碼品質**
- [ ] 代碼是否清晰易懂
- [ ] 是否遵循 DRY 原則
- [ ] 是否有不必要的複雜度

**效能**
- [ ] 是否有效能問題
- [ ] 記憶體使用是否合理
- [ ] 是否有不必要的重新渲染

**安全性**
- [ ] 是否有安全漏洞
- [ ] 輸入驗證是否充分
- [ ] 敏感資訊是否被適當保護

**測試**
- [ ] 測試覆蓋率是否足夠
- [ ] 測試是否有意義
- [ ] 測試是否穩定可靠

#### 給出建設性回饋

```markdown
# 好的回饋範例

## 建議
考慮使用 `useMemo` 來優化這個計算，因為它在每次渲染時都會執行：

```typescript
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);
```

## 問題
這裡可能會有記憶體洩漏的風險，建議在 `useEffect` 中返回清理函數：

```typescript
useEffect(() => {
  const timer = setInterval(() => {
    // ...
  }, 1000);
  
  return () => clearInterval(timer);
}, []);
```

## 讚美
這個抽象設計得很好！將搜尋邏輯封裝到自定義 hook 中讓組件保持簡潔。
```

### 合併要求

PR 合併需要滿足：

- [ ] **至少一個審查**: 獲得維護者或資深貢獻者的批准
- [ ] **所有檢查通過**: CI/CD 管道中的所有檢查都必須通過
- [ ] **無衝突**: 分支必須與目標分支保持同步
- [ ] **文檔完整**: 包含必要的文檔更新

## 問題回報

### Bug 回報範本

```markdown
## 🐛 Bug 描述

清楚簡潔地描述 bug 是什麼。

## 🔄 重現步驟

重現該問題的步驟：
1. 前往 '...'
2. 點擊 '....'
3. 滾動到 '....'
4. 看到錯誤

## 💭 預期行為

清楚簡潔地描述您預期會發生什麼。

## 📷 螢幕截圖

如果適用，添加螢幕截圖來幫助解釋您的問題。

## 🖥️ 環境資訊

- 作業系統: [e.g. macOS 12.6]
- 瀏覽器: [e.g. Chrome 108.0.5359.124]
- Node.js 版本: [e.g. 18.12.1]
- 專案版本: [e.g. 1.2.3]

## 📝 額外資訊

任何其他有關問題的背景資料。

## 🔧 可能的解決方案

如果您有想法，請描述可能的解決方案。
```

### 功能建議範本

```markdown
## 🚀 功能建議

### 問題描述
清楚描述您遇到的問題或需求。

### 建議的解決方案
描述您希望看到的功能或改進。

### 替代方案
描述您考慮過的其他解決方案或功能。

### 使用場景
描述這個功能在什麼情況下會被使用。

### 額外資訊
任何其他相關的背景資料、截圖或參考資料。
```

## 社群指導原則

### 行為準則

我們致力於為每個人提供友善、安全和歡迎的環境，無論：

- 性別、性別認同和表達
- 性取向
- 殘疾狀況
- 種族或民族
- 宗教信仰
- 年齡
- 經驗水平

### 預期行為

- **尊重**: 尊重不同的觀點和經驗
- **建設性**: 提供建設性的批評和回饋
- **包容性**: 使用包容性的語言
- **協作**: 專注於對社群最有利的事情
- **同理心**: 對其他社群成員表現同理心

### 不可接受的行為

- 使用性別化語言或圖像
- 人身攻擊或政治攻擊
- 公開或私人騷擾
- 發布他人私人資訊
- 其他在專業環境中不當的行為

### 溝通指南

#### 在 Issue 和 PR 中

- **清晰**: 使用清晰、具體的語言
- **禮貌**: 保持禮貌和專業
- **耐心**: 對新手保持耐心
- **建設性**: 提供建設性的建議

#### 程式碼審查中

- **專注於程式碼**: 評論程式碼，不是人
- **解釋原因**: 說明為什麼建議某種變更
- **提供範例**: 在可能的情況下提供範例
- **認可好的工作**: 認可和讚揚好的程式碼

### 獲得幫助

如果您需要幫助或有疑問：

1. **查閱文檔**: 首先檢查現有文檔
2. **搜尋 Issues**: 查看是否已有相關討論
3. **建立 Issue**: 如果找不到答案，建立新的 Issue
4. **聯繫維護者**: 通過電子郵件聯繫專案維護者

### 認可貢獻者

我們重視每一個貢獻，並會在以下方式認可貢獻者：

- **Contributors 清單**: 在 README 中列出所有貢獻者
- **發版說明**: 在發版說明中感謝貢獻者
- **社群媒體**: 在社群媒體上分享重大貢獻

---

感謝您閱讀貢獻指南！我們期待您的參與，讓 API 搜尋平台變得更好。如果您有任何問題，請隨時建立 Issue 或聯繫維護者。

**讓我們一起建立更好的開發者工具！** 🚀