# 🛠️ 開發指南

## 目錄
- [開發環境設置](#開發環境設置)
- [專案結構說明](#專案結構說明)
- [開發工作流程](#開發工作流程)
- [程式碼規範](#程式碼規範)
- [調試技巧](#調試技巧)
- [測試指南](#測試指南)
- [常用命令](#常用命令)
- [開發最佳實踐](#開發最佳實踐)

## 開發環境設置

### 系統需求

| 軟體 | 最低版本 | 推薦版本 | 備註 |
|------|----------|----------|------|
| **Node.js** | 18.0.0 | 20.x LTS | 建議使用 LTS 版本 |
| **npm** | 9.0.0 | 最新穩定版 | 或使用 yarn, pnpm |
| **Git** | 2.25.0 | 最新版本 | 版本控制 |
| **VS Code** | 1.70.0 | 最新版本 | 推薦編輯器 |

### 推薦的 VS Code 擴展

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-json",
    "yzhang.markdown-all-in-one"
  ]
}
```

### 環境安裝步驟

#### 1. 克隆專案
```bash
# 使用 HTTPS
git clone https://github.com/your-org/api-search-platform.git

# 或使用 SSH
git clone git@github.com:your-org/api-search-platform.git

# 進入專案目錄
cd api-search-platform
```

#### 2. 安裝依賴
```bash
# 使用 npm (推薦)
npm install

# 或使用 yarn
yarn install

# 或使用 pnpm
pnpm install
```

#### 3. 環境變數配置
```bash
# 複製環境變數範本
cp .env.example .env.local

# 編輯環境變數
nano .env.local
```

#### 4. 環境變數說明
```bash
# .env.local
NODE_ENV=development
REACT_APP_API_BASE_URL=http://localhost:3001/api
REACT_APP_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=development

# 可選配置
REACT_APP_SENTRY_DSN=your_sentry_dsn
REACT_APP_GOOGLE_ANALYTICS_ID=your_ga_id
```

#### 5. 啟動開發伺服器
```bash
npm run dev
```

開發伺服器將在 `http://localhost:5173` 啟動。

## 專案結構說明

### 根目錄結構
```
micro-frontend-search/
├── 📁 public/              # 靜態資源
│   ├── favicon.ico         # 網站圖標
│   ├── logo192.png         # PWA 圖標
│   └── manifest.json       # PWA 配置
├── 📁 src/                 # 源代碼
├── 📁 docs/                # 專案文檔
├── 📁 tests/               # 測試文件
├── 📄 package.json         # 專案配置
├── 📄 tsconfig.json        # TypeScript 配置
├── 📄 vite.config.ts       # Vite 配置
├── 📄 eslint.config.js     # ESLint 配置
├── 📄 .prettierrc          # Prettier 配置
├── 📄 .gitignore           # Git 忽略文件
└── 📄 README.md           # 專案說明
```

### src/ 目錄詳細結構
```
src/
├── 📁 components/          # 組件庫
│   ├── 📁 api/            # API 相關組件
│   │   ├── APICard/       # API 卡片組件
│   │   ├── APIDetails/    # API 詳情組件
│   │   └── APITester/     # API 測試組件
│   ├── 📁 common/         # 通用組件
│   │   ├── Button/        # 按鈕組件
│   │   ├── Loading/       # 載入組件
│   │   └── ErrorBoundary/ # 錯誤邊界
│   ├── 📁 layout/         # 佈局組件
│   │   ├── Layout/        # 主佈局
│   │   ├── Header/        # 頂部導航
│   │   └── Footer/        # 底部組件
│   └── 📁 search/         # 搜尋組件
│       ├── SearchBar/     # 搜尋列
│       ├── SearchFilters/ # 篩選器
│       └── SearchResults/ # 搜尋結果
├── 📁 pages/              # 頁面組件
│   ├── HomePage/          # 首頁
│   ├── SearchPage/        # 搜尋頁面
│   ├── DetailPage/        # 詳情頁面
│   └── DocsPage/          # 文檔頁面
├── 📁 store/              # 狀態管理
│   ├── 📁 api/           # RTK Query API
│   │   ├── apiSlice.ts   # 基礎 API 配置
│   │   ├── searchApi.ts  # 搜尋 API
│   │   └── userApi.ts    # 使用者 API
│   ├── 📁 slices/        # Redux Slices
│   │   ├── uiSlice.ts    # UI 狀態
│   │   └── userSlice.ts  # 使用者狀態
│   ├── store.ts          # Store 配置
│   └── hooks.ts          # 類型化 hooks
├── 📁 hooks/              # 自定義 hooks
│   ├── useSearch.ts       # 搜尋邏輯
│   ├── useDebounce.ts     # 防抖 hook
│   └── useLocalStorage.ts # 本地儲存 hook
├── 📁 types/              # TypeScript 類型
│   ├── api.ts            # API 相關類型
│   ├── common.ts         # 通用類型
│   └── index.ts          # 類型匯出
├── 📁 constants/          # 常數定義
│   ├── api.ts            # API 常數
│   ├── ui.ts             # UI 常數
│   └── index.ts          # 常數匯出
├── 📁 utils/              # 工具函數
│   ├── format.ts         # 格式化工具
│   ├── validation.ts     # 驗證工具
│   └── helpers.ts        # 輔助函數
├── 📁 i18n/               # 國際化
│   ├── 📁 locales/       # 語言檔案
│   │   ├── zh-TW.json    # 繁體中文
│   │   ├── zh-CN.json    # 簡體中文
│   │   ├── en.json       # 英文
│   │   └── ja.json       # 日文
│   └── index.ts          # i18n 配置
├── 📁 theme/              # 主題配置
│   ├── antd.ts           # Ant Design 主題
│   └── variables.ts      # CSS 變數
├── 📄 App.tsx             # 主應用組件
├── 📄 main.tsx            # 應用入口
└── 📄 vite-env.d.ts       # Vite 類型定義
```

### 組件結構範例
```
components/APICard/
├── 📄 APICard.tsx         # 主組件
├── 📄 APICard.types.ts    # 類型定義
├── 📄 APICard.styles.ts   # 樣式定義
├── 📄 APICard.test.tsx    # 單元測試
├── 📄 APICard.stories.tsx # Storybook 故事
└── 📄 index.ts            # 匯出文件
```

## 開發工作流程

### Git 工作流程

#### 1. 分支策略
```bash
main                    # 主分支 - 生產環境
├── develop            # 開發分支 - 測試環境  
│   ├── feature/xxx    # 功能分支
│   ├── bugfix/xxx     # 修復分支
│   └── hotfix/xxx     # 緊急修復分支
```

#### 2. 開發流程
```bash
# 1. 從 develop 創建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/api-search-enhancement

# 2. 開發功能
# ... 進行開發工作 ...

# 3. 提交代碼
git add .
git commit -m "feat: add advanced search filters"

# 4. 推送分支
git push origin feature/api-search-enhancement

# 5. 創建 Pull Request
# 在 GitHub/GitLab 上創建 PR 到 develop 分支

# 6. 代碼審查通過後合併
git checkout develop
git pull origin develop
git branch -d feature/api-search-enhancement
```

### 提交信息規範

使用 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

```bash
# 格式
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]

# 類型說明
feat:     # 新功能
fix:      # 修復 bug
docs:     # 文檔更新
style:    # 代碼格式化
refactor: # 重構代碼
test:     # 測試相關
chore:    # 建置流程或輔助工具變動

# 範例
feat(search): add advanced filtering options
fix(api): resolve authentication token refresh issue
docs(readme): update installation instructions
style(components): format code with prettier
refactor(hooks): extract common search logic
test(api): add unit tests for search endpoint
chore(deps): upgrade react to v18.2.0
```

### 代碼審查檢查清單

- [ ] **功能完整性**: 功能是否按需求實現
- [ ] **代碼品質**: 是否遵循專案代碼規範
- [ ] **類型安全**: TypeScript 類型是否正確
- [ ] **效能考量**: 是否有效能問題或優化空間
- [ ] **測試覆蓋**: 是否包含必要的測試
- [ ] **文檔更新**: 是否更新相關文檔
- [ ] **安全檢查**: 是否存在安全漏洞
- [ ] **相容性**: 是否影響現有功能

## 程式碼規範

### TypeScript 規範

#### 1. 類型定義
```typescript
// ✅ 好的寫法
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ❌ 避免的寫法
interface User {
  id: any;
  name: any;
  email: any;
  avatar: any;
}
```

#### 2. 函數定義
```typescript
// ✅ 好的寫法 - 明確的參數和返回類型
const fetchUser = async (id: string): Promise<User> => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// ❌ 避免的寫法 - 缺少類型標註
const fetchUser = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};
```

#### 3. 組件 Props 類型
```typescript
// ✅ 好的寫法
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false 
}) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
};
```

### ESLint 配置

```javascript
// eslint.config.js
export default [
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    rules: {
      // TypeScript 規則
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      
      // React 規則
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/prop-types': 'off', // 使用 TypeScript
      
      // 一般規則
      'no-console': 'warn',
      'no-debugger': 'error',
      'prefer-const': 'error',
    },
  },
];
```

### Prettier 配置

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```

### 命名規範

#### 1. 檔案命名
```
// 組件檔案 - PascalCase
APICard.tsx
SearchResults.tsx

// Hook 檔案 - camelCase
useSearch.ts
useDebounce.ts

// 工具檔案 - camelCase
formatters.ts
validators.ts

// 常數檔案 - camelCase
apiConstants.ts
uiConstants.ts
```

#### 2. 變數命名
```typescript
// 常數 - UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';
const MAX_RETRY_COUNT = 3;

// 變數和函數 - camelCase
const searchQuery = 'react hooks';
const handleSearchSubmit = () => {};

// 組件 - PascalCase
const APICard = () => {};
const SearchFilters = () => {};

// 類型和介面 - PascalCase
interface APIResponse {}
type SearchParams = {};
```

## 調試技巧

### 1. React Developer Tools

安裝 React Developer Tools 瀏覽器擴展：
- [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

#### 使用技巧
```typescript
// 1. 組件命名便於調試
const SearchResults = () => {
  // 設置 displayName 便於識別
  SearchResults.displayName = 'SearchResults';
  return <div>...</div>;
};

// 2. 使用 React.memo 時保留名稱
const MemoizedAPICard = React.memo(APICard);
MemoizedAPICard.displayName = 'APICard(Memo)';
```

### 2. Redux DevTools

安裝 Redux DevTools：
- [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

#### Store 配置
```typescript
// store/store.ts
export const store = configureStore({
  reducer: {
    api: apiSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});
```

### 3. 調試工具函數

```typescript
// utils/debug.ts
export const debugLog = (message: string, data?: any) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[DEBUG] ${message}`, data);
  }
};

export const debugError = (message: string, error?: any) => {
  if (process.env.NODE_ENV === 'development') {
    console.error(`[ERROR] ${message}`, error);
  }
};

// 使用範例
const SearchPage = () => {
  const { data, loading, error } = useGetAPIsQuery();
  
  useEffect(() => {
    debugLog('Search data updated', { data, loading, error });
  }, [data, loading, error]);
  
  return <div>...</div>;
};
```

### 4. 網路請求調試

```typescript
// store/api/apiSlice.ts
export const apiSlice = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      // 調試請求標頭
      if (process.env.NODE_ENV === 'development') {
        console.log('API Request Headers:', headers);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    searchAPIs: builder.query({
      query: (params) => {
        // 調試請求參數
        if (process.env.NODE_ENV === 'development') {
          console.log('Search API Params:', params);
        }
        return { url: 'search', params };
      },
    }),
  }),
});
```

## 測試指南

### 測試策略

```
測試金字塔
    /\
   /E2E\     ← 端到端測試 (少量)
  /____\
 /Integration\ ← 整合測試 (適量)
/__________\
/Unit Tests\ ← 單元測試 (大量)
```

### 1. 單元測試範例

```typescript
// components/APICard/APICard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { APICard } from './APICard';
import { mockAPI } from '../../__mocks__/api';

describe('APICard', () => {
  const mockOnView = jest.fn();
  const mockOnFavorite = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders API information correctly', () => {
    render(
      <APICard 
        api={mockAPI} 
        onView={mockOnView} 
        onFavorite={mockOnFavorite} 
      />
    );

    expect(screen.getByText(mockAPI.name)).toBeInTheDocument();
    expect(screen.getByText(mockAPI.shortDescription)).toBeInTheDocument();
  });

  it('calls onView when card is clicked', () => {
    render(
      <APICard 
        api={mockAPI} 
        onView={mockOnView} 
        onFavorite={mockOnFavorite} 
      />
    );

    fireEvent.click(screen.getByTestId('api-card'));
    expect(mockOnView).toHaveBeenCalledWith(mockAPI.id);
  });

  it('calls onFavorite when favorite button is clicked', () => {
    render(
      <APICard 
        api={mockAPI} 
        onView={mockOnView} 
        onFavorite={mockOnFavorite} 
      />
    );

    fireEvent.click(screen.getByTestId('favorite-button'));
    expect(mockOnFavorite).toHaveBeenCalledWith(mockAPI.id);
  });
});
```

### 2. Hook 測試範例

```typescript
// hooks/useSearch.test.ts
import { renderHook, act } from '@testing-library/react';
import { useSearch } from './useSearch';

describe('useSearch', () => {
  it('should initialize with empty search state', () => {
    const { result } = renderHook(() => useSearch());

    expect(result.current.keyword).toBe('');
    expect(result.current.results).toEqual([]);
    expect(result.current.loading).toBe(false);
  });

  it('should update keyword when updateKeyword is called', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateKeyword('test search');
    });

    expect(result.current.keyword).toBe('test search');
  });
});
```

### 3. 整合測試範例

```typescript
// tests/integration/SearchFlow.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from '../store/store';
import { SearchPage } from '../pages/SearchPage/SearchPage';

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('Search Flow Integration', () => {
  it('should perform search and display results', async () => {
    renderWithProviders(<SearchPage />);

    // 輸入搜尋關鍵字
    const searchInput = screen.getByPlaceholderText('搜尋 API...');
    fireEvent.change(searchInput, { target: { value: 'payment' } });
    
    // 點擊搜尋按鈕
    const searchButton = screen.getByRole('button', { name: '搜尋' });
    fireEvent.click(searchButton);

    // 等待搜尋結果
    await waitFor(() => {
      expect(screen.getByText('搜尋結果')).toBeInTheDocument();
    });

    // 驗證結果顯示
    expect(screen.getByText(/找到.*個結果/)).toBeInTheDocument();
  });
});
```

## 常用命令

### 開發命令
```bash
# 啟動開發伺服器
npm run dev

# 建置專案
npm run build

# 預覽建置結果
npm run preview

# 類型檢查
npm run type-check

# 程式碼檢查
npm run lint

# 自動修復 lint 問題
npm run lint:fix

# 格式化程式碼
npm run format

# 執行測試
npm run test

# 執行測試並監聽變化
npm run test:watch

# 執行測試並產生覆蓋率報告
npm run test:coverage
```

### Git 命令速查
```bash
# 檢查狀態
git status

# 暫存檔案
git add .

# 提交變更
git commit -m "feat: add new feature"

# 推送到遠端
git push origin feature-branch

# 拉取最新代碼
git pull origin develop

# 檢視分支
git branch -a

# 切換分支
git checkout branch-name

# 創建並切換分支
git checkout -b new-feature

# 合併分支
git merge source-branch

# 查看提交歷史
git log --oneline

# 重置變更
git reset --hard HEAD

# 暫存工作區
git stash

# 恢復暫存
git stash pop
```

### 依賴管理
```bash
# 安裝新依賴
npm install package-name

# 安裝開發依賴
npm install -D package-name

# 移除依賴
npm uninstall package-name

# 更新依賴
npm update

# 檢查過期依賴
npm outdated

# 審計安全漏洞
npm audit

# 修復安全漏洞
npm audit fix

# 清理快取
npm cache clean --force

# 重新安裝所有依賴
rm -rf node_modules package-lock.json
npm install
```

## 開發最佳實踐

### 1. 組件設計原則

#### 單一職責原則
```typescript
// ✅ 好的設計 - 每個組件只負責一個功能
const SearchInput = ({ value, onChange, onSubmit }) => {
  // 只處理搜尋輸入邏輯
};

const SearchFilters = ({ filters, onChange }) => {
  // 只處理篩選器邏輯
};

const SearchResults = ({ results, loading }) => {
  // 只處理結果顯示邏輯
};
```

#### 組件組合
```typescript
// ✅ 通過組合建立複雜功能
const SearchPage = () => {
  return (
    <div>
      <SearchInput />
      <SearchFilters />
      <SearchResults />
    </div>
  );
};
```

### 2. 狀態管理最佳實踐

#### 本地 vs 全域狀態
```typescript
// ✅ 本地狀態 - 組件內部使用
const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);
  // ...
};

// ✅ 全域狀態 - 跨組件共享
const searchResults = useSelector(state => state.search.results);
```

#### 自定義 Hook 封裝邏輯
```typescript
// ✅ 封裝複雜邏輯到自定義 Hook
const useSearch = () => {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (query) => {
    setLoading(true);
    try {
      const data = await searchAPI(query);
      setResults(data.items);
    } finally {
      setLoading(false);
    }
  }, []);

  return { keyword, results, loading, search, setKeyword };
};
```

### 3. 效能優化技巧

#### 避免不必要的重渲染
```typescript
// ✅ 使用 React.memo 包裝純組件
const APICard = React.memo(({ api, onView }) => {
  return <div onClick={() => onView(api.id)}>{api.name}</div>;
});

// ✅ 使用 useCallback 穩定函數引用
const SearchPage = () => {
  const [keyword, setKeyword] = useState('');
  
  const handleSearch = useCallback((value) => {
    setKeyword(value);
  }, []);
  
  return <SearchInput onSearch={handleSearch} />;
};

// ✅ 使用 useMemo 快取計算結果
const SearchResults = ({ apis, filters }) => {
  const filteredAPIs = useMemo(() => {
    return apis.filter(api => 
      filters.category ? api.category === filters.category : true
    );
  }, [apis, filters.category]);
  
  return <div>{/* 渲染結果 */}</div>;
};
```

#### 程式碼分割
```typescript
// ✅ 頁面層級的程式碼分割
const SearchPage = lazy(() => import('./pages/SearchPage'));
const DetailPage = lazy(() => import('./pages/DetailPage'));

// ✅ 組件層級的程式碼分割
const HeavyComponent = lazy(() => import('./components/HeavyComponent'));
```

### 4. 錯誤處理

#### 錯誤邊界
```typescript
// 錯誤邊界組件
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }

    return this.props.children;
  }
}
```

#### API 錯誤處理
```typescript
// RTK Query 錯誤處理
const apiSlice = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  endpoints: (builder) => ({
    searchAPIs: builder.query({
      query: (params) => ({ url: 'search', params }),
      transformErrorResponse: (response) => {
        // 統一錯誤格式
        return {
          status: response.status,
          message: response.data?.message || '搜尋失敗',
        };
      },
    }),
  }),
});
```

### 5. 可訪問性 (Accessibility)

```typescript
// ✅ 正確的 ARIA 標籤
const SearchInput = ({ value, onChange, onSubmit }) => {
  return (
    <div role="search">
      <label htmlFor="search-input" className="sr-only">
        搜尋 API
      </label>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={onChange}
        aria-label="搜尋 API"
        aria-describedby="search-help"
      />
      <div id="search-help" className="sr-only">
        輸入關鍵字搜尋 API
      </div>
    </div>
  );
};

// ✅ 鍵盤導航支援
const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {children}
    </div>
  );
};
```

---

這份開發指南涵蓋了專案開發的各個面向，從環境設置到最佳實踐，幫助開發者快速上手並保持代碼品質。請根據專案需求調整和擴展這些指導原則。