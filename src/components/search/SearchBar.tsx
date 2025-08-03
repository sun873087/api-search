import React, { useState, useEffect, useRef } from 'react';
import { Input, AutoComplete, Space, Tag, Divider } from 'antd';
import { SearchOutlined, ClockCircleOutlined, FireOutlined, TagOutlined, ApiOutlined } from '@ant-design/icons';
import { AutoCompleteOption } from '@/types';

const { Search } = Input;

interface SearchBarProps {
  value?: string;
  placeholder?: string;
  size?: 'small' | 'middle' | 'large';
  loading?: boolean;
  showSuggestions?: boolean;
  showHistory?: boolean;
  maxSuggestions?: number;
  style?: React.CSSProperties;
  className?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

function SearchBar({
  value = '',
  placeholder = '搜尋 API 名稱、描述或分類...',
  size = 'large',
  loading = false,
  showSuggestions = true,
  showHistory = true,
  maxSuggestions = 10,
  style,
  className,
  onSearch,
  onChange,
  onFocus,
  onBlur,
}: SearchBarProps) {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<AutoCompleteOption[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>();

  // 模擬搜尋建議數據
  const mockSuggestions: AutoCompleteOption[] = [
    { value: 'OpenAI GPT API', label: 'OpenAI GPT API', type: 'api', description: 'AI 文本生成 API' },
    { value: 'Stripe Payment API', label: 'Stripe Payment API', type: 'api', description: '在線支付處理' },
    { value: 'Google Maps API', label: 'Google Maps API', type: 'api', description: '地圖和位置服務' },
    { value: 'Twitter API', label: 'Twitter API', type: 'api', description: '社交媒體整合' },
    { value: 'AWS S3 API', label: 'AWS S3 API', type: 'api', description: '雲端儲存服務' },
    { value: 'AI/ML APIs', label: 'AI/ML APIs', type: 'category', description: '人工智慧和機器學習' },
    { value: 'Payment APIs', label: 'Payment APIs', type: 'category', description: '支付處理服務' },
    { value: 'Authentication', label: 'Authentication', type: 'tag', description: '身份驗證相關' },
    { value: 'REST API', label: 'REST API', type: 'tag', description: 'RESTful 架構' },
    { value: 'OAuth 2.0', label: 'OAuth 2.0', type: 'tag', description: '授權協議' },
  ];

  // 模擬搜尋歷史
  const mockHistory = [
    'OpenAI API',
    'Payment processing',
    'Authentication service',
    'Cloud storage',
    'Social media API',
  ];

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    if (showHistory) {
      setSearchHistory(mockHistory);
    }
  }, [showHistory]);

  // 防抖搜尋建議
  const fetchSuggestions = (searchText: string) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      if (searchText.trim()) {
        const filtered = mockSuggestions
          .filter(item => 
            item.value.toLowerCase().includes(searchText.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchText.toLowerCase())
          )
          .slice(0, maxSuggestions);
        setSuggestions(filtered);
      } else {
        setSuggestions([]);
      }
    }, 300);
  };

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
    onChange?.(newValue);
    
    if (showSuggestions) {
      fetchSuggestions(newValue);
    }
  };

  const handleSearch = (searchValue: string) => {
    const trimmedValue = searchValue.trim();
    if (trimmedValue) {
      // 添加到搜尋歷史
      if (showHistory && !searchHistory.includes(trimmedValue)) {
        setSearchHistory(prev => [trimmedValue, ...prev.slice(0, 4)]);
      }
      onSearch?.(trimmedValue);
      setShowDropdown(false);
    }
  };

  const handleSelect = (selectedValue: string) => {
    setInputValue(selectedValue);
    handleSearch(selectedValue);
  };

  const handleFocus = () => {
    setShowDropdown(true);
    onFocus?.();
  };

  const handleBlur = () => {
    // 延遲隱藏下拉框，讓用戶有時間點擊選項
    setTimeout(() => {
      setShowDropdown(false);
    }, 200);
    onBlur?.();
  };

  const getIconByType = (type: string) => {
    switch (type) {
      case 'api':
        return <ApiOutlined style={{ color: '#1890ff' }} />;
      case 'category':
        return <TagOutlined style={{ color: '#52c41a' }} />;
      case 'tag':
        return <TagOutlined style={{ color: '#faad14' }} />;
      default:
        return <SearchOutlined style={{ color: '#999' }} />;
    }
  };

  // 渲染搜尋建議選項
  const renderSuggestionOption = (option: AutoCompleteOption) => ({
    value: option.value,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0' }}>
        {getIconByType(option.type)}
        <div style={{ marginLeft: '12px', flex: 1 }}>
          <div style={{ fontWeight: '500', color: '#262626' }}>
            {option.label}
          </div>
          {option.description && (
            <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
              {option.description}
            </div>
          )}
        </div>
        <Tag 
          color={
            option.type === 'api' ? 'blue' :
            option.type === 'category' ? 'green' :
            option.type === 'tag' ? 'orange' : 'default'
          }
          style={{ marginLeft: '8px' }}
        >
          {option.type === 'api' ? 'API' :
           option.type === 'category' ? '分類' :
           option.type === 'tag' ? '標籤' : '其他'}
        </Tag>
      </div>
    ),
  });

  // 渲染搜尋歷史選項
  const renderHistoryOptions = () => {
    if (!showHistory || !searchHistory.length || inputValue.trim()) {
      return [];
    }

    return [
      {
        value: 'history-header',
        label: (
          <div style={{ padding: '8px 0', color: '#999', fontSize: '12px', fontWeight: '500' }}>
            <ClockCircleOutlined style={{ marginRight: '6px' }} />
            最近搜尋
          </div>
        ),
        disabled: true,
      },
      ...searchHistory.map(item => ({
        value: item,
        label: (
          <div style={{ display: 'flex', alignItems: 'center', padding: '6px 0' }}>
            <ClockCircleOutlined style={{ color: '#999', marginRight: '12px' }} />
            <span style={{ color: '#595959' }}>{item}</span>
          </div>
        ),
      })),
    ];
  };

  // 渲染熱門搜尋選項
  const renderPopularOptions = () => {
    if (inputValue.trim()) return [];

    const popularSearches = [
      'AI/ML APIs',
      'Payment APIs',
      'Authentication',
      'Cloud Storage',
      'Social Media',
    ];

    return [
      {
        value: 'popular-header',
        label: (
          <div style={{ padding: '8px 0', color: '#999', fontSize: '12px', fontWeight: '500' }}>
            <FireOutlined style={{ marginRight: '6px' }} />
            熱門搜尋
          </div>
        ),
        disabled: true,
      },
      ...popularSearches.map(item => ({
        value: item,
        label: (
          <div style={{ display: 'flex', alignItems: 'center', padding: '6px 0' }}>
            <FireOutlined style={{ color: '#ff4d4f', marginRight: '12px' }} />
            <span style={{ color: '#595959' }}>{item}</span>
          </div>
        ),
      })),
    ];
  };

  // 組合所有選項
  const getAllOptions = () => {
    const suggestionOptions = suggestions.map(renderSuggestionOption);
    const historyOptions = renderHistoryOptions();
    const popularOptions = renderPopularOptions();

    const options = [];
    
    if (suggestionOptions.length > 0) {
      options.push(...suggestionOptions);
    }
    
    if (historyOptions.length > 1) {
      if (options.length > 0) {
        options.push({ value: 'divider-1', label: <Divider style={{ margin: '4px 0' }} />, disabled: true });
      }
      options.push(...historyOptions);
    }
    
    if (popularOptions.length > 1) {
      if (options.length > 0) {
        options.push({ value: 'divider-2', label: <Divider style={{ margin: '4px 0' }} />, disabled: true });
      }
      options.push(...popularOptions);
    }

    return options;
  };

  return (
    <AutoComplete
      value={inputValue}
      options={showDropdown ? getAllOptions() : []}
      onSelect={handleSelect}
      onSearch={handleInputChange}
      open={showDropdown && getAllOptions().length > 0}
      className={className}
      style={style}
      dropdownStyle={{
        maxHeight: '400px',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
      }}
    >
      <Search
        placeholder={placeholder}
        size={size}
        loading={loading}
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
        onSearch={handleSearch}
        onFocus={handleFocus}
        onBlur={handleBlur}
        enterButton={
          <Space>
            <SearchOutlined />
            搜尋
          </Space>
        }
        style={{
          borderRadius: size === 'large' ? '50px' : '25px',
          overflow: 'hidden',
        }}
      />
    </AutoComplete>
  );
}

export default SearchBar;