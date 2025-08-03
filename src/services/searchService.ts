import { SearchQuery, SearchResults, SearchResultItem } from '@/types';
import mockAPIsData from '@/data/mockAPIs.json';

export class SearchService {
  /**
   * 模擬 API 調用延遲
   */
  private static async simulateApiDelay(ms: number = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * 模擬 fetch API 調用
   */
  private static async mockFetch(url: string, options?: RequestInit): Promise<any> {
    console.log(`Mock API Call: ${options?.method || 'GET'} ${url}`);
    
    await this.simulateApiDelay();
    
    // 模擬從 API 獲取的資料
    return {
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockAPIsData)
    };
  }

  /**
   * 執行搜尋 - 模擬真實 API 調用
   */
  static async searchAPIs(query: SearchQuery): Promise<SearchResults> {
    try {
      // 模擬 API 調用
      const response = await this.mockFetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(query)
      });

      if (!response.ok) {
        throw new Error(`API 調用失敗: ${response.status}`);
      }

      // 模擬從 API 獲取資料
      const apiData = await response.json();
      
      // 在 service 層處理業務邏輯（過濾、排序、分頁）
      let filteredAPIs = apiData.filter((api: any) => {
        // 關鍵字搜尋
        const keyword = query.keyword.toLowerCase();
        const matchesKeyword = !keyword || 
          api.name?.toLowerCase().includes(keyword) ||
          api.shortDescription?.toLowerCase().includes(keyword) ||
          api.tags?.some((tag: string) => tag.toLowerCase().includes(keyword));

        // 分類篩選
        const matchesCategory = query.filters.categories.length === 0 ||
          query.filters.categories.includes(api.category as any);

        // 協議篩選
        const matchesProtocol = query.filters.protocols.length === 0 ||
          query.filters.protocols.includes(api.protocol as any);

        // 評分篩選
        const matchesRating = (api.rating || 0) >= query.filters.rating.min &&
          (api.rating || 0) <= query.filters.rating.max;

        return matchesKeyword && matchesCategory && matchesProtocol && matchesRating;
      });

      // 排序邏輯
      filteredAPIs = this.sortSearchResults(filteredAPIs, query.sort);

      // 分頁邏輯
      const { paginatedItems, totalPages } = this.paginateResults(
        filteredAPIs, 
        query.pagination
      );

      // 轉換為搜尋結果格式
      const items: SearchResultItem[] = paginatedItems.map(api => ({
        id: api.id || '',
        name: api.name || '',
        version: '1.0.0',
        shortDescription: api.shortDescription || '',
        category: api.category as any,
        protocol: api.protocol as any,
        auth: api.auth as any,
        rating: api.rating || 0,
        downloads: api.downloads || 0,
        favorites: api.favorites || 0,
        tags: api.tags || [],
        provider: {
          id: api.provider?.id || 'unknown-provider',
          name: api.provider?.name || 'Unknown',
          verified: api.provider?.verified || false,
        },
        pricing: {
          type: api.pricing?.type as any || 'free',
          free: api.pricing?.type === 'free',
        },
        relevanceScore: 1.0,
        highlightedFields: {},
      }));
      
      const results: SearchResults = {
        items,
        total: filteredAPIs.length,
        page: query.pagination.page,
        pageSize: query.pagination.pageSize,
        totalPages,
        facets: {
          categories: [],
          protocols: [],
          authTypes: [],
          status: [],
          pricing: [],
          providers: [],
          tags: [],
        },
        suggestions: [],
        searchTime: 0.15,
      };

      return results;
    } catch (error) {
      console.error('搜尋 API 調用失敗:', error);
      throw new Error(error instanceof Error ? error.message : '搜尋服務暫時無法使用');
    }
  }

  /**
   * 排序搜尋結果
   */
  private static sortSearchResults(apis: any[], sort: SearchQuery['sort']) {
    const sorted = [...apis];
    
    if (sort.field === 'rating') {
      sorted.sort((a, b) => {
        const aRating = a.rating || 0;
        const bRating = b.rating || 0;
        return sort.order === 'desc' ? bRating - aRating : aRating - bRating;
      });
    } else if (sort.field === 'downloads') {
      sorted.sort((a, b) => {
        const aDownloads = a.downloads || 0;
        const bDownloads = b.downloads || 0;
        return sort.order === 'desc' ? bDownloads - aDownloads : aDownloads - bDownloads;
      });
    } else if (sort.field === 'favorites') {
      sorted.sort((a, b) => {
        const aFavorites = a.favorites || 0;
        const bFavorites = b.favorites || 0;
        return sort.order === 'desc' ? bFavorites - aFavorites : aFavorites - bFavorites;
      });
    } else if (sort.field === 'name') {
      sorted.sort((a, b) => {
        const aName = a.name || '';
        const bName = b.name || '';
        return sort.order === 'asc' 
          ? aName.localeCompare(bName)
          : bName.localeCompare(aName);
      });
    }
    // 'relevance' 或其他情況保持原順序
    
    return sorted;
  }

  /**
   * 分頁處理
   */
  private static paginateResults(apis: any[], pagination: SearchQuery['pagination']) {
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    const endIndex = startIndex + pagination.pageSize;
    const paginatedItems = apis.slice(startIndex, endIndex);
    const totalPages = Math.ceil(apis.length / pagination.pageSize);
    
    return { paginatedItems, totalPages };
  }

  /**
   * 獲取搜尋建議 - 模擬 API 調用
   */
  static async getSearchSuggestions(searchQuery: string): Promise<any[]> {
    try {
      const response = await this.mockFetch(`/api/search/suggestions?q=${encodeURIComponent(searchQuery)}`);
      
      if (!response.ok) {
        throw new Error(`API 調用失敗: ${response.status}`);
      }

      // 目前返回空陣列，由 useSearchSuggestions hook 處理
      return [];
    } catch (error) {
      console.error('搜尋建議 API 調用失敗:', error);
      return [];
    }
  }

  /**
   * 獲取熱門搜尋 - 模擬 API 調用
   */
  static async getPopularSearches(): Promise<string[]> {
    try {
      const response = await this.mockFetch('/api/search/popular');
      
      if (!response.ok) {
        throw new Error(`API 調用失敗: ${response.status}`);
      }

      // 模擬熱門搜尋資料
      return ['AI/ML APIs', 'Payment APIs', 'Authentication', 'Database APIs', 'Social Media'];
    } catch (error) {
      console.error('熱門搜尋 API 調用失敗:', error);
      return [];
    }
  }
}