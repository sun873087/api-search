# 🏗️ 技術架構文檔

## 目錄
- [系統概述](#系統概述)
- [技術棧選型](#技術棧選型)
- [架構設計](#架構設計)
- [資料流與狀態管理](#資料流與狀態管理)
- [組件架構](#組件架構)
- [服務層設計](#服務層設計)
- [類型系統](#類型系統)
- [國際化架構](#國際化架構)
- [效能優化](#效能優化)
- [安全考量](#安全考量)

## 系統概述

API 搜尋平台是一個基於 React 18 和 TypeScript 的現代化單頁應用程式，採用微前端架構設計，提供類似 Google Search 的 API 搜尋和測試體驗。

### 核心設計理念

- **使用者中心**: 以使用者體驗為核心，提供直觀、流暢的操作介面
- **模組化設計**: 採用組件化和模組化架構，確保代碼可維護性和可擴展性
- **類型安全**: 全面採用 TypeScript，確保編譯時類型安全
- **響應式設計**: 支援多種裝置，提供一致的使用體驗
- **國際化支援**: 內建多語言支援，面向全球使用者

## 技術棧選型

### 前端框架層
```typescript
React 18.2.0          // 前端框架 - 最新穩定版，支援 Concurrent Features
TypeScript 5.2.2      // 類型系統 - 嚴格類型檢查，提升代碼品質
Vite 5.0.8            // 建置工具 - 快速開發體驗，模組熱替換
```

### UI 與樣式層
```typescript
Ant Design 5.12.8     // UI 組件庫 - 企業級設計語言
@ant-design/icons     // 圖標庫 - 一致的視覺語言
CSS-in-JS             // 樣式方案 - 組件級樣式隔離
```

### 狀態管理層
```typescript
Redux Toolkit 2.0.1   // 狀態管理 - 標準化的 Redux 使用方式
RTK Query             // 資料獲取 - 聲明式 API 調用與快取
React Query           // 伺服器狀態 - 補充 RTK Query 功能
```

### 路由與導航
```typescript
React Router v6       // 客戶端路由 - 宣告式路由設定
```

### 國際化
```typescript
i18next               // 國際化核心 - 功能完整的 i18n 解決方案
react-i18next         // React 整合 - React hooks 支援
```

### 開發工具鏈
```typescript
ESLint               // 代碼檢查 - Airbnb 規範 + TypeScript 規則
Prettier             // 代碼格式化 - 統一代碼風格
Husky               // Git Hooks - 自動化代碼品質檢查
lint-staged         // 預提交檢查 - 只檢查變更文件
```

### 技術選型理由

| 技術 | 選型理由 |
|------|----------|
| **React 18** | 成熟穩定、生態豐富、Concurrent Features 提升效能 |
| **TypeScript** | 類型安全、代碼提示、重構友好 |
| **Vite** | 開發體驗優秀、建置速度快、模組熱替換 |
| **Ant Design** | 企業級設計、組件豐富、文檔完善 |
| **Redux Toolkit** | 簡化 Redux 使用、內建最佳實踐 |
| **RTK Query** | 聲明式 API、自動快取、loading 狀態管理 |

## 架構設計

### 整體架構圖

```mermaid
graph TB
    A[使用者介面層] --> B[組件層]
    B --> C[業務邏輯層]
    C --> D[狀態管理層]
    D --> E[服務層]
    E --> F[API 層]
    
    subgraph "使用者介面層"
        A1[頁面組件]
        A2[佈局組件]
    end
    
    subgraph "組件層"
        B1[搜尋組件]
        B2[API 卡片]
        B3[篩選器]
        B4[通用組件]
    end
    
    subgraph "業務邏輯層"
        C1[自定義 Hooks]
        C2[工具函數]
        C3[業務規則]
    end
    
    subgraph "狀態管理層"
        D1[Redux Store]
        D2[RTK Query]
        D3[UI State]
    end
    
    subgraph "服務層"
        E1[API 服務]
        E2[快取策略]
        E3[錯誤處理]
    end
    
    subgraph "API 層"
        F1[搜尋 API]
        F2[API 詳情]
        F3[使用者 API]
    end
```

### 分層架構說明

#### 1. 使用者介面層 (Presentation Layer)
- **頁面組件**: 路由對應的頂層頁面
- **佈局組件**: 共享的佈局結構

#### 2. 組件層 (Component Layer)
- **功能組件**: 具備特定業務邏輯的組件
- **通用組件**: 可復用的基礎組件

#### 3. 業務邏輯層 (Business Logic Layer)
- **自定義 Hooks**: 封裝業務邏輯和狀態
- **工具函數**: 純函數工具庫
- **業務規則**: 領域特定的邏輯

#### 4. 狀態管理層 (State Management Layer)
- **全域狀態**: Redux store 管理
- **伺服器狀態**: RTK Query 管理
- **本地狀態**: React state 管理

#### 5. 服務層 (Service Layer)
- **API 調用**: 統一的 API 介面
- **資料轉換**: 前後端資料格式轉換
- **錯誤處理**: 統一的錯誤處理機制

#### 6. API 層 (API Layer)
- **RESTful API**: 後端服務介面
- **資料模型**: API 資料結構定義

## 資料流與狀態管理

### 狀態分類

```typescript
// 1. 伺服器狀態 (Server State) - RTK Query 管理
interface ServerState {
  apis: API[];
  searchResults: SearchResults;
  apiDetails: APIDetail;
  user: User;
}

// 2. 客戶端狀態 (Client State) - Redux Toolkit 管理
interface ClientState {
  ui: UiState;
  search: SearchState;
  user: UserState;
}

// 3. 本地狀態 (Local State) - React State 管理
interface LocalState {
  formData: any;
  tempValues: any;
  componentState: any;
}
```

### 資料流設計

```mermaid
sequenceDiagram
    participant U as 使用者
    participant C as 組件
    participant H as Hook
    participant S as Store
    participant A as API
    
    U->>C: 使用者操作
    C->>H: 呼叫 Hook
    H->>S: 派發 Action
    S->>A: API 請求
    A-->>S: 回傳資料
    S-->>H: 狀態更新
    H-->>C: 觸發重渲染
    C-->>U: 更新 UI
```

### Redux Toolkit 架構

```typescript
// Store 結構
interface RootState {
  // RTK Query API
  api: ApiState;
  
  // UI 狀態
  ui: UiState;
  
  // 使用者狀態
  user: UserState;
}

// RTK Query API 定義
const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers, { getState }) => {
      // 自動添加認證標頭
      const token = (getState() as RootState).user.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['API', 'Search', 'User'],
  endpoints: (builder) => ({
    // API 端點定義
  }),
});
```

## 組件架構

### 組件分類體系

```
components/
├── layout/              # 佈局組件
│   ├── Layout/         # 主佈局
│   ├── Header/         # 頂部導航
│   ├── Footer/         # 底部資訊
│   └── Container/      # 內容容器
├── common/             # 通用組件
│   ├── Button/         # 按鈕組件
│   ├── Input/          # 輸入組件
│   ├── Loading/        # 載入組件
│   └── ErrorBoundary/  # 錯誤邊界
├── search/             # 搜尋相關
│   ├── SearchBar/      # 搜尋列
│   ├── SearchFilters/  # 篩選器
│   ├── SearchResults/  # 搜尋結果
│   └── SearchSuggestions/ # 搜尋建議
└── api/                # API 相關
    ├── APICard/        # API 卡片
    ├── APIDetails/     # API 詳情
    └── APITester/      # API 測試器
```

### 組件設計原則

#### 1. 單一職責原則
每個組件只負責一個特定功能，保持組件的簡潔和可測試性。

```typescript
// ✅ 好的設計 - 單一職責
const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  // 只負責搜尋輸入邏輯
};

const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onChange }) => {
  // 只負責篩選器邏輯
};
```

#### 2. 容器/展示組件分離
分離業務邏輯和 UI 展示，提升組件的可復用性。

```typescript
// 容器組件 - 負責業務邏輯
const SearchPageContainer: React.FC = () => {
  const { data, loading, error } = useSearch();
  
  return (
    <SearchPageView 
      data={data} 
      loading={loading} 
      error={error} 
    />
  );
};

// 展示組件 - 負責 UI 渲染
const SearchPageView: React.FC<SearchPageViewProps> = ({ 
  data, 
  loading, 
  error 
}) => {
  return (
    <div>
      {/* UI 元素 */}
    </div>
  );
};
```

#### 3. Props 介面設計
使用 TypeScript 定義清晰的 Props 介面，確保組件使用的類型安全。

```typescript
interface APICardProps {
  api: API;
  mode: 'default' | 'compact' | 'detailed';
  onView: (id: string) => void;
  onFavorite: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

const APICard: React.FC<APICardProps> = ({ 
  api, 
  mode = 'default',
  onView,
  onFavorite,
  className,
  style 
}) => {
  // 組件實現
};
```

### 組件狀態管理策略

```typescript
// 1. 本地狀態 - useState
const [isVisible, setIsVisible] = useState(false);

// 2. 表單狀態 - useForm (自定義 Hook)
const { values, errors, handleChange, handleSubmit } = useForm(initialValues);

// 3. 全域狀態 - useSelector
const searchResults = useSelector((state: RootState) => state.search.results);

// 4. 伺服器狀態 - RTK Query
const { data, loading, error } = useGetAPIsQuery(params);
```

## 服務層設計

### API 服務架構

```typescript
// API 基礎配置
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.REACT_APP_API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.user.token;
    
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    
    headers.set('content-type', 'application/json');
    return headers;
  },
});

// 錯誤處理增強
const baseQueryWithReauth = retry(
  async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);
    
    if (result.error?.status === 401) {
      // 處理認證失敗
      api.dispatch(logout());
    }
    
    return result;
  },
  { maxRetries: 3 }
);
```

### API 端點定義

```typescript
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['API', 'Search', 'User', 'Favorites'],
  endpoints: (builder) => ({
    // 搜尋 API
    searchAPIs: builder.query<SearchResponse, SearchParams>({
      query: (params) => ({
        url: 'search',
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'API' as const, id })),
              { type: 'Search', id: 'LIST' },
            ]
          : [{ type: 'Search', id: 'LIST' }],
    }),
    
    // 獲取 API 詳情
    getAPIDetail: builder.query<APIDetail, string>({
      query: (id) => `apis/${id}`,
      providesTags: (result, error, id) => [{ type: 'API', id }],
    }),
    
    // 收藏 API
    favoriteAPI: builder.mutation<void, string>({
      query: (id) => ({
        url: `apis/${id}/favorite`,
        method: 'POST',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'API', id },
        { type: 'Favorites', id: 'LIST' },
      ],
    }),
  }),
});
```

### 快取策略

```typescript
// 快取配置
const cacheConfig = {
  // 搜尋結果快取 5 分鐘
  search: {
    keepUnusedDataFor: 300, // 5 minutes
  },
  
  // API 詳情快取 30 分鐘
  apiDetail: {
    keepUnusedDataFor: 1800, // 30 minutes
  },
  
  // 使用者資料快取 1 小時
  user: {
    keepUnusedDataFor: 3600, // 1 hour
  },
};
```

## 類型系統

### 核心類型定義

```typescript
// API 相關類型
export interface API {
  id: string;
  name: string;
  shortDescription: string;
  longDescription?: string;
  category: APICategory;
  protocol: APIProtocol;
  auth: AuthMethod[];
  rating: number;
  downloads: number;
  favorites: number;
  tags: string[];
  provider: Provider;
  pricing: PricingModel;
  documentation?: Documentation;
  endpoints?: Endpoint[];
  createdAt: string;
  updatedAt: string;
}

// 搜尋相關類型
export interface SearchParams {
  keyword?: string;
  category?: string;
  protocol?: APIProtocol;
  auth?: AuthMethod;
  pricing?: PricingType;
  rating?: number;
  sortBy?: SortField;
  sortOrder?: SortOrder;
  page?: number;
  pageSize?: number;
}

export interface SearchResponse {
  items: API[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  searchTime: number;
}

// 使用者相關類型
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  preferences: UserPreferences;
  favorites: string[];
  createdAt: string;
}

export interface UserPreferences {
  language: Language;
  theme: Theme;
  notifications: NotificationSettings;
}
```

### 聯合類型與枚舉

```typescript
// 枚舉類型
export enum APICategory {
  AI_ML = 'ai-ml',
  PAYMENT = 'payment',
  SOCIAL = 'social',
  DATABASE = 'database',
  AUTHENTICATION = 'authentication',
  EMAIL = 'email',
  SMS = 'sms',
  MAPS = 'maps',
  WEATHER = 'weather',
  NEWS = 'news',
}

export enum APIProtocol {
  REST = 'REST',
  GRAPHQL = 'GraphQL',
  SOAP = 'SOAP',
  WEBSOCKET = 'WebSocket',
  GRPC = 'gRPC',
}

export enum AuthMethod {
  API_KEY = 'api-key',
  OAUTH2 = 'oauth2',
  BASIC_AUTH = 'basic-auth',
  BEARER_TOKEN = 'bearer-token',
  NO_AUTH = 'no-auth',
}

// 聯合類型
export type Language = 'zh-TW' | 'zh-CN' | 'en' | 'ja';
export type Theme = 'light' | 'dark' | 'auto';
export type SortField = 'relevance' | 'rating' | 'downloads' | 'favorites' | 'name';
export type SortOrder = 'asc' | 'desc';
```

### 泛型與工具類型

```typescript
// API 回應包裝器
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  timestamp: string;
}

// 分頁回應
export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// 表單狀態
export interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
}

// 載入狀態
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// 工具類型
export type Partial<T> = {
  [P in keyof T]?: T[P];
};

export type Required<T> = {
  [P in keyof T]-?: T[P];
};

export type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
```

## 國際化架構

### i18n 配置結構

```typescript
// i18n 初始化
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 語言資源
import zhTW from './locales/zh-TW.json';
import zhCN from './locales/zh-CN.json';
import en from './locales/en.json';
import ja from './locales/ja.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'zh-TW': { translation: zhTW },
      'zh-CN': { translation: zhCN },
      'en': { translation: en },
      'ja': { translation: ja },
    },
    lng: 'zh-TW', // 預設語言
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });
```

### 翻譯檔案結構

```json
// zh-TW.json
{
  "common": {
    "search": "搜尋",
    "filter": "篩選",
    "sort": "排序",
    "loading": "載入中...",
    "error": "發生錯誤",
    "retry": "重試"
  },
  "search": {
    "placeholder": "搜尋 API...",
    "no_results": "找不到相關結果",
    "results_count": "找到 {{count}} 個結果"
  },
  "api": {
    "details": "API 詳情",
    "documentation": "文檔",
    "test": "測試",
    "favorite": "收藏",
    "rating": "評分"
  }
}
```

### 使用範例

```typescript
// 在組件中使用 i18n
import { useTranslation } from 'react-i18next';

const SearchComponent: React.FC = () => {
  const { t, i18n } = useTranslation();
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  
  return (
    <div>
      <input placeholder={t('search.placeholder')} />
      <button onClick={() => changeLanguage('en')}>
        English
      </button>
    </div>
  );
};
```

## 效能優化

### 程式碼分割策略

```typescript
// 路由層級的程式碼分割
import { lazy, Suspense } from 'react';

const HomePage = lazy(() => import('../pages/HomePage/HomePage'));
const SearchPage = lazy(() => import('../pages/SearchPage/SearchPage'));
const DetailPage = lazy(() => import('../pages/DetailPage/DetailPage'));

// 路由配置
const AppRoutes: React.FC = () => (
  <Suspense fallback={<Loading />}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/api/:id" element={<DetailPage />} />
    </Routes>
  </Suspense>
);
```

### 組件優化

```typescript
// 1. React.memo 避免不必要的重渲染
const APICard = React.memo<APICardProps>(({ api, onView, onFavorite }) => {
  return (
    <Card onClick={() => onView(api.id)}>
      {/* 組件內容 */}
    </Card>
  );
});

// 2. useMemo 緩存計算結果
const SearchResults: React.FC<SearchResultsProps> = ({ apis, filters }) => {
  const filteredAPIs = useMemo(() => {
    return apis.filter(api => 
      filters.category ? api.category === filters.category : true
    );
  }, [apis, filters.category]);
  
  return (
    <div>
      {filteredAPIs.map(api => (
        <APICard key={api.id} api={api} />
      ))}
    </div>
  );
};

// 3. useCallback 緩存函數
const SearchPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  
  const handleSearch = useCallback((value: string) => {
    setKeyword(value);
    // 執行搜尋邏輯
  }, []);
  
  return (
    <SearchBar onSearch={handleSearch} />
  );
};
```

### Vite 建置優化

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // 手動分包
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'antd-vendor': ['antd', '@ant-design/icons'],
          'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
        },
      },
    },
    // 設定檔案大小警告限制
    chunkSizeWarningLimit: 500,
  },
  // 開發時快取
  server: {
    hmr: {
      overlay: false,
    },
  },
});
```

## 安全考量

### API 安全

```typescript
// 1. 請求攔截器 - 自動添加認證
const authInterceptor = (headers: Headers, { getState }: any) => {
  const token = getState().user.token;
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return headers;
};

// 2. 回應攔截器 - 處理認證失敗
const responseInterceptor = async (result: any, api: any) => {
  if (result.error?.status === 401) {
    // 清除本地認證資訊
    api.dispatch(logout());
    // 重定向到登入頁面
    window.location.href = '/login';
  }
  return result;
};
```

### XSS 防護

```typescript
// 1. 輸入驗證和清理
import DOMPurify from 'dompurify';

const sanitizeHTML = (html: string): string => {
  return DOMPurify.sanitize(html);
};

// 2. 安全的 dangerouslySetInnerHTML 使用
const SafeHTMLRenderer: React.FC<{ html: string }> = ({ html }) => {
  const cleanHTML = useMemo(() => sanitizeHTML(html), [html]);
  
  return (
    <div dangerouslySetInnerHTML={{ __html: cleanHTML }} />
  );
};
```

### 環境變數管理

```typescript
// 環境變數類型定義
interface ProcessEnv {
  NODE_ENV: 'development' | 'production' | 'test';
  REACT_APP_API_BASE_URL: string;
  REACT_APP_APP_VERSION: string;
  REACT_APP_SENTRY_DSN?: string;
}

// 環境變數驗證
const validateEnv = (): ProcessEnv => {
  const requiredVars = [
    'REACT_APP_API_BASE_URL',
    'REACT_APP_APP_VERSION',
  ];
  
  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      throw new Error(`Missing required environment variable: ${varName}`);
    }
  }
  
  return process.env as ProcessEnv;
};
```

### 資料驗證

```typescript
// 使用 Zod 進行執行時類型驗證
import { z } from 'zod';

const APISchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  shortDescription: z.string().max(200),
  category: z.nativeEnum(APICategory),
  rating: z.number().min(0).max(5),
  downloads: z.number().min(0),
});

// API 回應驗證
const validateAPIResponse = (data: unknown): API => {
  return APISchema.parse(data);
};
```

---

這份技術架構文檔提供了系統的完整技術視圖，包括架構設計、技術選型、實作細節等。開發團隊可以根據這份文檔進行開發、維護和擴展工作。