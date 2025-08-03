/**
 * 類型定義統一導出
 */

// API 相關類型
export * from './api.types';

// 搜尋相關類型
export * from './search.types';

// 用戶相關類型
export * from './user.types';

// 通用類型
export * from './common.types';

// 重新導出常用類型的別名
export type {
  API,
  APICategory,
  APIProtocol,
  AuthType,
  APIStatus,
  APIEndpoint,
  APIParameter,
  APITestRequest,
  APITestResponse,
} from './api.types';

export type {
  SearchQuery,
  SearchFilters,
  SearchResults,
  SearchResultItem,
  SortOptions,
  PaginationOptions,
} from './search.types';

export type {
  User,
  UserRole,
  UserPreferences,
  UserProfile,
  UserFavorite,
  UserReview,
  UserActivity,
  UserNotification,
} from './user.types';

export type {
  APIResponse,
  PaginatedResponse,
  ErrorResponse,
  LoadingState,
  FormState,
  Option,
  MenuItem,
  ComponentProps,
} from './common.types';