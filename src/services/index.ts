// API 服務層統一導出文件
export { apiSlice } from '../store/api/apiSlice';

// 業務邏輯服務
export { SearchService } from './searchService';

// 搜尋相關 API
export {
  searchApi,
  useSearchAPIsQuery,
  useLazySearchAPIsQuery,
  useGetSearchSuggestionsQuery,
  useLazyGetSearchSuggestionsQuery,
  useGetPopularSearchesQuery,
  useGetCategoriesQuery,
} from '../store/api/searchApi';

// API 詳情相關 API
export {
  apiDetailApi,
  useGetAPIDetailQuery,
  useGetAPIDocumentationQuery,
  useGetAPIExamplesQuery,
  useTestAPIEndpointMutation,
  useToggleAPIFavoriteMutation,
  useRateAPIMutation,
} from '../store/api/apiDetailApi';

// API 註冊相關 API
export {
  registrationApi,
  useRegisterAPIMutation,
  useUploadAPISpecMutation,
  useParseAPISpecMutation,
  useValidateAPIEndpointMutation,
  useGetMyAPIsQuery,
  useUpdateAPIMutation,
  useDeleteAPIMutation,
} from '../store/api/registrationApi';