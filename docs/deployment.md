# 🚀 部署指南

## 目錄
- [部署概述](#部署概述)
- [環境準備](#環境準備)
- [建置配置](#建置配置)
- [部署方式](#部署方式)
- [環境管理](#環境管理)
- [監控與日誌](#監控與日誌)
- [備份與恢復](#備份與恢復)
- [效能優化](#效能優化)

## 部署概述

API 搜尋平台是一個基於 React 的單頁應用程式 (SPA)，支援多種部署方式。本指南將介紹從開發環境到生產環境的完整部署流程。

### 部署架構

```mermaid
graph TB
    A[開發者] --> B[Git Repository]
    B --> C[CI/CD Pipeline]
    C --> D[建置環境]
    D --> E[測試環境]
    E --> F[預生產環境]
    F --> G[生產環境]
    
    subgraph "部署目標"
        H[Vercel]
        I[Netlify]
        J[AWS S3 + CloudFront]
        K[Docker Container]
        L[自建伺服器]
    end
    
    G --> H
    G --> I
    G --> J
    G --> K
    G --> L
```

### 支援的部署平台

| 平台 | 特色 | 適用場景 |
|------|------|----------|
| **Vercel** | 零配置、自動 HTTPS、全球 CDN | 個人專案、小型團隊 |
| **Netlify** | 簡單配置、表單處理、函數支援 | 靜態網站、JAMstack |
| **AWS S3 + CloudFront** | 高可用性、可擴展、成本控制 | 企業級應用 |
| **Docker** | 容器化、可移植、微服務 | 複雜部署環境 |
| **自建伺服器** | 完全控制、自定義配置 | 特殊需求、內網部署 |

## 環境準備

### 開發依賴

確保本地環境已安裝以下軟體：

```bash
# 檢查 Node.js 版本 (需要 18+)
node --version
# v20.10.0

# 檢查 npm 版本 (需要 9+)
npm --version
# 10.2.3

# 檢查 Git 版本
git --version
# git version 2.39.0
```

### 環境變數設定

#### 開發環境 (.env.development)
```bash
NODE_ENV=development
REACT_APP_API_BASE_URL=http://localhost:3001/api
REACT_APP_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=development
REACT_APP_DEBUG=true

# 可選的第三方服務
REACT_APP_SENTRY_DSN=
REACT_APP_GOOGLE_ANALYTICS_ID=
REACT_APP_HOTJAR_ID=
```

#### 測試環境 (.env.test)
```bash
NODE_ENV=test
REACT_APP_API_BASE_URL=https://api-test.example.com/api
REACT_APP_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=test
REACT_APP_DEBUG=false

REACT_APP_SENTRY_DSN=your_test_sentry_dsn
REACT_APP_GOOGLE_ANALYTICS_ID=
```

#### 生產環境 (.env.production)
```bash
NODE_ENV=production
REACT_APP_API_BASE_URL=https://api.example.com/api
REACT_APP_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
REACT_APP_DEBUG=false

REACT_APP_SENTRY_DSN=your_production_sentry_dsn
REACT_APP_GOOGLE_ANALYTICS_ID=your_ga_id
REACT_APP_HOTJAR_ID=your_hotjar_id
```

### 環境變數驗證

```typescript
// src/utils/validateEnv.ts
const requiredEnvVars = [
  'REACT_APP_API_BASE_URL',
  'REACT_APP_APP_VERSION',
  'REACT_APP_ENVIRONMENT',
];

export const validateEnvironment = () => {
  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  );

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}`
    );
  }

  console.log('✅ Environment variables validated successfully');
};
```

## 建置配置

### Vite 建置配置

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  
  return {
    plugins: [react()],
    
    // 路徑別名
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    
    // 建置配置
    build: {
      // 輸出目錄
      outDir: 'dist',
      
      // 產生 source map
      sourcemap: !isProduction,
      
      // 最小化
      minify: isProduction ? 'esbuild' : false,
      
      // 分包策略
      rollupOptions: {
        output: {
          manualChunks: {
            // React 相關
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            
            // UI 庫
            'antd-vendor': ['antd', '@ant-design/icons'],
            
            // 狀態管理
            'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
            
            // 工具庫
            'utils-vendor': ['axios', 'dayjs', 'lodash-es'],
          },
          
          // 檔案命名
          chunkFileNames: (chunkInfo) => {
            if (chunkInfo.name?.includes('vendor')) {
              return 'vendor/[name].[hash].js';
            }
            return 'chunks/[name].[hash].js';
          },
          
          entryFileNames: 'js/[name].[hash].js',
          assetFileNames: (assetInfo) => {
            const ext = assetInfo.name?.split('.').pop();
            if (['png', 'jpg', 'jpeg', 'svg', 'gif', 'webp'].includes(ext!)) {
              return 'images/[name].[hash].[ext]';
            }
            if (['css'].includes(ext!)) {
              return 'css/[name].[hash].[ext]';
            }
            return 'assets/[name].[hash].[ext]';
          },
        },
      },
      
      // 檔案大小警告
      chunkSizeWarningLimit: 1000,
    },
    
    // 開發伺服器配置
    server: {
      port: 5173,
      host: true,
      
      // 代理配置
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
          secure: false,
        },
      },
    },
    
    // 預覽伺服器配置
    preview: {
      port: 4173,
      host: true,
    },
    
    // 環境變數前綴
    envPrefix: 'REACT_APP_',
  };
});
```

### 建置腳本

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "build:test": "tsc && vite build --mode test",
    "build:staging": "tsc && vite build --mode staging",
    "build:production": "tsc && vite build --mode production",
    "preview": "vite preview",
    "analyze": "vite-bundle-analyzer dist",
    "size-check": "npm run build && bundlesize"
  },
  "bundlesize": [
    {
      "path": "./dist/js/*.js",
      "maxSize": "300kb"
    },
    {
      "path": "./dist/vendor/*.js",
      "maxSize": "500kb"
    }
  ]
}
```

### TypeScript 建置檢查

```bash
# 編譯時類型檢查
npm run type-check

# 建置前自動執行類型檢查
npm run build
```

## 部署方式

### 1. Vercel 部署

#### 自動部署設定

```bash
# 安裝 Vercel CLI
npm i -g vercel

# 登入 Vercel
vercel login

# 初始化專案
vercel

# 部署到生產環境
vercel --prod
```

#### vercel.json 配置

```json
{
  "version": 2,
  "name": "api-search-platform",
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://api.example.com/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "REACT_APP_API_BASE_URL": "@api_base_url",
    "REACT_APP_SENTRY_DSN": "@sentry_dsn"
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    },
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 2. Netlify 部署

#### netlify.toml 配置

```toml
[build]
  publish = "dist"
  command = "npm run build:production"

[build.environment]
  NODE_VERSION = "20"
  NPM_FLAGS = "--prefix=/dev/null"

[[redirects]]
  from = "/api/*"
  to = "https://api.example.com/api/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

# 表單處理
[[forms]]
  name = "contact"
```

#### 部署命令

```bash
# 安裝 Netlify CLI
npm install -g netlify-cli

# 登入 Netlify
netlify login

# 初始化專案
netlify init

# 部署到生產環境
netlify deploy --prod
```

### 3. AWS S3 + CloudFront 部署

#### 部署腳本

```bash
#!/bin/bash
# deploy-aws.sh

set -e

# 配置變數
BUCKET_NAME="api-search-platform"
CLOUDFRONT_ID="E1234567890123"
REGION="us-east-1"

echo "🏗️ Building application..."
npm run build:production

echo "📦 Syncing to S3..."
aws s3 sync dist/ s3://$BUCKET_NAME \
  --region $REGION \
  --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "*.html" \
  --exclude "service-worker.js"

# HTML 檔案使用較短的快取時間
aws s3 sync dist/ s3://$BUCKET_NAME \
  --region $REGION \
  --cache-control "public, max-age=300" \
  --include "*.html" \
  --include "service-worker.js"

echo "🔄 Invalidating CloudFront..."
aws cloudfront create-invalidation \
  --distribution-id $CLOUDFRONT_ID \
  --paths "/*"

echo "✅ Deployment completed!"
```

#### CloudFront 配置

```yaml
# cloudfront-config.yml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'CloudFront distribution for API Search Platform'

Resources:
  CloudFrontDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        Origins:
          - Id: S3Origin
            DomainName: !GetAtt S3Bucket.DomainName
            S3OriginConfig:
              OriginAccessIdentity: !Sub 'origin-access-identity/cloudfront/${OriginAccessIdentity}'
        
        DefaultCacheBehavior:
          TargetOriginId: S3Origin
          ViewerProtocolPolicy: redirect-to-https
          CachePolicyId: 4135ea2d-6df8-44a3-9df3-4b5a84be39ad  # CachingOptimized
          OriginRequestPolicyId: 88a5eaf4-2fd4-4709-b370-b4c650ea3fcf  # CORS-S3Origin
          ResponseHeadersPolicyId: 5cc3b908-e619-4b99-88e5-2cf7f45965bd  # SecurityHeadersPolicy
        
        CustomErrorResponses:
          - ErrorCode: 404
            ResponseCode: 200
            ResponsePagePath: /index.html
          - ErrorCode: 403
            ResponseCode: 200
            ResponsePagePath: /index.html
        
        Enabled: true
        HttpVersion: http2
        PriceClass: PriceClass_100
        ViewerCertificate:
          AcmCertificateArn: !Ref SSLCertificate
          SslSupportMethod: sni-only
          MinimumProtocolVersion: TLSv1.2_2021
```

### 4. Docker 部署

#### Dockerfile

```dockerfile
# 多階段建置
FROM node:20-alpine AS builder

WORKDIR /app

# 複製 package 檔案
COPY package*.json ./

# 安裝依賴
RUN npm ci --only=production

# 複製源碼
COPY . .

# 建置應用
RUN npm run build:production

# 生產階段
FROM nginx:alpine

# 複製自定義 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 複製建置檔案
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露埠口
EXPOSE 80

# 健康檢查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/health || exit 1

# 啟動 nginx
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # 安全標頭
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip 壓縮
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;

    # 靜態資源快取
    location /static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API 代理
    location /api/ {
        proxy_pass http://api-server:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # SPA 路由支援
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 健康檢查端點
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }
}
```

#### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    depends_on:
      - api-server
    restart: unless-stopped
    
  api-server:
    image: api-server:latest
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "443:443"
    volumes:
      - ./ssl:/etc/nginx/ssl
      - ./nginx-prod.conf:/etc/nginx/conf.d/default.conf
    depends_on:
      - app
    restart: unless-stopped
```

### 5. GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run type check
        run: npm run type-check
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm run test:ci

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build application
        run: npm run build:production
        env:
          REACT_APP_API_BASE_URL: ${{ secrets.API_BASE_URL }}
          REACT_APP_SENTRY_DSN: ${{ secrets.SENTRY_DSN }}
      
      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-files
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Download build artifacts
        uses: actions/download-artifact@v4
        with:
          name: build-files
          path: dist/
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## 環境管理

### 分支策略與環境對應

```
git branch        environment       url
├── main         → production   → https://api-search.com
├── staging      → staging     → https://staging.api-search.com
├── develop      → development → https://dev.api-search.com
└── feature/*    → preview     → https://preview-*.api-search.com
```

### 環境變數管理

#### 使用 .env 檔案

```bash
# 開發環境
cp .env.example .env.development.local

# 測試環境
cp .env.example .env.test.local

# 生產環境 (CI/CD 中設定)
# 不應該提交到版本控制
```

#### 使用環境變數服務

```typescript
// src/config/environment.ts
interface Environment {
  apiBaseUrl: string;
  appVersion: string;
  environment: 'development' | 'test' | 'staging' | 'production';
  debug: boolean;
  sentry?: {
    dsn: string;
    environment: string;
  };
  analytics?: {
    googleAnalyticsId: string;
    hotjarId: string;
  };
}

export const env: Environment = {
  apiBaseUrl: process.env.REACT_APP_API_BASE_URL!,
  appVersion: process.env.REACT_APP_APP_VERSION!,
  environment: process.env.REACT_APP_ENVIRONMENT as Environment['environment'],
  debug: process.env.REACT_APP_DEBUG === 'true',
  
  ...(process.env.REACT_APP_SENTRY_DSN && {
    sentry: {
      dsn: process.env.REACT_APP_SENTRY_DSN,
      environment: process.env.REACT_APP_ENVIRONMENT!,
    },
  }),
  
  ...(process.env.REACT_APP_GOOGLE_ANALYTICS_ID && {
    analytics: {
      googleAnalyticsId: process.env.REACT_APP_GOOGLE_ANALYTICS_ID,
      hotjarId: process.env.REACT_APP_HOTJAR_ID!,
    },
  }),
};

// 環境驗證
export const validateEnvironment = () => {
  const requiredVars = ['apiBaseUrl', 'appVersion', 'environment'];
  
  for (const key of requiredVars) {
    if (!env[key as keyof Environment]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
};
```

## 監控與日誌

### 錯誤監控 (Sentry)

```typescript
// src/utils/sentry.ts
import * as Sentry from '@sentry/react';
import { env } from '@/config/environment';

export const initSentry = () => {
  if (env.sentry) {
    Sentry.init({
      dsn: env.sentry.dsn,
      environment: env.sentry.environment,
      
      // 效能監控
      tracesSampleRate: env.environment === 'production' ? 0.1 : 1.0,
      
      // 會話重播
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
      
      // 過濾敏感資訊
      beforeSend(event) {
        // 移除敏感資料
        if (event.request?.headers?.authorization) {
          delete event.request.headers.authorization;
        }
        return event;
      },
      
      integrations: [
        new Sentry.BrowserTracing(),
        new Sentry.Replay(),
      ],
    });
  }
};

// 手動記錄錯誤
export const logError = (error: Error, context?: Record<string, any>) => {
  if (env.sentry) {
    Sentry.withScope((scope) => {
      if (context) {
        scope.setContext('additional_info', context);
      }
      Sentry.captureException(error);
    });
  } else if (env.debug) {
    console.error('Error:', error, context);
  }
};
```

### 使用分析 (Google Analytics)

```typescript
// src/utils/analytics.ts
import { env } from '@/config/environment';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export const initAnalytics = () => {
  if (env.analytics?.googleAnalyticsId) {
    // 載入 Google Analytics
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${env.analytics.googleAnalyticsId}`;
    document.head.appendChild(script);

    // 初始化
    window.gtag = window.gtag || function() {
      (window.gtag as any).l = +new Date();
    };
    
    window.gtag('js', new Date());
    window.gtag('config', env.analytics.googleAnalyticsId, {
      page_title: document.title,
      page_location: window.location.href,
    });
  }
};

// 追蹤頁面瀏覽
export const trackPageView = (path: string, title?: string) => {
  if (env.analytics?.googleAnalyticsId) {
    window.gtag('config', env.analytics.googleAnalyticsId, {
      page_path: path,
      page_title: title,
    });
  }
};

// 追蹤事件
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (env.analytics?.googleAnalyticsId) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};
```

### 效能監控

```typescript
// src/utils/performance.ts
export const measureWebVitals = () => {
  if ('PerformanceObserver' in window) {
    // Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        // 發送到分析服務
        trackEvent('web_vitals', entry.name, '', entry.value);
      }
    });

    observer.observe({ entryTypes: ['measure', 'navigation', 'paint'] });
  }
};

// 元件載入時間追蹤
export const withPerformanceTracking = <P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) => {
  return React.memo((props: P) => {
    React.useEffect(() => {
      const startTime = performance.now();
      
      return () => {
        const endTime = performance.now();
        const loadTime = endTime - startTime;
        
        trackEvent('component_load_time', componentName, '', loadTime);
      };
    }, []);

    return <Component {...props} />;
  });
};
```

## 備份與恢復

### 靜態資源備份

```bash
#!/bin/bash
# backup-assets.sh

BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
S3_BUCKET="api-search-platform-backup"

# 建立備份目錄
mkdir -p $BACKUP_DIR

# 備份建置檔案
cp -r dist/ $BACKUP_DIR/

# 備份到 S3
aws s3 sync $BACKUP_DIR s3://$S3_BUCKET/$BACKUP_DIR

# 清理本地備份 (保留最近 5 個)
ls -t backups/ | tail -n +6 | xargs -I {} rm -rf backups/{}

echo "Backup completed: $BACKUP_DIR"
```

### 配置備份

```bash
#!/bin/bash
# backup-config.sh

# 備份環境變數
cp .env.production backups/config/.env.production.$(date +%Y%m%d)

# 備份 Nginx 配置
cp nginx.conf backups/config/nginx.conf.$(date +%Y%m%d)

# 備份 Docker 配置
cp docker-compose.yml backups/config/docker-compose.yml.$(date +%Y%m%d)

echo "Configuration backup completed"
```

## 效能優化

### 建置優化

```typescript
// vite.config.ts - 生產優化
export default defineConfig({
  build: {
    // 啟用壓縮
    minify: 'esbuild',
    
    // 移除 console
    esbuild: {
      drop: ['console', 'debugger'],
    },
    
    // 分包優化
    rollupOptions: {
      output: {
        manualChunks(id) {
          // 第三方庫分包
          if (id.includes('node_modules')) {
            if (id.includes('react')) return 'react';
            if (id.includes('antd')) return 'antd';
            if (id.includes('@reduxjs')) return 'redux';
            return 'vendor';
          }
        },
      },
    },
  },
  
  // 預加載優化
  optimizeDeps: {
    include: ['react', 'react-dom', 'antd'],
  },
});
```

### CDN 配置

```typescript
// 使用 CDN 加速
const cdnConfig = {
  images: 'https://cdn.example.com/images',
  assets: 'https://cdn.example.com/assets',
  api: 'https://api.example.com',
};

// 動態載入 CDN 資源
export const loadImageFromCDN = (path: string) => {
  return `${cdnConfig.images}/${path}`;
};
```

### 快取策略

```nginx
# nginx 快取配置
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header Vary Accept-Encoding;
}

location ~* \.(html)$ {
    expires 5m;
    add_header Cache-Control "public, no-cache";
}
```

---

這份部署指南提供了從開發到生產的完整部署流程，包括多種部署平台的詳細配置。遵循這些指南可以確保應用程式的穩定部署和高效運行。