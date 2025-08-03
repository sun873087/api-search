# 🔧 故障排除指南

## 目錄
- [常見問題](#常見問題)
- [安裝問題](#安裝問題)
- [開發環境問題](#開發環境問題)
- [建置問題](#建置問題)
- [運行時問題](#運行時問題)
- [部署問題](#部署問題)
- [效能問題](#效能問題)
- [除錯工具](#除錯工具)
- [獲得幫助](#獲得幫助)

## 常見問題

### Q: 專案無法啟動，顯示 "Module not found" 錯誤

**問題描述**: 執行 `npm run dev` 時出現模組找不到的錯誤。

**可能原因**:
- 依賴包未正確安裝
- Node.js 版本不相容
- 快取問題

**解決方案**:
```bash
# 1. 清理快取和重新安裝
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# 2. 檢查 Node.js 版本
node --version  # 需要 >= 18.0.0

# 3. 使用正確的 Node.js 版本
nvm use 18  # 如果使用 nvm
```

### Q: TypeScript 編譯錯誤

**問題描述**: 出現類型錯誤或編譯失敗。

**常見錯誤**:
```typescript
// 錯誤: Property 'xxx' does not exist on type 'yyy'
// 錯誤: Type 'xxx' is not assignable to type 'yyy'
```

**解決方案**:
```bash
# 1. 檢查 TypeScript 版本
npx tsc --version

# 2. 重新生成類型定義
npm run type-check

# 3. 重啟 TypeScript 服務 (VS Code)
Ctrl+Shift+P → "TypeScript: Restart TS Server"

# 4. 檢查 tsconfig.json 配置
```

### Q: 熱重載不工作

**問題描述**: 修改代碼後頁面不會自動重新載入。

**解決方案**:
```bash
# 1. 檢查端口是否被佔用
lsof -i :5173
kill -9 <PID>  # 如果有進程佔用

# 2. 清理 Vite 快取
rm -rf node_modules/.vite

# 3. 重啟開發伺服器
npm run dev

# 4. 檢查防火牆設定
# 確保 5173 端口沒有被阻擋
```

## 安裝問題

### Node.js 版本相容性

**錯誤訊息**:
```
error: The engine "node" is incompatible with this module
```

**解決方案**:
```bash
# 檢查當前版本
node --version
npm --version

# 升級到支援的版本
# 使用 nvm (推薦)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20

# 或直接從官網下載
# https://nodejs.org/
```

### 依賴安裝失敗

**錯誤類型**:
- 網路連線問題
- 權限問題  
- 依賴版本衝突

**解決方案**:
```bash
# 1. 使用淘寶鏡像 (中國大陸)
npm config set registry https://registry.npmmirror.com/

# 2. 清理快取
npm cache clean --force

# 3. 刪除 lock 檔案重新安裝
rm package-lock.json
npm install

# 4. 使用 yarn 替代 npm
npm install -g yarn
yarn install

# 5. 權限問題 (Linux/macOS)
sudo chown -R $(whoami) ~/.npm
```

### 特定依賴問題

#### Sharp 依賴問題
```bash
# 錯誤: sharp ENOENT
npm rebuild sharp

# 或手動重新安裝
npm uninstall sharp
npm install sharp
```

#### 原生依賴問題
```bash
# macOS 需要 Xcode Command Line Tools
xcode-select --install

# Linux 需要 build 工具
sudo apt-get install build-essential  # Ubuntu/Debian
sudo yum groupinstall "Development Tools"  # CentOS/RHEL
```

## 開發環境問題

### ESLint 配置問題

**錯誤訊息**:
```
Error: Failed to load config "@typescript-eslint/recommended"
```

**解決方案**:
```bash
# 1. 重新安裝 ESLint 相關依賴
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin

# 2. 檢查 ESLint 配置檔案
cat eslint.config.js

# 3. 手動修復 ESLint 問題
npm run lint:fix
```

### Prettier 格式化問題

**問題**: 代碼格式不一致或格式化失敗。

**解決方案**:
```bash
# 1. 檢查 Prettier 配置
cat .prettierrc

# 2. 手動格式化所有檔案
npm run format

# 3. VS Code 設定
# settings.json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

### 路徑別名問題

**錯誤訊息**:
```
Cannot resolve module '@/components/...'
```

**解決方案**:
```typescript
// 檢查 vite.config.ts
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});

// 檢查 tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## 建置問題

### 記憶體不足

**錯誤訊息**:
```
FATAL ERROR: Ineffective mark-compacts near heap limit
```

**解決方案**:
```bash
# 1. 增加 Node.js 記憶體限制
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build

# 2. 使用增量建置
npm run build -- --incremental

# 3. 清理暫存檔案
rm -rf dist node_modules/.vite
```

### 類型檢查失敗

**錯誤訊息**:
```
TypeScript error in src/...
```

**解決方案**:
```bash
# 1. 單獨執行類型檢查
npm run type-check

# 2. 跳過類型檢查建置 (臨時方案)
npm run build -- --skipTypeCheck

# 3. 修復具體的類型錯誤
# 檢查錯誤訊息中的檔案和行號
```

### 資源載入問題

**問題**: 建置後圖片或字體無法正確載入。

**解決方案**:
```typescript
// vite.config.ts
export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/your-app/' : '/',
  build: {
    assetsDir: 'static',
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `images/[name]-[hash][extname]`;
          }
          return `[name]-[hash][extname]`;
        },
      },
    },
  },
});
```

## 運行時問題

### API 請求失敗

**錯誤類型**:
- CORS 錯誤
- 網路逾時
- 認證失敗

**CORS 錯誤解決方案**:
```typescript
// vite.config.ts - 開發環境代理
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});

// 生產環境 - 檢查伺服器 CORS 設定
```

**網路逾時解決方案**:
```typescript
// 調整請求逾時設定
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  timeout: 30000, // 30 秒
});

// 實現重試機制
import axios from 'axios-retry';
axiosRetry(apiClient, { retries: 3 });
```

### 狀態管理問題

**Redux 狀態未更新**:
```typescript
// 檢查 reducer 是否返回新物件
const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setKeyword: (state, action) => {
      // ✅ 正確 - RTK 使用 Immer
      state.keyword = action.payload;
    },
    // ❌ 錯誤 - 直接修改原物件
    // setKeywordWrong: (state, action) => {
    //   return state.keyword = action.payload;
    // }
  },
});
```

**RTK Query 快取問題**:
```typescript
// 手動清理快取
dispatch(apiSlice.util.resetApiState());

// 或使用標籤失效
invalidatesTags: ['API', 'Search']
```

### 元件重新渲染問題

**過度重新渲染**:
```typescript
// 使用 React.memo 避免不必要的重新渲染
const APICard = React.memo(({ api, onView }) => {
  return <div onClick={() => onView(api.id)}>{api.name}</div>;
});

// 使用 useCallback 穩定函數引用
const SearchPage = () => {
  const handleSearch = useCallback((keyword) => {
    // 搜尋邏輯
  }, []);

  return <SearchBar onSearch={handleSearch} />;
};
```

### 記憶體洩漏

**常見原因和解決方案**:
```typescript
// 1. 清理事件監聽器
useEffect(() => {
  const handleResize = () => { /* ... */ };
  window.addEventListener('resize', handleResize);
  
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);

// 2. 清理定時器
useEffect(() => {
  const timer = setInterval(() => { /* ... */ }, 1000);
  
  return () => {
    clearInterval(timer);
  };
}, []);

// 3. 取消未完成的請求
useEffect(() => {
  const controller = new AbortController();
  
  fetch('/api/data', { signal: controller.signal })
    .then(/* ... */);
  
  return () => {
    controller.abort();
  };
}, []);
```

## 部署問題

### Vercel 部署失敗

**常見錯誤**:
```
Error: Build failed with exit code 1
```

**解決方案**:
```bash
# 1. 檢查本地建置
npm run build

# 2. 檢查環境變數
# 在 Vercel Dashboard 設定必要的環境變數

# 3. 檢查 vercel.json 配置
{
  "version": 2,
  "builds": [
    {
      "src": "package.json", 
      "use": "@vercel/static-build",
      "config": { "distDir": "dist" }
    }
  ]
}

# 4. 檢查 Node.js 版本
# package.json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### Netlify 部署問題

**建置命令錯誤**:
```toml
# netlify.toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"
```

### Docker 部署問題

**映像建置失敗**:
```dockerfile
# 確保基礎映像正確
FROM node:18-alpine

# 處理權限問題
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# 複製必要檔案
COPY package*.json ./
RUN npm ci --only=production

# 設定工作目錄
WORKDIR /app
COPY . .
RUN npm run build

# 使用非 root 用戶
USER nextjs
```

## 效能問題

### 頁面載入緩慢

**診斷工具**:
```bash
# 1. 分析建置包大小
npm install -g vite-bundle-analyzer
npm run build
npx vite-bundle-analyzer dist

# 2. 使用 Chrome DevTools
# 開啟 DevTools → Performance → 記錄載入過程

# 3. 使用 Lighthouse
# Chrome DevTools → Lighthouse → 分析頁面
```

**優化策略**:
```typescript
// 1. 程式碼分割
const SearchPage = lazy(() => import('./pages/SearchPage'));
const APIDetailPage = lazy(() => import('./pages/APIDetailPage'));

// 2. 圖片優化
const ImageComponent = ({ src, alt }) => (
  <img 
    src={src} 
    alt={alt}
    loading="lazy"
    decoding="async"
  />
);

// 3. 預載入關鍵資源
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />
```

### 搜尋功能緩慢

**問題**: 搜尋回應時間過長。

**解決方案**:
```typescript
// 1. 實現防抖
import { useDebounce } from '@/hooks';

const SearchBar = ({ onSearch }) => {
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 300);
  
  useEffect(() => {
    if (debouncedKeyword) {
      onSearch(debouncedKeyword);
    }
  }, [debouncedKeyword, onSearch]);
};

// 2. 實現快取
const searchCache = new Map();

const searchWithCache = async (keyword) => {
  if (searchCache.has(keyword)) {
    return searchCache.get(keyword);
  }
  
  const result = await searchAPI(keyword);
  searchCache.set(keyword, result);
  return result;
};

// 3. 分頁載入
const useInfiniteScroll = (fetchMore) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchMore();
        }
      },
      { threshold: 1.0 }
    );
    
    const trigger = document.querySelector('#load-more-trigger');
    if (trigger) observer.observe(trigger);
    
    return () => observer.disconnect();
  }, [fetchMore]);
};
```

## 除錯工具

### React Developer Tools

**安裝**:
- [Chrome 擴充功能](https://chrome.google.com/webstore/detail/react-developer-tools/)
- [Firefox 附加元件](https://addons.mozilla.org/firefox/addon/react-devtools/)

**使用技巧**:
```typescript
// 1. 組件命名便於調試
const SearchResults = () => {
  // 設定 displayName
  SearchResults.displayName = 'SearchResults';
  return <div>...</div>;
};

// 2. 使用 React.memo 時保留名稱
const MemoizedComponent = React.memo(Component);
MemoizedComponent.displayName = 'Component(Memo)';

// 3. 自定義 hook 調試
const useSearch = () => {
  const [state, setState] = useState();
  
  // 在 DevTools 中顯示 hook 狀態
  useDebugValue(state ? 'Searching' : 'Idle');
  
  return state;
};
```

### Redux DevTools

**配置**:
```typescript
// store.ts
export const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
});

// 手動觸發 action 進行調試
store.dispatch({ type: 'search/setKeyword', payload: 'test' });
```

### 瀏覽器除錯

**Console 除錯**:
```typescript
// 1. 條件性 console.log
const debugLog = (message, data) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[DEBUG] ${message}`, data);
  }
};

// 2. 使用 console.table 顯示資料
console.table(apiResults);

// 3. 使用 console.time 測量效能
console.time('search');
await searchAPI(keyword);
console.timeEnd('search');
```

**Network 面板**:
```typescript
// 檢查 API 請求
// 1. 檢查請求 URL 和參數
// 2. 檢查請求標頭 (認證)
// 3. 檢查回應狀態和資料
// 4. 檢查請求時間
```

### 效能分析

**使用 Performance 面板**:
1. 開啟 Chrome DevTools
2. 切換到 Performance 面板
3. 點擊錄製按鈕
4. 執行需要分析的操作
5. 停止錄製並分析結果

**程式碼中的效能測量**:
```typescript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);

// 自定義效能標記
performance.mark('search-start');
await searchAPI(keyword);
performance.mark('search-end');
performance.measure('search-duration', 'search-start', 'search-end');
```

## 獲得幫助

### 自助解決

1. **檢查文檔**: 查閱專案文檔和 API 文檔
2. **搜尋 Issues**: 在 GitHub Issues 中搜尋類似問題
3. **查看日誌**: 檢查瀏覽器 Console 和網路面板
4. **隔離問題**: 建立最小重現範例

### 尋求協助

#### 建立 Issue

**問題回報範本**:
```markdown
## 環境資訊
- OS: [macOS 12.6 / Windows 10 / Ubuntu 20.04]
- Browser: [Chrome 108 / Firefox 107 / Safari 15]
- Node.js: [18.12.1]
- npm: [8.19.2]

## 問題描述
[清楚描述問題]

## 重現步驟
1. 
2. 
3. 

## 預期行為
[描述預期會發生什麼]

## 實際行為
[描述實際發生了什麼]

## 錯誤訊息
```
[貼上完整的錯誤訊息]
```

## 嘗試過的解決方案
[列出已經嘗試過的解決方法]
```

#### 緊急問題

**聯繫管道**:
- GitHub Issues (非緊急)
- Discord 社群 (即時討論)
- 電子郵件 (緊急問題)

### 常用除錯命令

```bash
# 系統資訊
node --version
npm --version
git --version

# 清理和重置
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# 檢查和修復
npm run type-check
npm run lint
npm run test

# 詳細除錯資訊
DEBUG=* npm run dev
npm run build -- --verbose
```

### 有用的資源

**官方文檔**:
- [React 官方文檔](https://react.dev/)
- [TypeScript 官方文檔](https://www.typescriptlang.org/docs/)
- [Vite 官方文檔](https://vitejs.dev/)
- [Ant Design 官方文檔](https://ant.design/)

**社群資源**:
- [Stack Overflow](https://stackoverflow.com/)
- [React Discord](https://discord.gg/react)
- [TypeScript Community Discord](https://discord.gg/typescript)

**除錯工具**:
- [React Developer Tools](https://react.dev/learn/react-developer-tools)
- [Redux DevTools](https://extension.remotedev.io/)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools/)

---

如果您在使用過程中遇到任何問題，請不要猶豫尋求幫助。我們的社群非常友善，樂於協助解決技術問題。記住，每個問題都是學習的機會！