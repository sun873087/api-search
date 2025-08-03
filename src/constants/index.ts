// 常量定義統一導出文件

// API 相關常量
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// 應用程式常量
export const APP_TITLE = import.meta.env.VITE_APP_TITLE || 'API 搜尋介面';

// 路由常量
export const ROUTES = {
  HOME: '/',
  SEARCH: '/',
  API_DETAIL: '/api/:id',
  REGISTER: '/register',
} as const;

// 搜尋相關常量
export const SEARCH_DEBOUNCE_DELAY = 300;
export const SEARCH_SUGGESTIONS_LIMIT = 10;

// 分頁常量
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// UI 相關常量
export const BREAKPOINTS = {
  MOBILE: 767,
  TABLET: 1023,
  DESKTOP: 1439,
} as const;