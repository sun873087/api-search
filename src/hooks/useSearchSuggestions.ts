import { useState, useEffect, useCallback, useRef } from 'react';
import { AutoCompleteOption } from '@/types';

interface UseSearchSuggestionsOptions {
  debounceTime?: number;
  maxSuggestions?: number;
  enableHistory?: boolean;
  enablePopular?: boolean;
}

export function useSearchSuggestions(options: UseSearchSuggestionsOptions = {}) {
  const {
    debounceTime = 300,
    maxSuggestions = 10,
    enableHistory = true,
    enablePopular = true,
  } = options;

  const [suggestions, setSuggestions] = useState<AutoCompleteOption[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [popular, setPopular] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>();

  // 模擬數據
  const mockAPIs: AutoCompleteOption[] = [
    { value: 'OpenAI GPT API', label: 'OpenAI GPT API', type: 'api', description: 'AI 文本生成 API', icon: '🤖' },
    { value: 'Stripe Payment API', label: 'Stripe Payment API', type: 'api', description: '在線支付處理', icon: '💳' },
    { value: 'Google Maps API', label: 'Google Maps API', type: 'api', description: '地圖和位置服務', icon: '🗺️' },
    { value: 'Twitter API', label: 'Twitter API', type: 'api', description: '社交媒體整合', icon: '🐦' },
    { value: 'AWS S3 API', label: 'AWS S3 API', type: 'api', description: '雲端儲存服務', icon: '☁️' },
    { value: 'YouTube Data API', label: 'YouTube Data API', type: 'api', description: '影片數據和管理', icon: '🎥' },
    { value: 'GitHub API', label: 'GitHub API', type: 'api', description: '代碼庫管理', icon: '🐙' },
    { value: 'Slack API', label: 'Slack API', type: 'api', description: '團隊協作工具', icon: '💬' },
    { value: 'SendGrid Email API', label: 'SendGrid Email API', type: 'api', description: '電子郵件服務', icon: '📧' },
    { value: 'Twilio SMS API', label: 'Twilio SMS API', type: 'api', description: '短信發送服務', icon: '📱' },
  ];

  const mockCategories: AutoCompleteOption[] = [
    { value: 'AI/ML APIs', label: 'AI/ML APIs', type: 'category', description: '人工智慧和機器學習' },
    { value: 'Payment APIs', label: 'Payment APIs', type: 'category', description: '支付處理服務' },
    { value: 'Social Media APIs', label: 'Social Media APIs', type: 'category', description: '社交媒體整合' },
    { value: 'Cloud Storage APIs', label: 'Cloud Storage APIs', type: 'category', description: '雲端儲存服務' },
    { value: 'Communication APIs', label: 'Communication APIs', type: 'category', description: '通訊服務' },
    { value: 'Location APIs', label: 'Location APIs', type: 'category', description: '地理位置服務' },
    { value: 'Analytics APIs', label: 'Analytics APIs', type: 'category', description: '數據分析服務' },
    { value: 'Media APIs', label: 'Media APIs', type: 'category', description: '媒體處理服務' },
  ];

  const mockTags: AutoCompleteOption[] = [
    { value: 'Authentication', label: 'Authentication', type: 'tag', description: '身份驗證相關' },
    { value: 'REST API', label: 'REST API', type: 'tag', description: 'RESTful 架構' },
    { value: 'OAuth 2.0', label: 'OAuth 2.0', type: 'tag', description: '授權協議' },
    { value: 'GraphQL', label: 'GraphQL', type: 'tag', description: '查詢語言' },
    { value: 'WebSocket', label: 'WebSocket', type: 'tag', description: '即時通訊' },
    { value: 'JSON API', label: 'JSON API', type: 'tag', description: 'JSON 格式' },
    { value: 'Rate Limiting', label: 'Rate Limiting', type: 'tag', description: '頻率限制' },
    { value: 'Webhooks', label: 'Webhooks', type: 'tag', description: '事件通知' },
  ];

  const allMockData = [...mockAPIs, ...mockCategories, ...mockTags];

  // 初始化數據
  useEffect(() => {
    if (enableHistory) {
      const storedHistory = localStorage.getItem('search-history');
      if (storedHistory) {
        try {
          setHistory(JSON.parse(storedHistory));
        } catch (error) {
          console.error('Failed to parse search history:', error);
        }
      }
    }

    if (enablePopular) {
      setPopular([
        'OpenAI API',
        'Payment processing',
        'Authentication service',
        'Cloud storage',
        'Social media API',
        'Real-time data',
        'File upload',
        'Email service',
      ]);
    }
  }, [enableHistory, enablePopular]);

  // 獲取搜尋建議
  const fetchSuggestions = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    setLoading(true);

    // 清除之前的定時器
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // 設置新的防抖定時器
    debounceTimer.current = setTimeout(() => {
      try {
        // 模擬 API 調用
        const filtered = allMockData
          .filter(item => {
            const searchTerm = query.toLowerCase();
            return (
              item.value.toLowerCase().includes(searchTerm) ||
              item.label.toLowerCase().includes(searchTerm) ||
              item.description?.toLowerCase().includes(searchTerm)
            );
          })
          .slice(0, maxSuggestions);

        setSuggestions(filtered);
      } catch (error) {
        console.error('Failed to fetch suggestions:', error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, debounceTime);
  }, [debounceTime, maxSuggestions]);

  // 添加到搜尋歷史
  const addToHistory = useCallback((searchTerm: string) => {
    if (!enableHistory || !searchTerm.trim()) return;

    const trimmed = searchTerm.trim();
    setHistory(prev => {
      const newHistory = [trimmed, ...prev.filter(item => item !== trimmed)].slice(0, 10);
      
      // 保存到 localStorage
      try {
        localStorage.setItem('search-history', JSON.stringify(newHistory));
      } catch (error) {
        console.error('Failed to save search history:', error);
      }
      
      return newHistory;
    });
  }, [enableHistory]);

  // 清除搜尋歷史
  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem('search-history');
    } catch (error) {
      console.error('Failed to clear search history:', error);
    }
  }, []);

  // 移除單個歷史項目
  const removeFromHistory = useCallback((item: string) => {
    setHistory(prev => {
      const newHistory = prev.filter(historyItem => historyItem !== item);
      try {
        localStorage.setItem('search-history', JSON.stringify(newHistory));
      } catch (error) {
        console.error('Failed to update search history:', error);
      }
      return newHistory;
    });
  }, []);

  // 獲取自動完成選項
  const getAutoCompleteOptions = useCallback((query: string): AutoCompleteOption[] => {
    const options: AutoCompleteOption[] = [];

    // 如果有查詢，添加建議
    if (query.trim() && suggestions.length > 0) {
      options.push(...suggestions);
    }

    // 如果沒有查詢或查詢結果少，添加歷史記錄
    if (enableHistory && history.length > 0 && (!query.trim() || suggestions.length < 3)) {
      if (options.length > 0) {
        options.push({ 
          value: '__divider_history__', 
          label: '', 
          type: 'divider',
          description: '搜尋歷史'
        });
      }
      
      history.slice(0, 5).forEach(item => {
        options.push({
          value: item,
          label: item,
          type: 'history',
          description: '歷史搜尋'
        });
      });
    }

    // 如果沒有查詢，添加熱門搜尋
    if (enablePopular && popular.length > 0 && !query.trim()) {
      if (options.length > 0) {
        options.push({ 
          value: '__divider_popular__', 
          label: '', 
          type: 'divider',
          description: '熱門搜尋'
        });
      }
      
      popular.slice(0, 5).forEach(item => {
        options.push({
          value: item,
          label: item,
          type: 'popular',
          description: '熱門搜尋'
        });
      });
    }

    return options;
  }, [suggestions, history, popular, enableHistory, enablePopular]);

  // 清理定時器
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  return {
    suggestions,
    history,
    popular,
    loading,
    fetchSuggestions,
    getAutoCompleteOptions,
    addToHistory,
    clearHistory,
    removeFromHistory,
  };
}