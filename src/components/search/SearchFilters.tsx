import React from 'react';
import { Card, Checkbox, Radio, Slider, Select, Divider, Typography, Space, Button, Rate, InputNumber } from 'antd';
import { FilterOutlined, ClearOutlined } from '@ant-design/icons';
import { SearchFilters as SearchFiltersType, APICategory, APIProtocol, AuthType, APIStatus } from '@/types';

const { Title, Text } = Typography;
const { Group: CheckboxGroup } = Checkbox;
const { Group: RadioGroup } = Radio;

interface SearchFiltersProps {
  filters: SearchFiltersType;
  onFiltersChange: (filters: Partial<SearchFiltersType>) => void;
  onReset: () => void;
  loading?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

function SearchFilters({
  filters,
  onFiltersChange,
  onReset,
  loading = false,
  style,
  className,
}: SearchFiltersProps) {
  
  // 分類選項
  const categoryOptions = [
    { label: 'Web APIs', value: 'web' as APICategory },
    { label: 'AI/ML APIs', value: 'ai' as APICategory },
    { label: '支付 APIs', value: 'payment' as APICategory },
    { label: '資料庫 APIs', value: 'database' as APICategory },
    { label: '社交媒體', value: 'social' as APICategory },
    { label: '身份驗證', value: 'authentication' as APICategory },
    { label: '數據分析', value: 'analytics' as APICategory },
    { label: '通訊服務', value: 'communication' as APICategory },
    { label: '媒體處理', value: 'media' as APICategory },
    { label: '位置服務', value: 'location' as APICategory },
  ];

  // 協議選項
  const protocolOptions = [
    { label: 'REST', value: 'rest' as APIProtocol },
    { label: 'GraphQL', value: 'graphql' as APIProtocol },
    { label: 'gRPC', value: 'grpc' as APIProtocol },
    { label: 'WebSocket', value: 'websocket' as APIProtocol },
    { label: 'SOAP', value: 'soap' as APIProtocol },
  ];

  // 認證方式選項
  const authOptions = [
    { label: '無需認證', value: 'none' as AuthType },
    { label: 'API Key', value: 'apikey' as AuthType },
    { label: 'OAuth 2.0', value: 'oauth2' as AuthType },
    { label: 'JWT', value: 'jwt' as AuthType },
    { label: 'Basic Auth', value: 'basic' as AuthType },
    { label: 'Bearer Token', value: 'bearer' as AuthType },
  ];

  // 狀態選項
  const statusOptions = [
    { label: '正常運行', value: 'active' as APIStatus },
    { label: '測試版本', value: 'beta' as APIStatus },
    { label: '已棄用', value: 'deprecated' as APIStatus },
    { label: '維護中', value: 'maintenance' as APIStatus },
  ];

  // 定價選項
  const pricingOptions = [
    { label: '免費', value: 'free' },
    { label: '免費增值', value: 'freemium' },
    { label: '付費', value: 'paid' },
  ];

  const handleCategoryChange = (values: APICategory[]) => {
    onFiltersChange({ categories: values });
  };

  const handleProtocolChange = (values: APIProtocol[]) => {
    onFiltersChange({ protocols: values });
  };

  const handleAuthChange = (values: AuthType[]) => {
    onFiltersChange({ authTypes: values });
  };

  const handleStatusChange = (values: APIStatus[]) => {
    onFiltersChange({ status: values });
  };

  const handlePricingChange = (values: string[]) => {
    onFiltersChange({ pricing: values as any });
  };

  const handleRatingChange = (value: [number, number]) => {
    onFiltersChange({ 
      rating: { min: value[0], max: value[1] } 
    });
  };

  return (
    <div className={className} style={style}>
      <Card
        size="small"
        style={{
          borderRadius: '12px',
          border: 'none',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 標題區域 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          <Space>
            <FilterOutlined style={{ color: '#1890ff' }} />
            <Title level={5} style={{ margin: 0 }}>篩選器</Title>
          </Space>
          <Button
            type="text"
            size="small"
            icon={<ClearOutlined />}
            onClick={onReset}
            disabled={loading}
          >
            重置
          </Button>
        </div>

        {/* 分類篩選 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            分類
          </Text>
          <CheckboxGroup
            value={filters.categories}
            onChange={handleCategoryChange}
            disabled={loading}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              {categoryOptions.map(option => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Space>
          </CheckboxGroup>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {/* 協議類型 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            協議類型
          </Text>
          <CheckboxGroup
            value={filters.protocols}
            onChange={handleProtocolChange}
            disabled={loading}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              {protocolOptions.map(option => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Space>
          </CheckboxGroup>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {/* 認證方式 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            認證方式
          </Text>
          <CheckboxGroup
            value={filters.authTypes}
            onChange={handleAuthChange}
            disabled={loading}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              {authOptions.map(option => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Space>
          </CheckboxGroup>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {/* 評分範圍 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            最低評分
          </Text>
          <div style={{ padding: '8px 0' }}>
            <Slider
              range
              min={0}
              max={5}
              step={0.5}
              value={[filters.rating.min, filters.rating.max]}
              onChange={handleRatingChange}
              disabled={loading}
              marks={{
                0: '0',
                1: '1',
                2: '2',
                3: '3',
                4: '4',
                5: '5',
              }}
              tooltip={{
                formatter: (value) => `${value} 星`
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
            <Text type="secondary">
              {filters.rating.min} 星 - {filters.rating.max} 星
            </Text>
          </div>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {/* 定價模式 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            定價模式
          </Text>
          <CheckboxGroup
            value={filters.pricing}
            onChange={handlePricingChange}
            disabled={loading}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              {pricingOptions.map(option => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Space>
          </CheckboxGroup>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {/* API 狀態 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ display: 'block', marginBottom: '12px' }}>
            API 狀態
          </Text>
          <CheckboxGroup
            value={filters.status}
            onChange={handleStatusChange}
            disabled={loading}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              {statusOptions.map(option => (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              ))}
            </Space>
          </CheckboxGroup>
        </div>

        {/* 應用篩選按鈕 */}
        <Button
          type="primary"
          block
          disabled={loading}
          style={{
            borderRadius: '8px',
            height: '40px',
            fontWeight: '500',
          }}
        >
          應用篩選條件
        </Button>
      </Card>
    </div>
  );
}

export default SearchFilters;