import React, { useState, useEffect } from 'react';
import { Input, AutoComplete, Space, Tag, Button, Dropdown } from 'antd';
import { 
  SearchOutlined, 
  ClockCircleOutlined, 
  FireOutlined, 
  TagOutlined, 
  ApiOutlined,
  DeleteOutlined,
  FilterOutlined,
  HistoryOutlined
} from '@ant-design/icons';
import { useSearchSuggestions } from '@/hooks/useSearchSuggestions';
import { AutoCompleteOption } from '@/types';

const { Search } = Input;

interface AdvancedSearchBarProps {
  value?: string;
  placeholder?: string;
  size?: 'small' | 'middle' | 'large';
  loading?: boolean;
  style?: React.CSSProperties;
  className?: string;
  showFilters?: boolean;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

function AdvancedSearchBar({
  value = '',
  placeholder = '搜尋 API 名稱、描述或分類...',
  size = 'large',
  loading = false,
  style,
  className,
  showFilters = true,
  onSearch,
  onChange,
  onFocus,
  onBlur,
}: AdvancedSearchBarProps) {
  const [inputValue, setInputValue] = useState(value);
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    suggestions,
    history,
    loading: suggestionsLoading,
    fetchSuggestions,
    getAutoCompleteOptions,
    addToHistory,
    clearHistory,
    removeFromHistory,
  } = useSearchSuggestions({
    maxSuggestions: 8,
    debounceTime: 300,
  });

  useEffect(() => {
    // 只在 prop value 真正改變時才更新，避免游標跳動
    if (value !== inputValue) {
      setInputValue(value);
    }
  }, [value, inputValue]);

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
    onChange?.(newValue);
    fetchSuggestions(newValue);
  };

  const handleSearch = (searchValue: string) => {
    const trimmedValue = searchValue.trim();
    if (trimmedValue) {
      addToHistory(trimmedValue);
      onSearch?.(trimmedValue);
      setShowDropdown(false);
    }
  };

  const handleSelect = (selectedValue: string, option: any) => {
    // 忽略分隔符選項
    if (selectedValue.startsWith('__divider_')) return;
    
    setInputValue(selectedValue);
    handleSearch(selectedValue);
  };

  const handleFocus = () => {
    setShowDropdown(true);
    if (!inputValue.trim()) {
      fetchSuggestions(''); // 獲取歷史和熱門搜尋
    }
    onFocus?.();
  };

  const handleBlur = () => {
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
      case 'history':
        return <ClockCircleOutlined style={{ color: '#999' }} />;
      case 'popular':
        return <FireOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <SearchOutlined style={{ color: '#999' }} />;
    }
  };

  const renderOption = (option: AutoCompleteOption) => {
    // 分隔符
    if (option.type === 'divider') {
      return {
        value: option.value,
        label: (
          <div style={{ 
            padding: '8px 12px', 
            borderBottom: '1px solid #f0f0f0',
            background: '#fafafa',
            margin: '0 -12px',
            color: '#999',
            fontSize: '12px',
            fontWeight: '500'
          }}>
            {option.description}
          </div>
        ),
        disabled: true,
      };
    }

    return {
      value: option.value,
      label: (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          padding: '8px 0',
          cursor: 'pointer'
        }}>
          <div style={{ marginRight: '12px', fontSize: '16px' }}>
            {option.icon ? option.icon : getIconByType(option.type)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ 
              fontWeight: option.type === 'api' ? '500' : '400', 
              color: '#262626',
              fontSize: '14px'
            }}>
              {option.label}
            </div>
            {option.description && option.type !== 'history' && option.type !== 'popular' && (
              <div style={{ 
                fontSize: '12px', 
                color: '#999', 
                marginTop: '2px'
              }}>
                {option.description}
              </div>
            )}
          </div>
          <div style={{ marginLeft: '8px' }}>
            {option.type === 'history' && (
              <Button
                type="text"
                size="small"
                icon={<DeleteOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromHistory(option.value);
                }}
                style={{ opacity: 0.5 }}
              />
            )}
            <Tag 
              color={
                option.type === 'api' ? 'blue' :
                option.type === 'category' ? 'green' :
                option.type === 'tag' ? 'orange' :
                option.type === 'history' ? 'default' :
                option.type === 'popular' ? 'red' : 'default'
              }
            >
              {option.type === 'api' ? 'API' :
               option.type === 'category' ? '分類' :
               option.type === 'tag' ? '標籤' :
               option.type === 'history' ? '歷史' :
               option.type === 'popular' ? '熱門' : '其他'}
            </Tag>
          </div>
        </div>
      ),
    };
  };

  // 歷史記錄下拉選單
  const historyMenuItems = [
    {
      key: 'clear',
      icon: <DeleteOutlined />,
      label: '清除搜尋歷史',
      onClick: clearHistory,
    },
  ];

  const options = getAutoCompleteOptions(inputValue).map(renderOption);

  return (
    <div style={{ position: 'relative', ...style }} className={className}>
      <AutoComplete
        value={inputValue}
        options={options}
        onSelect={handleSelect}
        onChange={handleInputChange}
        open={showDropdown && options.length > 0}
        dropdownStyle={{
          maxHeight: '400px',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          overflow: 'hidden',
        }}
        style={{ width: '100%' }}
      >
        <Input
          placeholder={placeholder}
          size={size}
          value={inputValue}
          onChange={(e) => {
            e.stopPropagation();
            handleInputChange(e.target.value);
          }}
          onPressEnter={(e) => {
            e.preventDefault();
            handleSearch(inputValue);
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          suffix={
            <Button
              type="primary"
              size={size === 'large' ? 'middle' : 'small'}
              icon={<SearchOutlined />}
              onClick={() => handleSearch(inputValue)}
              loading={loading || suggestionsLoading}
              style={{
                borderRadius: '20px',
                border: 'none',
                boxShadow: 'none'
              }}
            >
              搜尋
            </Button>
          }
          prefix={showFilters && (
            <Space>
              <FilterOutlined style={{ color: '#999' }} />
              {history.length > 0 && (
                <Dropdown
                  menu={{ items: historyMenuItems }}
                  trigger={['click']}
                  placement="bottomLeft"
                >
                  <Button 
                    type="text" 
                    size="small"
                    icon={<HistoryOutlined />}
                    title="搜尋歷史"
                  />
                </Dropdown>
              )}
            </Space>
          )}
          style={{
            borderRadius: size === 'large' ? '50px' : '25px',
            overflow: 'hidden',
          }}
        />
      </AutoComplete>

      {/* 搜尋建議數量提示 */}
      {showDropdown && inputValue.trim() && suggestions.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: '0',
          zIndex: 1001,
          background: '#fff',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          color: '#999',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          marginTop: '4px',
        }}>
          找到 {suggestions.length} 個建議
        </div>
      )}
    </div>
  );
}

export default AdvancedSearchBar;