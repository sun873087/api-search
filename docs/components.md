# 🧩 組件文檔

## 目錄
- [組件體系概述](#組件體系概述)
- [佈局組件](#佈局組件)
- [搜尋組件](#搜尋組件)
- [API 組件](#api-組件)
- [通用組件](#通用組件)
- [使用指南](#使用指南)
- [組件開發規範](#組件開發規範)

## 組件體系概述

API 搜尋平台採用組件化架構，將 UI 拆分為可復用的組件單元。每個組件都遵循單一職責原則，具有清晰的 API 介面和完整的類型定義。

### 組件分類

```
組件體系
├── 🏗️ 佈局組件        # Layout Components
│   ├── Layout          # 主佈局容器
│   ├── Header          # 頂部導航
│   ├── Footer          # 底部資訊
│   └── Container       # 內容容器
├── 🔍 搜尋組件        # Search Components  
│   ├── SearchBar       # 搜尋列
│   ├── SearchFilters   # 篩選器
│   ├── SearchResults   # 搜尋結果
│   └── SearchSuggestions # 搜尋建議
├── 📊 API 組件        # API Components
│   ├── APICard         # API 卡片
│   ├── APIDetails      # API 詳情
│   ├── APITester       # API 測試器
│   └── APIStats        # API 統計
└── 🔧 通用組件        # Common Components
    ├── Button          # 按鈕
    ├── Loading         # 載入指示器
    ├── ErrorBoundary   # 錯誤邊界
    └── Modal           # 模態視窗
```

### 設計原則

- **組件化思維**: 將 UI 拆分為獨立、可復用的組件
- **單一職責**: 每個組件只負責一個特定功能
- **Props 驅動**: 通過 Props 控制組件行為和外觀
- **類型安全**: 完整的 TypeScript 類型定義
- **響應式設計**: 適配不同螢幕尺寸

## 佈局組件

### Layout

主要的應用程式佈局容器，提供整體頁面結構。

#### Props 介面

```typescript
interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
```

#### 使用範例

```tsx
import { Layout } from '@/components/layout';

function App() {
  return (
    <Layout showHeader={true} showFooter={true}>
      <main>
        {/* 頁面內容 */}
      </main>
    </Layout>
  );
}
```

#### 特色功能

- **響應式佈局**: 自動適配桌面和手機端
- **可配置性**: 可選擇性顯示 Header 和 Footer
- **主題支援**: 支援淺色/深色主題切換

### Header

應用程式頂部導航組件。

#### Props 介面

```typescript
interface HeaderProps {
  showSearch?: boolean;
  showUserMenu?: boolean;
  className?: string;
  onLanguageChange?: (language: string) => void;
  onThemeChange?: (theme: string) => void;
}
```

#### 使用範例

```tsx
import { Header } from '@/components/layout';

function HomePage() {
  return (
    <Header 
      showSearch={true}
      showUserMenu={true}
      onLanguageChange={(lang) => console.log(lang)}
    />
  );
}
```

#### 功能特色

- **響應式導航**: 手機端自動收縮為漢堡選單
- **語言切換**: 支援多語言切換
- **使用者選單**: 包含個人設定、登出等功能
- **搜尋整合**: 可選擇性顯示搜尋列

### Footer

應用程式底部資訊組件。

#### Props 介面

```typescript
interface FooterProps {
  showLinks?: boolean;
  showSocial?: boolean;
  className?: string;
}
```

#### 使用範例

```tsx
import { Footer } from '@/components/layout';

function App() {
  return (
    <Footer showLinks={true} showSocial={true} />
  );
}
```

### Container

內容容器組件，提供一致的內邊距和最大寬度。

#### Props 介面

```typescript
interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  fluid?: boolean;
  className?: string;
}
```

#### 使用範例

```tsx
import { Container } from '@/components/layout';

function ContentPage() {
  return (
    <Container maxWidth="lg" padding="md">
      <h1>頁面標題</h1>
      <p>頁面內容</p>
    </Container>
  );
}
```

## 搜尋組件

### SearchBar

高級搜尋列組件，提供類似 Google 的搜尋體驗。

#### Props 介面

```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  size?: 'small' | 'middle' | 'large';
  loading?: boolean;
  showSuggestions?: boolean;
  showHistory?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
```

#### 使用範例

```tsx
import { SearchBar } from '@/components/search';

function SearchPage() {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value: string) => {
    setLoading(true);
    try {
      // 執行搜尋邏輯
      await searchAPIs(value);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SearchBar
      value={keyword}
      onChange={setKeyword}
      onSearch={handleSearch}
      placeholder="搜尋 API..."
      size="large"
      loading={loading}
      showSuggestions={true}
      showHistory={true}
    />
  );
}
```

#### 功能特色

- **自動完成**: 即時搜尋建議
- **搜尋歷史**: 記住使用者搜尋歷史
- **防抖處理**: 避免過度請求
- **鍵盤導航**: 支援上下箭頭選擇建議

### SearchFilters

搜尋篩選器組件，提供多維度篩選功能。

#### Props 介面

```typescript
interface SearchFiltersProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onReset: () => void;
  loading?: boolean;
  collapsible?: boolean;
  className?: string;
}

interface SearchFilters {
  category?: string;
  protocol?: string;
  auth?: string;
  pricing?: string;
  rating?: number;
  tags?: string[];
}
```

#### 使用範例

```tsx
import { SearchFilters } from '@/components/search';

function SearchPage() {
  const [filters, setFilters] = useState<SearchFilters>({});

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    // 觸發搜尋
  };

  const handleReset = () => {
    setFilters({});
  };

  return (
    <SearchFilters
      filters={filters}
      onFiltersChange={handleFiltersChange}
      onReset={handleReset}
      collapsible={true}
    />
  );
}
```

#### 功能特色

- **多維度篩選**: 支援分類、協議、認證等多個維度
- **即時篩選**: 篩選條件變更時即時更新結果
- **摺疊展開**: 手機端支援摺疊展開
- **篩選統計**: 顯示各篩選條件的 API 數量

### SearchResults

搜尋結果展示組件。

#### Props 介面

```typescript
interface SearchResultsProps {
  results: API[];
  loading?: boolean;
  error?: string | null;
  keyword?: string;
  totalResults?: number;
  searchTime?: number;
  onViewAPI: (id: string) => void;
  onFavoriteAPI: (id: string) => void;
  className?: string;
}
```

#### 使用範例

```tsx
import { SearchResults } from '@/components/search';

function SearchPage() {
  const { data, loading, error } = useSearch();

  const handleViewAPI = (id: string) => {
    navigate(`/api/${id}`);
  };

  const handleFavoriteAPI = (id: string) => {
    // 收藏 API 邏輯
  };

  return (
    <SearchResults
      results={data?.items || []}
      loading={loading}
      error={error}
      keyword="payment"
      totalResults={data?.total}
      searchTime={data?.searchTime}
      onViewAPI={handleViewAPI}
      onFavoriteAPI={handleFavoriteAPI}
    />
  );
}
```

### SearchSuggestions

搜尋建議組件。

#### Props 介面

```typescript
interface SearchSuggestionsProps {
  suggestions: Suggestion[];
  onSelect: (suggestion: Suggestion) => void;
  loading?: boolean;
  visible?: boolean;
  className?: string;
}

interface Suggestion {
  text: string;
  type: 'keyword' | 'api' | 'category';
  count?: number;
  icon?: string;
}
```

#### 使用範例

```tsx
import { SearchSuggestions } from '@/components/search';

function SearchComponent() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [suggestionsVisible, setSuggestionsVisible] = useState(false);

  const handleSuggestionSelect = (suggestion: Suggestion) => {
    // 處理建議選擇
    setSuggestionsVisible(false);
  };

  return (
    <SearchSuggestions
      suggestions={suggestions}
      onSelect={handleSuggestionSelect}
      visible={suggestionsVisible}
    />
  );
}
```

## API 組件

### APICard

API 卡片組件，提供三種展示模式。

#### Props 介面

```typescript
interface APICardProps {
  api: API;
  mode?: 'default' | 'compact' | 'detailed';
  onView: (id: string) => void;
  onFavorite?: (id: string) => void;
  onTest?: (id: string) => void;
  showActions?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface API {
  id: string;
  name: string;
  shortDescription: string;
  category: string;
  protocol: string;
  auth: string[];
  rating: number;
  downloads: number;
  favorites: number;
  tags: string[];
  provider: Provider;
  pricing: PricingModel;
}
```

#### 使用範例

```tsx
import { APICard } from '@/components/api';

function APIList() {
  const apis = useSelector(selectAPIs);

  return (
    <div className="api-grid">
      {apis.map(api => (
        <APICard
          key={api.id}
          api={api}
          mode="default"
          onView={(id) => navigate(`/api/${id}`)}
          onFavorite={(id) => dispatch(favoriteAPI(id))}
          onTest={(id) => navigate(`/api/${id}/test`)}
          showActions={true}
        />
      ))}
    </div>
  );
}
```

#### 展示模式

##### Default 模式
標準卡片模式，顯示完整資訊。

```tsx
<APICard api={api} mode="default" />
```

##### Compact 模式
精簡列表模式，適合大量 API 展示。

```tsx
<APICard api={api} mode="compact" />
```

##### Detailed 模式
詳細資訊模式，顯示更多統計和描述。

```tsx
<APICard api={api} mode="detailed" />
```

### APIDetails

API 詳情展示組件。

#### Props 介面

```typescript
interface APIDetailsProps {
  api: APIDetail;
  loading?: boolean;
  onFavorite?: (id: string) => void;
  onTest?: (id: string) => void;
  onViewDocs?: (url: string) => void;
  className?: string;
}

interface APIDetail extends API {
  longDescription: string;
  documentation: Documentation;
  endpoints: Endpoint[];
  statistics: Statistics;
  provider: ProviderDetail;
}
```

#### 使用範例

```tsx
import { APIDetails } from '@/components/api';

function APIDetailPage() {
  const { id } = useParams();
  const { data: api, loading } = useGetAPIQuery(id);

  if (loading) return <Loading />;
  if (!api) return <div>API 不存在</div>;

  return (
    <APIDetails
      api={api}
      onFavorite={(id) => dispatch(favoriteAPI(id))}
      onTest={(id) => navigate(`/api/${id}/test`)}
      onViewDocs={(url) => window.open(url, '_blank')}
    />
  );
}
```

### APITester

API 測試器組件，提供線上 API 測試功能。

#### Props 介面

```typescript
interface APITesterProps {
  api: API;
  endpoint?: Endpoint;
  onTest: (request: APIRequest) => Promise<APIResponse>;
  onSaveTest?: (test: SavedTest) => void;
  className?: string;
}

interface APIRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: string;
  params?: Record<string, string>;
}

interface APIResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  duration: number;
}
```

#### 使用範例

```tsx
import { APITester } from '@/components/api';

function APITestPage() {
  const { id } = useParams();
  const { data: api } = useGetAPIQuery(id);

  const handleTest = async (request: APIRequest): Promise<APIResponse> => {
    // 執行 API 測試
    const response = await testAPI(request);
    return response;
  };

  const handleSaveTest = (test: SavedTest) => {
    // 儲存測試配置
    dispatch(saveAPITest(test));
  };

  return (
    <APITester
      api={api}
      onTest={handleTest}
      onSaveTest={handleSaveTest}
    />
  );
}
```

#### 功能特色

- **多種認證**: 支援 API Key、OAuth、Basic Auth 等
- **請求構建**: 視覺化請求參數設定
- **回應展示**: 格式化顯示 API 回應
- **測試儲存**: 儲存常用測試配置

### APIStats

API 統計資訊組件。

#### Props 介面

```typescript
interface APIStatsProps {
  stats: APIStatistics;
  period?: '7d' | '30d' | '90d';
  onPeriodChange?: (period: string) => void;
  showChart?: boolean;
  className?: string;
}

interface APIStatistics {
  views: StatItem;
  downloads: StatItem;
  favorites: StatItem;
  rating: StatItem;
  uptime: number;
  avgResponseTime: number;
  errorRate: number;
}

interface StatItem {
  total: number;
  change: string;
  trend: 'up' | 'down' | 'stable';
}
```

#### 使用範例

```tsx
import { APIStats } from '@/components/api';

function APIAnalyticsPage() {
  const [period, setPeriod] = useState('30d');
  const { data: stats } = useGetAPIStatsQuery({ period });

  return (
    <APIStats
      stats={stats}
      period={period}
      onPeriodChange={setPeriod}
      showChart={true}
    />
  );
}
```

## 通用組件

### Button

通用按鈕組件。

#### Props 介面

```typescript
interface ButtonProps {
  children: React.ReactNode;
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  size?: 'small' | 'middle' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  htmlType?: 'button' | 'submit' | 'reset';
  className?: string;
  style?: React.CSSProperties;
}
```

#### 使用範例

```tsx
import { Button } from '@/components/common';

function ActionButtons() {
  return (
    <div>
      <Button type="primary" size="large" loading={false}>
        主要按鈕
      </Button>
      <Button type="default" icon={<SearchOutlined />}>
        搜尋
      </Button>
      <Button type="text" disabled>
        禁用按鈕
      </Button>
    </div>
  );
}
```

### Loading

載入指示器組件。

#### Props 介面

```typescript
interface LoadingProps {
  size?: 'small' | 'default' | 'large';
  spinning?: boolean;
  tip?: string;
  children?: React.ReactNode;
  className?: string;
}
```

#### 使用範例

```tsx
import { Loading } from '@/components/common';

function DataComponent() {
  const { data, loading } = useAPIData();

  return (
    <Loading spinning={loading} tip="載入中...">
      <div>
        {data ? <DataDisplay data={data} /> : null}
      </div>
    </Loading>
  );
}
```

### ErrorBoundary

錯誤邊界組件，捕獲並處理 React 錯誤。

#### Props 介面

```typescript
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<ErrorFallbackProps>;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorFallbackProps {
  error: Error;
  resetError: () => void;
}
```

#### 使用範例

```tsx
import { ErrorBoundary } from '@/components/common';

function App() {
  const handleError = (error: Error, errorInfo: ErrorInfo) => {
    // 記錄錯誤到監控系統
    console.error('Application Error:', error, errorInfo);
  };

  return (
    <ErrorBoundary onError={handleError}>
      <Router>
        <Routes>
          {/* 應用路由 */}
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}
```

### Modal

模態視窗組件。

#### Props 介面

```typescript
interface ModalProps {
  open: boolean;
  title?: string;
  children: React.ReactNode;
  onOk?: () => void;
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
  width?: number | string;
  centered?: boolean;
  maskClosable?: boolean;
  className?: string;
}
```

#### 使用範例

```tsx
import { Modal } from '@/components/common';

function UserProfile() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOk = () => {
    // 處理確認邏輯
    setModalOpen(false);
  };

  const handleCancel = () => {
    setModalOpen(false);
  };

  return (
    <>
      <Button onClick={() => setModalOpen(true)}>
        編輯個人資料
      </Button>
      
      <Modal
        open={modalOpen}
        title="編輯個人資料"
        onOk={handleOk}
        onCancel={handleCancel}
        okText="儲存"
        cancelText="取消"
        width={600}
        centered
      >
        <UserProfileForm />
      </Modal>
    </>
  );
}
```

## 使用指南

### 組件導入

```typescript
// 完整路徑導入
import { SearchBar } from '@/components/search/SearchBar';
import { APICard } from '@/components/api/APICard';

// 分類導入
import { SearchBar, SearchFilters } from '@/components/search';
import { APICard, APIDetails } from '@/components/api';

// 根目錄統一導入
import { 
  SearchBar, 
  APICard, 
  Button, 
  Loading 
} from '@/components';
```

### 主題客製化

```typescript
// 使用 CSS 變數客製化主題
:root {
  --primary-color: #1890ff;
  --success-color: #52c41a;
  --warning-color: #faad14;
  --error-color: #ff4d4f;
  --text-color: #000000d9;
  --border-radius: 6px;
  --box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

// 使用 Ant Design 主題配置
const theme = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
    fontFamily: 'Inter, -apple-system, sans-serif',
  },
  components: {
    Button: {
      borderRadius: 8,
    },
    Card: {
      borderRadius: 12,
    },
  },
};
```

### 響應式使用

```typescript
// 使用 Ant Design 的響應式斷點
const breakpoints = {
  xs: '480px',
  sm: '576px', 
  md: '768px',
  lg: '992px',
  xl: '1200px',
  xxl: '1600px',
};

// 在組件中使用
<Row gutter={[16, 16]}>
  <Col xs={24} sm={12} lg={8} xl={6}>
    <APICard api={api} />
  </Col>
</Row>
```

### 事件處理模式

```typescript
// 使用 useCallback 優化事件處理
const SearchPage = () => {
  const [keyword, setKeyword] = useState('');

  // 緩存事件處理函數
  const handleSearch = useCallback((value: string) => {
    setKeyword(value);
    // 執行搜尋
  }, []);

  const handleFilterChange = useCallback((filters: SearchFilters) => {
    // 處理篩選變更
  }, []);

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <SearchFilters onFiltersChange={handleFilterChange} />
    </div>
  );
};
```

## 組件開發規範

### 檔案結構

```
components/ComponentName/
├── 📄 ComponentName.tsx      # 主組件
├── 📄 ComponentName.types.ts # 類型定義
├── 📄 ComponentName.styles.ts # 樣式定義
├── 📄 ComponentName.test.tsx  # 單元測試
├── 📄 ComponentName.stories.tsx # Storybook 故事
└── 📄 index.ts               # 匯出文件
```

### 組件範本

```typescript
// ComponentName.types.ts
export interface ComponentNameProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  // 其他 props...
}

// ComponentName.tsx
import React from 'react';
import { ComponentNameProps } from './ComponentName.types';

export const ComponentName: React.FC<ComponentNameProps> = ({
  children,
  className,
  style,
  ...props
}) => {
  return (
    <div className={className} style={style} {...props}>
      {children}
    </div>
  );
};

ComponentName.displayName = 'ComponentName';

// index.ts
export { ComponentName } from './ComponentName';
export type { ComponentNameProps } from './ComponentName.types';
```

### 測試範本

```typescript
// ComponentName.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName>Test Content</ComponentName>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('handles props correctly', () => {
    const mockCallback = jest.fn();
    render(
      <ComponentName onClick={mockCallback}>
        Clickable
      </ComponentName>
    );
    
    fireEvent.click(screen.getByText('Clickable'));
    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
```

### 設計原則

1. **單一職責**: 每個組件只負責一個功能
2. **Props 驅動**: 通過 Props 控制組件行為
3. **類型安全**: 完整的 TypeScript 類型定義
4. **可測試性**: 易於單元測試
5. **可復用性**: 可在不同場景中復用
6. **效能優化**: 使用 memo、callback 等優化手段
7. **無障礙性**: 遵循 WCAG 可訪問性標準

---

這份組件文檔提供了完整的組件 API 和使用指南，幫助開發者快速理解和使用平台的組件系統。每個組件都經過精心設計，確保一致性、可復用性和可維護性。