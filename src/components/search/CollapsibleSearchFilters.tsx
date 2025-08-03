import React, { useState } from 'react';
import { Card, Collapse, Checkbox, Slider, Typography, Space, Button, Badge } from 'antd';
import { FilterOutlined, ClearOutlined, DownOutlined } from '@ant-design/icons';
import { SearchFilters as SearchFiltersType, APICategory, APIProtocol, AuthType, APIStatus } from '@/types';

const { Panel } = Collapse;
const { Title, Text } = Typography;
const { Group: CheckboxGroup } = Checkbox;

interface CollapsibleSearchFiltersProps {
  filters: SearchFiltersType;
  onFiltersChange: (filters: Partial<SearchFiltersType>) => void;
  onReset: () => void;
  loading?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

function CollapsibleSearchFilters({
  filters,
  onFiltersChange,
  onReset,
  loading = false,
  style,
  className,
}: CollapsibleSearchFiltersProps) {
  
  const [activeKey, setActiveKey] = useState<string[]>(['category', 'rating']);

  // 計算已選擇的篩選項目數量
  const getFilterCount = () => {
    let count = 0;
    count += filters.categories.length;
    count += filters.protocols.length;
    count += filters.authTypes.length;
    count += filters.status.length;
    count += filters.pricing.length;
    if (filters.rating.min > 0 || filters.rating.max < 5) count += 1;
    return count;
  };

  const filterCount = getFilterCount();

  // 分類選項
  const categoryOptions = [
    { label: 'Web APIs', value: 'web' as APICategory },
    { label: 'AI/ML APIs', value: 'ai' as APICategory },
    { label: '支付 APIs', value: 'payment' as APICategory },
    { label: '資料庫 APIs', value: 'database' as APICategory },
    { label: '社交媒體', value: 'social' as APICategory },
    { label: '身份驗證', value: 'authentication' as APICategory },
  ];

  const protocolOptions = [
    { label: 'REST', value: 'rest' as APIProtocol },
    { label: 'GraphQL', value: 'graphql' as APIProtocol },
    { label: 'gRPC', value: 'grpc' as APIProtocol },
    { label: 'WebSocket', value: 'websocket' as APIProtocol },
  ];

  const authOptions = [
    { label: '無需認證', value: 'none' as AuthType },
    { label: 'API Key', value: 'apikey' as AuthType },
    { label: 'OAuth 2.0', value: 'oauth2' as AuthType },
    { label: 'JWT', value: 'jwt' as AuthType },
  ];

  const statusOptions = [
    { label: '正常運行', value: 'active' as APIStatus },
    { label: '測試版本', value: 'beta' as APIStatus },
    { label: '已棄用', value: 'deprecated' as APIStatus },
  ];

  const pricingOptions = [
    { label: '免費', value: 'free' },
    { label: '免費增值', value: 'freemium' },
    { label: '付費', value: 'paid' },
  ];

  return (
    <div className={className} style={style}>
      <Card
        size="small"
        style={{
          borderRadius: '12px',
          border: 'none',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        }}
        bodyStyle={{ padding: '16px' }}
      >
        {/* 標題區域 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px'
        }}>
          <Space>
            <FilterOutlined style={{ color: '#1890ff' }} />
            <Title level={5} style={{ margin: 0 }}>篩選器</Title>
            {filterCount > 0 && (
              <Badge 
                count={filterCount} 
                style={{ backgroundColor: '#1890ff' }}
              />
            )}
          </Space>
          <Button
            type="text"
            size="small"
            icon={<ClearOutlined />}
            onClick={onReset}
            disabled={loading || filterCount === 0}
          >
            重置
          </Button>
        </div>

        {/* 可摺疊篩選器 */}
        <Collapse
          activeKey={activeKey}
          onChange={setActiveKey}
          expandIcon={({ isActive }) => <DownOutlined rotate={isActive ? 180 : 0} />}
          ghost
          size="small"
        >
          {/* 分類篩選 */}
          <Panel header="分類" key="category">
            <CheckboxGroup
              value={filters.categories}
              onChange={(values) => onFiltersChange({ categories: values as APICategory[] })}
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
          </Panel>

          {/* 評分範圍 */}
          <Panel header="評分" key="rating">
            <div style={{ padding: '8px 0' }}>
              <Slider
                range
                min={0}
                max={5}
                step={0.5}
                value={[filters.rating.min, filters.rating.max]}
                onChange={(value) => onFiltersChange({ 
                  rating: { min: value[0], max: value[1] } 
                })}
                disabled={loading}
                marks={{
                  0: '0',
                  2.5: '2.5',
                  5: '5',
                }}
                tooltip={{
                  formatter: (value) => `${value} 星`
                }}
              />
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {filters.rating.min} 星 - {filters.rating.max} 星
            </Text>
          </Panel>

          {/* 協議類型 */}
          <Panel header="協議類型" key="protocol">
            <CheckboxGroup
              value={filters.protocols}
              onChange={(values) => onFiltersChange({ protocols: values as APIProtocol[] })}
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
          </Panel>

          {/* 認證方式 */}
          <Panel header="認證方式" key="auth">
            <CheckboxGroup
              value={filters.authTypes}
              onChange={(values) => onFiltersChange({ authTypes: values as AuthType[] })}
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
          </Panel>

          {/* 定價模式 */}
          <Panel header="定價模式" key="pricing">
            <CheckboxGroup
              value={filters.pricing}
              onChange={(values) => onFiltersChange({ pricing: values as any })}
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
          </Panel>

          {/* API 狀態 */}
          <Panel header="API 狀態" key="status">
            <CheckboxGroup
              value={filters.status}
              onChange={(values) => onFiltersChange({ status: values as APIStatus[] })}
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
          </Panel>
        </Collapse>
      </Card>
    </div>
  );
}

export default CollapsibleSearchFilters;