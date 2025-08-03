/**
 * 通用的工具類型定義
 */

// API 回應基礎結構
export interface APIResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  code?: string;
  timestamp: string;
}

// 分頁回應
export interface PaginatedResponse<T = any> {
  success: boolean;
  data: {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
  message?: string;
  timestamp: string;
}

// 錯誤回應
export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  timestamp: string;
}

// 載入狀態
export interface LoadingState {
  loading: boolean;
  error: string | null;
  lastUpdated?: string;
}

// 表單狀態
export interface FormState<T = any> {
  values: T;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  submitting: boolean;
  dirty: boolean;
  valid: boolean;
}

// 選項介面
export interface Option<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
  description?: string;
  icon?: string;
  type?: 'api' | 'category' | 'provider' | 'tag' | 'history' | 'popular' | 'divider';
}

// 選單項目
export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  disabled?: boolean;
  danger?: boolean;
  type?: 'item' | 'divider' | 'group';
}

// 麵包屑項目
export interface BreadcrumbItem {
  title: string;
  path?: string;
  icon?: React.ReactNode;
}

// 標籤項目
export interface TabItem {
  key: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  closable?: boolean;
}

// 模態框配置
export interface ModalConfig {
  title: string;
  content: React.ReactNode;
  width?: number | string;
  footer?: React.ReactNode;
  closable?: boolean;
  maskClosable?: boolean;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
}

// 通知配置
export interface NotificationConfig {
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
  duration?: number;
  placement?: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
}

// 檔案上傳
export interface FileUpload {
  file: File;
  progress: number;
  status: 'uploading' | 'done' | 'error' | 'removed';
  response?: any;
  error?: string;
}

// 檔案資訊
export interface FileInfo {
  uid: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  thumbUrl?: string;
  status: 'uploading' | 'done' | 'error' | 'removed';
}

// 圖表資料點
export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
  extra?: Record<string, any>;
}

// 統計卡片
export interface StatCard {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: {
    direction: 'up' | 'down' | 'stable';
    value: number;
    period: string;
  };
  color?: string;
}

// 篩選項目
export interface FilterItem<T = any> {
  key: string;
  label: string;
  type: 'checkbox' | 'radio' | 'select' | 'range' | 'date';
  options?: Option<T>[];
  value?: T;
  multiple?: boolean;
}

// 排序項目
export interface SortItem {
  key: string;
  label: string;
  order: 'asc' | 'desc';
}

// 搜尋配置
export interface SearchConfig {
  placeholder: string;
  showSuggestions: boolean;
  showHistory: boolean;
  maxSuggestions: number;
  debounceTime: number;
}

// 主題配置
export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  borderRadius: number;
  spacing: Record<string, number>;
  breakpoints: Record<string, number>;
}

// 響應式斷點
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

// 設備類型
export type DeviceType = 'mobile' | 'tablet' | 'desktop';

// 地理位置
export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  altitudeAccuracy?: number;
  heading?: number;
  speed?: number;
}

// 時間範圍
export interface TimeRange {
  start: Date;
  end: Date;
}

// 版本資訊
export interface VersionInfo {
  version: string;
  buildDate: string;
  commitHash?: string;
  environment: 'development' | 'staging' | 'production';
}

// 功能標誌
export interface FeatureFlag {
  name: string;
  enabled: boolean;
  description?: string;
  rolloutPercentage?: number;
  conditions?: Record<string, any>;
}

// 實用工具類型
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type WithId<T> = T & { id: string };

export type WithTimestamps<T> = T & {
  createdAt: string;
  updatedAt: string;
};

export type Nullable<T> = T | null;

export type Maybe<T> = T | undefined;

export type ValueOf<T> = T[keyof T];

export type KeyOf<T> = keyof T;

export type NonEmptyArray<T> = [T, ...T[]];

export type JSONValue = string | number | boolean | null | JSONObject | JSONArray;
export interface JSONObject {
  [key: string]: JSONValue;
}
export interface JSONArray extends Array<JSONValue> {}

// React 元件相關類型
export type ComponentSize = 'small' | 'middle' | 'large';

export type ComponentStatus = 'default' | 'success' | 'warning' | 'error';

export type ComponentVariant = 'outlined' | 'filled' | 'text';

export interface ComponentProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}