import { apiSlice } from './apiSlice';

// 搜尋相關的 API endpoints
export const searchApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    // 搜尋 APIs
    searchAPIs: builder.query<any, any>({
      query: params => ({
        url: '/apis/search',
        method: 'GET',
        params,
      }),
      providesTags: ['Search'],
    }),
    
    // 獲取搜尋建議
    getSearchSuggestions: builder.query<any, string>({
      query: query => ({
        url: '/search/suggestions',
        method: 'GET',
        params: { q: query },
      }),
      providesTags: ['Search'],
    }),
    
    // 獲取熱門搜尋
    getPopularSearches: builder.query<any, void>({
      query: () => '/search/popular',
      providesTags: ['Search'],
    }),
    
    // 獲取分類列表
    getCategories: builder.query<any, void>({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
  }),
});

// 導出自動生成的 hooks
export const {
  useSearchAPIsQuery,
  useLazySearchAPIsQuery,
  useGetSearchSuggestionsQuery,
  useLazyGetSearchSuggestionsQuery,
  useGetPopularSearchesQuery,
  useGetCategoriesQuery,
} = searchApi;