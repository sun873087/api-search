# 📡 API 文檔

## 目錄
- [API 概述](#api-概述)
- [認證方式](#認證方式)
- [回應格式](#回應格式)
- [錯誤處理](#錯誤處理)
- [搜尋 API](#搜尋-api)
- [API 詳情 API](#api-詳情-api)
- [使用者 API](#使用者-api)
- [收藏 API](#收藏-api)
- [分類 API](#分類-api)
- [API 限制](#api-限制)
- [SDK 範例](#sdk-範例)

## API 概述

API 搜尋平台提供 RESTful API 服務，支援搜尋、瀏覽、測試各種第三方 API。所有 API 端點都返回 JSON 格式資料。

### 基礎資訊

| 項目 | 值 |
|------|---|
| **基礎 URL** | `https://api.example.com/v1` |
| **協議** | HTTPS |
| **格式** | JSON |
| **編碼** | UTF-8 |
| **版本** | v1 |

### API 設計原則

- **RESTful 設計**: 遵循 REST 架構風格
- **資源導向**: 每個端點代表特定資源
- **HTTP 方法**: 使用標準 HTTP 方法 (GET, POST, PUT, DELETE)
- **狀態碼**: 使用標準 HTTP 狀態碼
- **無狀態**: 每個請求包含所有必要資訊

## 認證方式

### API 金鑰認證

所有 API 請求都需要在標頭中包含有效的 API 金鑰：

```http
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
```

### 獲取 API 金鑰

1. 註冊帳號並登入
2. 前往個人設定頁面
3. 點擊「生成 API 金鑰」
4. 複製並妥善保存金鑰

### 金鑰管理

```typescript
// 正確的金鑰使用方式
const apiClient = axios.create({
  baseURL: 'https://api.example.com/v1',
  headers: {
    'Authorization': `Bearer ${process.env.API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// ❌ 錯誤：不要在客戶端代碼中暴露 API 金鑰
const API_KEY = 'sk-1234567890abcdef'; // 不要這樣做
```

## 回應格式

### 成功回應

所有成功的 API 回應都遵循統一格式：

```typescript
interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
  timestamp: string;
  requestId: string;
}
```

#### 範例
```json
{
  "success": true,
  "data": {
    "id": "api_123",
    "name": "Payment Gateway API",
    "category": "payment"
  },
  "message": "請求成功",
  "timestamp": "2024-01-01T12:00:00Z",
  "requestId": "req_abc123"
}
```

### 分頁回應

包含分頁資訊的回應格式：

```typescript
interface PaginatedResponse<T> {
  success: true;
  data: {
    items: T[];
    pagination: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
  timestamp: string;
  requestId: string;
}
```

#### 範例
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "api_001",
        "name": "Payment API"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "total": 156,
      "totalPages": 8,
      "hasNext": true,
      "hasPrev": false
    }
  },
  "timestamp": "2024-01-01T12:00:00Z",
  "requestId": "req_abc123"
}
```

## 錯誤處理

### 錯誤回應格式

```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
  requestId: string;
}
```

### HTTP 狀態碼

| 狀態碼 | 說明 | 常見原因 |
|--------|------|----------|
| **200** | 請求成功 | 操作完成 |
| **201** | 資源創建成功 | 新增記錄 |
| **400** | 請求參數錯誤 | 參數格式錯誤、必填欄位遺漏 |
| **401** | 認證失敗 | API 金鑰無效或過期 |
| **403** | 權限不足 | 無存取權限 |
| **404** | 資源不存在 | API 或記錄不存在 |
| **429** | 請求次數過多 | 超出 API 限制 |
| **500** | 伺服器錯誤 | 系統內部錯誤 |

### 錯誤碼說明

| 錯誤碼 | 描述 | 解決方法 |
|--------|------|----------|
| `INVALID_API_KEY` | API 金鑰無效 | 檢查金鑰格式和有效性 |
| `API_KEY_EXPIRED` | API 金鑰過期 | 重新生成 API 金鑰 |
| `RATE_LIMIT_EXCEEDED` | 超出請求限制 | 降低請求頻率或升級方案 |
| `INVALID_PARAMETERS` | 參數錯誤 | 檢查請求參數格式 |
| `RESOURCE_NOT_FOUND` | 資源不存在 | 確認資源 ID 正確性 |
| `PERMISSION_DENIED` | 權限不足 | 檢查帳號權限設定 |

### 錯誤回應範例

```json
{
  "success": false,
  "error": {
    "code": "INVALID_PARAMETERS",
    "message": "請求參數錯誤",
    "details": {
      "field": "category",
      "value": "invalid_category",
      "allowedValues": ["ai-ml", "payment", "social"]
    }
  },
  "timestamp": "2024-01-01T12:00:00Z",
  "requestId": "req_abc123"
}
```

## 搜尋 API

### 搜尋 APIs

搜尋符合條件的 API 列表。

```
GET /apis/search
```

#### 請求參數

| 參數 | 類型 | 必填 | 描述 | 範例 |
|------|------|------|------|------|
| `q` | string | 否 | 搜尋關鍵字 | `payment` |
| `category` | string | 否 | API 分類 | `payment` |
| `protocol` | string | 否 | 協議類型 | `REST` |
| `auth` | string | 否 | 認證方式 | `api-key` |
| `pricing` | string | 否 | 價格類型 | `free` |
| `rating` | number | 否 | 最低評分 | `4.0` |
| `sort` | string | 否 | 排序方式 | `rating-desc` |
| `page` | number | 否 | 頁碼 | `1` |
| `pageSize` | number | 否 | 每頁數量 | `20` |

#### 排序選項

| 值 | 描述 |
|----|------|
| `relevance-desc` | 相關性 (預設) |
| `rating-desc` | 評分高到低 |
| `rating-asc` | 評分低到高 |
| `downloads-desc` | 下載量高到低 |
| `favorites-desc` | 收藏數高到低 |
| `name-asc` | 名稱 A-Z |
| `created-desc` | 建立時間新到舊 |

#### 請求範例

```bash
curl -X GET "https://api.example.com/v1/apis/search?q=payment&category=payment&sort=rating-desc&page=1&pageSize=10" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json"
```

#### 回應範例

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "api_payment_001",
        "name": "Stripe Payment API",
        "shortDescription": "完整的線上支付解決方案",
        "category": "payment",
        "protocol": "REST",
        "auth": ["api-key", "oauth2"],
        "rating": 4.8,
        "downloads": 125000,
        "favorites": 2300,
        "tags": ["payment", "stripe", "e-commerce"],
        "provider": {
          "id": "provider_stripe",
          "name": "Stripe Inc.",
          "logo": "https://example.com/logos/stripe.png"
        },
        "pricing": {
          "type": "freemium",
          "startingPrice": 0,
          "currency": "USD"
        },
        "createdAt": "2023-01-15T10:30:00Z",
        "updatedAt": "2024-01-01T15:45:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 45,
      "totalPages": 5,
      "hasNext": true,
      "hasPrev": false
    },
    "searchTime": 0.125
  },
  "timestamp": "2024-01-01T12:00:00Z",
  "requestId": "req_search_123"
}
```

### 搜尋建議

獲取搜尋關鍵字建議。

```
GET /apis/search/suggestions
```

#### 請求參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `q` | string | 是 | 部分關鍵字 |
| `limit` | number | 否 | 建議數量 (預設: 10) |

#### 請求範例

```bash
curl -X GET "https://api.example.com/v1/apis/search/suggestions?q=pay&limit=5" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### 回應範例

```json
{
  "success": true,
  "data": {
    "suggestions": [
      {
        "text": "payment",
        "type": "keyword",
        "count": 156
      },
      {
        "text": "paypal",
        "type": "provider",
        "count": 23
      },
      {
        "text": "payroll",
        "type": "keyword",
        "count": 8
      }
    ]
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## API 詳情 API

### 獲取 API 詳情

獲取特定 API 的詳細資訊。

```
GET /apis/{apiId}
```

#### 路徑參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `apiId` | string | 是 | API 唯一識別碼 |

#### 請求範例

```bash
curl -X GET "https://api.example.com/v1/apis/api_payment_001" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### 回應範例

```json
{
  "success": true,
  "data": {
    "id": "api_payment_001",
    "name": "Stripe Payment API",
    "shortDescription": "完整的線上支付解決方案",
    "longDescription": "Stripe 提供完整的支付基礎設施，支援全球 135+ 種貨幣...",
    "category": "payment",
    "protocol": "REST",
    "auth": ["api-key", "oauth2"],
    "rating": 4.8,
    "downloads": 125000,
    "favorites": 2300,
    "tags": ["payment", "stripe", "e-commerce", "subscription"],
    "provider": {
      "id": "provider_stripe",
      "name": "Stripe Inc.",
      "description": "Stripe 是全球領先的支付技術公司",
      "website": "https://stripe.com",
      "logo": "https://example.com/logos/stripe.png",
      "contactEmail": "support@stripe.com"
    },
    "pricing": {
      "type": "freemium",
      "startingPrice": 0,
      "currency": "USD",
      "plans": [
        {
          "name": "免費方案",
          "price": 0,
          "requests": 1000,
          "features": ["基礎支付", "Webhook 支援"]
        },
        {
          "name": "專業方案",
          "price": 29,
          "requests": 50000,
          "features": ["所有功能", "優先支援", "分析儀表板"]
        }
      ]
    },
    "documentation": {
      "openApiUrl": "https://api.stripe.com/openapi.json",
      "docsUrl": "https://stripe.com/docs/api",
      "changelogUrl": "https://stripe.com/docs/upgrades"
    },
    "endpoints": [
      {
        "path": "/charges",
        "method": "POST",
        "description": "建立新的付款"
      },
      {
        "path": "/customers",
        "method": "GET",
        "description": "列出客戶"
      }
    ],
    "statistics": {
      "uptime": 99.9,
      "avgResponseTime": 245,
      "errorRate": 0.1
    },
    "createdAt": "2023-01-15T10:30:00Z",
    "updatedAt": "2024-01-01T15:45:00Z"
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### API 使用統計

獲取 API 的使用統計資訊。

```
GET /apis/{apiId}/statistics
```

#### 請求參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `period` | string | 否 | 統計週期 (`7d`, `30d`, `90d`) |

#### 回應範例

```json
{
  "success": true,
  "data": {
    "views": {
      "total": 15600,
      "period": "30d",
      "change": "+12.5%"
    },
    "downloads": {
      "total": 3200,
      "period": "30d", 
      "change": "+8.3%"
    },
    "favorites": {
      "total": 890,
      "period": "30d",
      "change": "+15.2%"
    },
    "dailyStats": [
      {
        "date": "2024-01-01",
        "views": 520,
        "downloads": 108,
        "favorites": 29
      }
    ]
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## 使用者 API

### 獲取使用者資訊

獲取當前使用者的個人資訊。

```
GET /user/profile
```

#### 回應範例

```json
{
  "success": true,
  "data": {
    "id": "user_123",
    "username": "developer_john",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "avatar": "https://example.com/avatars/user_123.jpg",
    "bio": "Full-stack developer passionate about API integration",
    "website": "https://johndoe.dev",
    "location": "San Francisco, CA",
    "preferences": {
      "language": "zh-TW",
      "theme": "light",
      "notifications": {
        "email": true,
        "push": false,
        "newsletter": true
      }
    },
    "statistics": {
      "apisUsed": 45,
      "favoriteAPIs": 23,
      "reviewsWritten": 12
    },
    "createdAt": "2023-03-15T08:20:00Z",
    "lastActiveAt": "2024-01-01T12:00:00Z"
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 更新使用者資訊

更新使用者的個人資訊。

```
PUT /user/profile
```

#### 請求範例

```json
{
  "firstName": "John",
  "lastName": "Smith",
  "bio": "Senior full-stack developer",
  "website": "https://johnsmith.dev",
  "location": "New York, NY",
  "preferences": {
    "language": "en",
    "theme": "dark"
  }
}
```

### 更改密碼

更改使用者密碼。

```
POST /user/change-password
```

#### 請求範例

```json
{
  "currentPassword": "old_password_123",
  "newPassword": "new_secure_password_456",
  "confirmPassword": "new_secure_password_456"
}
```

## 收藏 API

### 獲取收藏列表

獲取使用者的 API 收藏列表。

```
GET /user/favorites
```

#### 請求參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `page` | number | 否 | 頁碼 |
| `pageSize` | number | 否 | 每頁數量 |
| `sort` | string | 否 | 排序方式 |

#### 回應範例

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "fav_001",
        "api": {
          "id": "api_payment_001",
          "name": "Stripe Payment API",
          "shortDescription": "完整的線上支付解決方案",
          "category": "payment",
          "rating": 4.8
        },
        "addedAt": "2023-12-15T10:30:00Z",
        "notes": "用於電商專案的支付整合"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "total": 23,
      "totalPages": 2
    }
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 新增收藏

將 API 新增到收藏列表。

```
POST /user/favorites
```

#### 請求範例

```json
{
  "apiId": "api_payment_001",
  "notes": "用於電商專案的支付整合"
}
```

### 移除收藏

從收藏列表中移除 API。

```
DELETE /user/favorites/{favoriteId}
```

#### 路徑參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `favoriteId` | string | 是 | 收藏記錄 ID |

## 分類 API

### 獲取分類列表

獲取所有 API 分類。

```
GET /categories
```

#### 回應範例

```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": "ai-ml",
        "name": "AI/機器學習",
        "description": "人工智慧和機器學習相關 API",
        "icon": "robot",
        "color": "#FF6B6B",
        "apiCount": 156,
        "subcategories": [
          {
            "id": "nlp",
            "name": "自然語言處理",
            "apiCount": 45
          },
          {
            "id": "computer-vision",
            "name": "電腦視覺",
            "apiCount": 38
          }
        ]
      },
      {
        "id": "payment",
        "name": "支付服務",
        "description": "線上支付和金融服務 API",
        "icon": "credit-card",
        "color": "#4ECDC4",
        "apiCount": 89,
        "subcategories": [
          {
            "id": "payment-gateway",
            "name": "支付閘道",
            "apiCount": 34
          },
          {
            "id": "cryptocurrency",
            "name": "加密貨幣",
            "apiCount": 23
          }
        ]
      }
    ]
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### 獲取分類詳情

獲取特定分類的詳細資訊和相關 API。

```
GET /categories/{categoryId}
```

#### 請求參數

| 參數 | 類型 | 必填 | 描述 |
|------|------|------|------|
| `page` | number | 否 | 頁碼 |
| `pageSize` | number | 否 | 每頁數量 |
| `sort` | string | 否 | 排序方式 |

#### 回應範例

```json
{
  "success": true,
  "data": {
    "category": {
      "id": "payment",
      "name": "支付服務",
      "description": "線上支付和金融服務 API",
      "icon": "credit-card",
      "color": "#4ECDC4"
    },
    "apis": {
      "items": [
        {
          "id": "api_payment_001",
          "name": "Stripe Payment API",
          "shortDescription": "完整的線上支付解決方案"
        }
      ],
      "pagination": {
        "page": 1,
        "pageSize": 20,
        "total": 89,
        "totalPages": 5
      }
    }
  },
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## API 限制

### 請求限制

| 方案 | 每小時請求數 | 每日請求數 | 並發連線數 |
|------|-------------|-----------|-----------|
| **免費** | 1,000 | 10,000 | 5 |
| **基礎** | 10,000 | 100,000 | 20 |
| **專業** | 100,000 | 1,000,000 | 100 |
| **企業** | 無限制 | 無限制 | 無限制 |

### 限制標頭

API 回應包含以下限制相關標頭：

```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
X-RateLimit-Window: 3600
```

### 超出限制處理

當超出請求限制時，API 會返回 `429 Too Many Requests` 狀態碼：

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "已超出 API 請求限制",
    "details": {
      "limit": 1000,
      "window": 3600,
      "resetAt": "2024-01-01T13:00:00Z"
    }
  },
  "timestamp": "2024-01-01T12:30:00Z"
}
```

## SDK 範例

### JavaScript/Node.js

```javascript
// 安裝
npm install @api-platform/js-sdk

// 使用範例
import { APIClient } from '@api-platform/js-sdk';

const client = new APIClient({
  apiKey: process.env.API_KEY,
  baseURL: 'https://api.example.com/v1'
});

// 搜尋 APIs
const searchResults = await client.search({
  q: 'payment',
  category: 'payment',
  sort: 'rating-desc'
});

// 獲取 API 詳情
const apiDetail = await client.getAPI('api_payment_001');

// 管理收藏
await client.addToFavorites('api_payment_001');
```

### Python

```python
# 安裝
pip install api-platform-sdk

# 使用範例
from api_platform import APIClient

client = APIClient(
    api_key='your_api_key',
    base_url='https://api.example.com/v1'
)

# 搜尋 APIs
results = client.search(
    q='payment',
    category='payment',
    sort='rating-desc'
)

# 獲取 API 詳情
api_detail = client.get_api('api_payment_001')

# 管理收藏
client.add_to_favorites('api_payment_001')
```

### cURL 範例

```bash
# 搜尋 APIs
curl -X GET "https://api.example.com/v1/apis/search?q=payment" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json"

# 獲取 API 詳情
curl -X GET "https://api.example.com/v1/apis/api_payment_001" \
  -H "Authorization: Bearer YOUR_API_KEY"

# 新增收藏
curl -X POST "https://api.example.com/v1/user/favorites" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"apiId": "api_payment_001"}'
```

### 錯誤處理範例

```javascript
try {
  const result = await client.search({ q: 'payment' });
  console.log(result.data);
} catch (error) {
  if (error.status === 429) {
    // 處理請求限制
    console.log('請求過於頻繁，請稍後再試');
    const resetTime = error.headers['x-ratelimit-reset'];
    // 等待重置時間
  } else if (error.status === 401) {
    // 處理認證錯誤
    console.log('API 金鑰無效，請檢查配置');
  } else {
    // 處理其他錯誤
    console.error('API 請求失敗:', error.message);
  }
}
```

---

這份 API 文檔提供了完整的介面規格和使用範例，開發者可以根據這些資訊快速整合和使用 API 服務。如有問題，請參考[故障排除指南](./troubleshooting.md)或聯繫技術支援。