import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '@/constants';

// 基礎 API slice 配置
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      // 在這裡可以添加認證 token 等
      headers.set('Content-Type', 'application/json');
      
      // 如果有 token，可以這樣添加
      // const token = (getState() as RootState).auth.token;
      // if (token) {
      //   headers.set('authorization', `Bearer ${token}`);
      // }
      
      return headers;
    },
  }),
  tagTypes: [
    'API',           // API 相關
    'Search',        // 搜尋相關
    'Category',      // 分類相關
    'User',          // 使用者相關
  ],
  endpoints: () => ({}), // 具體的 endpoints 將在各自的 API slice 中定義
});

// 導出基礎 hooks（雖然這個基礎 slice 沒有 endpoints，但保持一致性）
export const {} = apiSlice;