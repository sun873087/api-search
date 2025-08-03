import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  // 載入狀態
  isLoading: boolean;
  
  // 側邊欄狀態
  sidebarCollapsed: boolean;
  
  // 語言設置
  language: 'zh-TW' | 'zh-CN' | 'en-US';
  
  // 錯誤狀態
  error: string | null;
  
  // 通知訊息
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
  }>;
  
  // 搜尋相關 UI 狀態
  searchFiltersVisible: boolean;
  searchQuery: string;
  searchHistory: string[];
}

const initialState: UiState = {
  isLoading: false,
  sidebarCollapsed: false,
  language: 'zh-TW',
  error: null,
  notifications: [],
  searchFiltersVisible: false,
  searchQuery: '',
  searchHistory: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // 設置載入狀態
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    // 切換側邊欄
    toggleSidebar: state => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    
    // 設置語言
    setLanguage: (state, action: PayloadAction<'zh-TW' | 'zh-CN' | 'en-US'>) => {
      state.language = action.payload;
    },
    
    // 設置錯誤
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    // 清除錯誤
    clearError: state => {
      state.error = null;
    },
    
    // 添加通知
    addNotification: (state, action: PayloadAction<Omit<UiState['notifications'][0], 'id'>>) => {
      const notification = {
        ...action.payload,
        id: `notification-${Date.now()}-${Math.random()}`,
      };
      state.notifications.push(notification);
    },
    
    // 移除通知
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
    
    // 清除所有通知
    clearNotifications: state => {
      state.notifications = [];
    },
    
    // 切換搜尋篩選器可見性
    toggleSearchFilters: state => {
      state.searchFiltersVisible = !state.searchFiltersVisible;
    },
    
    // 設置搜尋查詢
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    
    // 添加搜尋歷史
    addSearchHistory: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim();
      if (query && !state.searchHistory.includes(query)) {
        state.searchHistory.unshift(query);
        // 保持最多 10 個搜尋歷史
        if (state.searchHistory.length > 10) {
          state.searchHistory = state.searchHistory.slice(0, 10);
        }
      }
    },
    
    // 清除搜尋歷史
    clearSearchHistory: state => {
      state.searchHistory = [];
    },
  },
});

export const {
  setLoading,
  toggleSidebar,
  setLanguage,
  setError,
  clearError,
  addNotification,
  removeNotification,
  clearNotifications,
  toggleSearchFilters,
  setSearchQuery,
  addSearchHistory,
  clearSearchHistory,
} = uiSlice.actions;

export default uiSlice.reducer;