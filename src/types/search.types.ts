/**
 * 搜尋相關的類型定義
 */

import { APICategory, APIProtocol, AuthType, APIStatus } from './api.types';

// 搜尋查詢
export interface SearchQuery {
  keyword: string;
  filters: SearchFilters;
  sort: SortOptions;
  pagination: PaginationOptions;
}

// 搜尋篩選器
export interface SearchFilters {
  categories: APICategory[];
  protocols: APIProtocol[];
  authTypes: AuthType[];
  status: APIStatus[];
  rating: RatingRange;
  pricing: PricingFilter[];
  tags: string[];
  provider: string[];
}

// 評分範圍
export interface RatingRange {
  min: number;
  max: number;
}

// 定價篩選
export type PricingFilter = 'free' | 'freemium' | 'paid';

// 排序選項
export interface SortOptions {
  field: SortField;
  order: SortOrder;
}

export type SortField = 
  | 'relevance'
  | 'rating'
  | 'downloads'
  | 'favorites'
  | 'created'
  | 'updated'
  | 'name';

export type SortOrder = 'asc' | 'desc';

// 分頁選項
export interface PaginationOptions {
  page: number;
  pageSize: number;
}

// 搜尋結果
export interface SearchResults {
  items: SearchResultItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  facets: SearchFacets;
  suggestions: string[];
  searchTime: number;
}

// 搜尋結果項目
export interface SearchResultItem {
  id: string;
  name: string;
  version: string;
  shortDescription: string;
  category: APICategory;
  protocol: APIProtocol;
  auth: AuthType;
  rating: number;
  downloads: number;
  favorites: number;
  tags: string[];
  provider: {
    id: string;
    name: string;
    avatar?: string;
    verified: boolean;
  };
  pricing: {
    type: PricingFilter;
    free: boolean;
  };
  relevanceScore: number;
  highlightedFields: Record<string, string>;
}

// 搜尋面向
export interface SearchFacets {
  categories: FacetItem[];
  protocols: FacetItem[];
  authTypes: FacetItem[];
  status: FacetItem[];
  pricing: FacetItem[];
  providers: FacetItem[];
  tags: FacetItem[];
}

// 面向項目
export interface FacetItem {
  value: string;
  label: string;
  count: number;
  selected: boolean;
}

// 搜尋建議
export interface SearchSuggestion {
  text: string;
  type: 'api' | 'category' | 'provider' | 'tag';
  count: number;
}

// 搜尋歷史
export interface SearchHistory {
  id: string;
  keyword: string;
  filters: SearchFilters;
  timestamp: string;
  resultCount: number;
}

// 自動完成
export interface AutoCompleteOption {
  value: string;
  label: string;
  type: 'api' | 'category' | 'provider' | 'tag' | 'history' | 'popular' | 'divider';
  description?: string;
  icon?: string;
}

// 熱門搜尋
export interface PopularSearch {
  keyword: string;
  count: number;
  trend: 'up' | 'down' | 'stable';
}

// 搜尋統計
export interface SearchStats {
  totalAPIs: number;
  totalProviders: number;
  totalCategories: number;
  averageRating: number;
  mostPopularCategory: string;
  recentlyAdded: number;
}