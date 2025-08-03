/**
 * API 相關的核心類型定義
 */

// 基礎 API 資訊
export interface API {
  id: string;
  name: string;
  version: string;
  shortDescription: string;
  description?: string;
  category: APICategory;
  baseUrl: string;
  protocol: APIProtocol;
  auth: AuthType;
  rating: number;
  downloads: number;
  favorites: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  provider: APIProvider;
  status: APIStatus;
  pricing: APIPricing;
  documentation?: APIDocumentation;
}

// API 分類
export type APICategory = 
  | 'web'
  | 'ai'
  | 'payment' 
  | 'database'
  | 'social'
  | 'authentication'
  | 'analytics'
  | 'communication'
  | 'media'
  | 'location'
  | 'weather'
  | 'finance'
  | 'e-commerce'
  | 'other';

// API 協議類型
export type APIProtocol = 'rest' | 'graphql' | 'grpc' | 'websocket' | 'soap';

// 認證方式
export type AuthType = 'none' | 'apikey' | 'oauth2' | 'jwt' | 'basic' | 'bearer';

// API 狀態
export type APIStatus = 'active' | 'deprecated' | 'beta' | 'maintenance';

// API 提供者資訊
export interface APIProvider {
  id: string;
  name: string;
  avatar?: string;
  website?: string;
  contact?: string;
  verified: boolean;
}

// API 定價資訊
export interface APIPricing {
  type: 'free' | 'freemium' | 'paid';
  currency?: string;
  plans?: PricingPlan[];
}

export interface PricingPlan {
  name: string;
  price: number;
  period: 'month' | 'year' | 'request';
  requests: number;
  features: string[];
}

// API 文檔
export interface APIDocumentation {
  openApiUrl?: string;
  swaggerUrl?: string;
  postmanUrl?: string;
  exampleUrl?: string;
  readme?: string;
}

// API 端點
export interface APIEndpoint {
  id: string;
  path: string;
  method: HTTPMethod;
  summary: string;
  description?: string;
  parameters: APIParameter[];
  requestBody?: RequestBody;
  responses: APIResponse[];
  examples?: APIExample[];
  tags: string[];
}

// HTTP 方法
export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

// API 參數
export interface APIParameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'cookie';
  description?: string;
  required: boolean;
  schema: ParameterSchema;
  example?: any;
}

// 請求體
export interface RequestBody {
  description?: string;
  required: boolean;
  content: {
    [mediaType: string]: {
      schema: ParameterSchema;
      example?: any;
    };
  };
}

// API 回應
export interface APIResponse {
  status: number;
  description: string;
  headers?: Record<string, any>;
  content?: {
    [mediaType: string]: {
      schema: ParameterSchema;
      example?: any;
    };
  };
}

// 參數模式
export interface ParameterSchema {
  type: 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'object';
  format?: string;
  enum?: any[];
  items?: ParameterSchema;
  properties?: Record<string, ParameterSchema>;
  required?: string[];
  minLength?: number;
  maxLength?: number;
  minimum?: number;
  maximum?: number;
  pattern?: string;
  default?: any;
}

// API 範例
export interface APIExample {
  name: string;
  summary?: string;
  description?: string;
  value: any;
}

// API 測試請求
export interface APITestRequest {
  endpointId: string;
  parameters: Record<string, any>;
  headers: Record<string, string>;
  body?: any;
  auth?: AuthConfig;
}

// 認證配置
export interface AuthConfig {
  type: AuthType;
  apiKey?: string;
  token?: string;
  username?: string;
  password?: string;
  oauth?: {
    accessToken: string;
    refreshToken?: string;
    tokenType?: string;
  };
}

// API 測試回應
export interface APITestResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: number;
}