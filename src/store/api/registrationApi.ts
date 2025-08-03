import { apiSlice } from './apiSlice';

// API 註冊相關的 endpoints
export const registrationApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    // 註冊新 API
    registerAPI: builder.mutation<any, any>({
      query: apiData => ({
        url: '/apis',
        method: 'POST',
        body: apiData,
      }),
      invalidatesTags: ['API', 'Search'],
    }),
    
    // 上傳 OpenAPI/Swagger 文件
    uploadAPISpec: builder.mutation<any, FormData>({
      query: formData => ({
        url: '/apis/upload-spec',
        method: 'POST',
        body: formData,
      }),
    }),
    
    // 解析 OpenAPI/Swagger 文件
    parseAPISpec: builder.mutation<any, { fileContent: string; format: 'json' | 'yaml' }>({
      query: ({ fileContent, format }) => ({
        url: '/apis/parse-spec',
        method: 'POST',
        body: { fileContent, format },
      }),
    }),
    
    // 驗證 API 端點
    validateAPIEndpoint: builder.mutation<any, { url: string; method: string }>({
      query: ({ url, method }) => ({
        url: '/apis/validate-endpoint',
        method: 'POST',
        body: { url, method },
      }),
    }),
    
    // 獲取我的 APIs
    getMyAPIs: builder.query<any, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 20 } = {}) => ({
        url: '/apis/my-apis',
        params: { page, limit },
      }),
      providesTags: ['API'],
    }),
    
    // 更新 API 資訊
    updateAPI: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/apis/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'API', id },
        'Search',
      ],
    }),
    
    // 刪除 API
    deleteAPI: builder.mutation<any, string>({
      query: id => ({
        url: `/apis/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['API', 'Search'],
    }),
  }),
});

// 導出自動生成的 hooks
export const {
  useRegisterAPIMutation,
  useUploadAPISpecMutation,
  useParseAPISpecMutation,
  useValidateAPIEndpointMutation,
  useGetMyAPIsQuery,
  useUpdateAPIMutation,
  useDeleteAPIMutation,
} = registrationApi;