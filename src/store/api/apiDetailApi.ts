import { apiSlice } from './apiSlice';

// API 詳情相關的 endpoints
export const apiDetailApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    // 獲取 API 詳情
    getAPIDetail: builder.query<any, string>({
      query: id => `/apis/${id}`,
      providesTags: (result, error, id) => [{ type: 'API', id }],
    }),
    
    // 獲取 API 文檔
    getAPIDocumentation: builder.query<any, string>({
      query: id => `/apis/${id}/documentation`,
      providesTags: (result, error, id) => [{ type: 'API', id: `${id}-docs` }],
    }),
    
    // 獲取 API 範例
    getAPIExamples: builder.query<any, string>({
      query: id => `/apis/${id}/examples`,
      providesTags: (result, error, id) => [{ type: 'API', id: `${id}-examples` }],
    }),
    
    // 測試 API 端點
    testAPIEndpoint: builder.mutation<any, any>({
      query: ({ apiId, endpoint, method, params, headers, body }) => ({
        url: `/apis/${apiId}/test`,
        method: 'POST',
        body: {
          endpoint,
          method,
          params,
          headers,
          body,
        },
      }),
    }),
    
    // 收藏/取消收藏 API
    toggleAPIFavorite: builder.mutation<any, { apiId: string; isFavorite: boolean }>({
      query: ({ apiId, isFavorite }) => ({
        url: `/apis/${apiId}/favorite`,
        method: isFavorite ? 'DELETE' : 'POST',
      }),
      invalidatesTags: (result, error, { apiId }) => [{ type: 'API', id: apiId }],
    }),
    
    // 為 API 評分
    rateAPI: builder.mutation<any, { apiId: string; rating: number }>({
      query: ({ apiId, rating }) => ({
        url: `/apis/${apiId}/rating`,
        method: 'POST',
        body: { rating },
      }),
      invalidatesTags: (result, error, { apiId }) => [{ type: 'API', id: apiId }],
    }),
  }),
});

// 導出自動生成的 hooks
export const {
  useGetAPIDetailQuery,
  useGetAPIDocumentationQuery,
  useGetAPIExamplesQuery,
  useTestAPIEndpointMutation,
  useToggleAPIFavoriteMutation,
  useRateAPIMutation,
} = apiDetailApi;