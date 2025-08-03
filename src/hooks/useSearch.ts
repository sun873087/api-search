import { useState, useCallback, useEffect } from 'react';
import { SearchQuery, SearchResults, SearchFilters, SortOptions, PaginationOptions } from '@/types';
import { SearchService } from '@/services/searchService';

interface UseSearchOptions {
  initialKeyword?: string;
  defaultPageSize?: number;
  debounceTime?: number;
}

export function useSearch(options: UseSearchOptions = {}) {
  const {
    initialKeyword = '',
    defaultPageSize = 20,
    debounceTime = 300,
  } = options;

  // 搜尋狀態
  const [keyword, setKeyword] = useState(initialKeyword);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 篩選器狀態
  const [filters, setFilters] = useState<SearchFilters>({
    categories: [],
    protocols: [],
    authTypes: [],
    status: [],
    rating: { min: 0, max: 5 },
    pricing: [],
    tags: [],
    provider: [],
  });

  // 排序狀態
  const [sort, setSort] = useState<SortOptions>({
    field: 'relevance',
    order: 'desc',
  });

  // 分頁狀態
  const [pagination, setPagination] = useState<PaginationOptions>({
    page: 1,
    pageSize: defaultPageSize,
  });

  // 移除自動 debounce 搜尋，改為完全手動控制

  // 執行搜尋
  const executeSearch = useCallback(async (searchQuery: SearchQuery) => {
    setLoading(true);
    setError(null);

    try {
      console.log('Executing search with query:', searchQuery);
      
      // 使用 SearchService 執行搜尋
      const results = await SearchService.searchAPIs(searchQuery);
      setResults(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : '搜尋失敗');
    } finally {
      setLoading(false);
    }
  }, []);

  // 當篩選器、排序或分頁變化時執行搜尋（但不包括關鍵字變化）
  // 只有在已有搜尋結果時才重新搜尋
  useEffect(() => {
    if (keyword.trim() && results !== null) {
      const query: SearchQuery = {
        keyword: keyword,
        filters,
        sort,
        pagination,
      };
      executeSearch(query);
    }
  }, [filters, sort, pagination]);
  
  // 當關鍵字為空時清空結果和重置 loading
  useEffect(() => {
    if (!keyword.trim()) {
      setResults(null);
      setLoading(false);
      setError(null);
    }
  }, [keyword]);

  // 更新關鍵字
  const updateKeyword = useCallback((newKeyword: string) => {
    setKeyword(newKeyword);
    // 重置分頁
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  // 更新篩選器
  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    // 重置分頁
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  // 更新排序
  const updateSort = useCallback((newSort: Partial<SortOptions>) => {
    setSort(prev => ({ ...prev, ...newSort }));
    // 重置分頁
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  // 更新分頁
  const updatePagination = useCallback((newPagination: Partial<PaginationOptions>) => {
    setPagination(prev => ({ ...prev, ...newPagination }));
  }, []);

  // 重置所有篩選條件
  const resetFilters = useCallback(() => {
    setFilters({
      categories: [],
      protocols: [],
      authTypes: [],
      status: [],
      rating: { min: 0, max: 5 },
      pricing: [],
      tags: [],
      provider: [],
    });
    setSort({ field: 'relevance', order: 'desc' });
    setPagination({ page: 1, pageSize: defaultPageSize });
  }, [defaultPageSize]);

  // 手動執行搜尋
  const search = useCallback((searchKeyword?: string) => {
    const queryKeyword = searchKeyword ?? keyword;
    if (queryKeyword.trim()) {
      const query: SearchQuery = {
        keyword: queryKeyword,
        filters,
        sort,
        pagination,
      };
      executeSearch(query);
    } else {
      // 空搜尋時清空結果
      setResults(null);
    }
  }, [keyword, filters, sort, pagination, executeSearch]);

  return {
    // 狀態
    keyword,
    loading,
    results,
    error,
    filters,
    sort,
    pagination,
    
    // 動作
    updateKeyword,
    updateFilters,
    updateSort,
    updatePagination,
    resetFilters,
    search,
    
    // 計算屬性
    hasResults: results !== null,
    totalResults: results?.total || 0,
    currentPage: pagination.page,
    totalPages: results?.totalPages || 0,
    searchTime: results?.searchTime || 0,
  };
}