import React from 'react';
import { Card, Tag, Typography, Space, Button, Rate, Avatar, Tooltip, Badge } from 'antd';
import { 
  ApiOutlined, 
  DownloadOutlined, 
  HeartOutlined, 
  HeartFilled,
  EyeOutlined,
  StarOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { API } from '@/types';

const { Title, Text, Paragraph } = Typography;

interface APICardProps {
  api: Partial<API>;
  mode?: 'default' | 'compact' | 'detailed';
  favorited?: boolean;
  onFavorite?: (id: string) => void;
  onView?: (id: string) => void;
  style?: React.CSSProperties;
  className?: string;
}

function APICard({
  api,
  mode = 'default',
  favorited = false,
  onFavorite,
  onView,
  style,
  className,
}: APICardProps) {
  
  const {
    id = '',
    name = 'Unknown API',
    shortDescription = 'No description available',
    category = 'other',
    protocol = 'rest',
    auth = 'none',
    rating = 0,
    downloads = 0,
    favorites = 0,
    tags = [],
    provider,
    status = 'active',
    pricing,
  } = api;

  const getCategoryColor = (category: string) => {
    const colors = {
      'web': '#1890ff',
      'ai': '#722ed1',
      'payment': '#52c41a',
      'database': '#faad14',
      'social': '#eb2f96',
      'authentication': '#13c2c2',
      'analytics': '#fa8c16',
      'communication': '#a0d911',
      'media': '#f759ab',
      'location': '#2f54eb',
      'other': '#8c8c8c',
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'beta':
        return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
      case 'deprecated':
        return <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
    }
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite?.(id);
  };

  const handleView = () => {
    onView?.(id);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (mode === 'compact') {
    return (
      <Card
        hoverable
        size="small"
        className={className}
        style={{
          borderRadius: '12px',
          border: '1px solid #f0f0f0',
          ...style,
        }}
        bodyStyle={{ padding: '16px' }}
        onClick={handleView}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              background: getCategoryColor(category),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ApiOutlined style={{ color: 'white', fontSize: '18px' }} />
          </div>
          
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Title level={5} style={{ margin: 0, fontSize: '14px' }} ellipsis>
                {name}
              </Title>
              {getStatusIcon(status)}
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }} ellipsis>
              {shortDescription}
            </Text>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Rate disabled value={rating} style={{ fontSize: '12px' }} />
            <Button
              type="text"
              size="small"
              icon={favorited ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
              onClick={handleFavorite}
            />
          </div>
        </div>
      </Card>
    );
  }

  if (mode === 'detailed') {
    return (
      <Card
        hoverable
        className={className}
        style={{
          borderRadius: '16px',
          border: 'none',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          ...style,
        }}
        bodyStyle={{ padding: '24px' }}
        onClick={handleView}
      >
        {/* 頭部區域 */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '12px',
              background: getCategoryColor(category),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ApiOutlined style={{ color: 'white', fontSize: '24px' }} />
          </div>
          
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Title level={4} style={{ margin: 0 }} ellipsis>
                {name}
              </Title>
              {getStatusIcon(status)}
              <Button
                type="text"
                size="small"
                icon={favorited ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
                onClick={handleFavorite}
              />
            </div>
            
            <Paragraph 
              style={{ margin: '0 0 12px 0', color: '#666' }}
              ellipsis={{ rows: 2 }}
            >
              {shortDescription}
            </Paragraph>

            {/* 提供者資訊 */}
            {provider && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Avatar size="small" src={provider.avatar}>
                  {provider.name?.[0]}
                </Avatar>
                <Text style={{ fontSize: '14px' }}>{provider.name}</Text>
                {provider.verified && (
                  <CheckCircleOutlined style={{ color: '#1890ff', fontSize: '12px' }} />
                )}
              </div>
            )}

            {/* 標籤 */}
            <div style={{ marginBottom: '16px' }}>
              <Space wrap size="small">
                <Tag color={getCategoryColor(category)}>{category.toUpperCase()}</Tag>
                <Tag>{protocol.toUpperCase()}</Tag>
                <Tag>{auth === 'none' ? '免費' : auth.toUpperCase()}</Tag>
                {pricing?.type === 'free' && <Tag color="green">免費</Tag>}
                {tags.slice(0, 3).map(tag => (
                  <Tag key={tag} style={{ fontSize: '11px' }}>{tag}</Tag>
                ))}
              </Space>
            </div>
          </div>
        </div>

        {/* 統計區域 */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderTop: '1px solid #f0f0f0',
          paddingTop: '16px'
        }}>
          <Space size="large">
            <div style={{ textAlign: 'center' }}>
              <Rate disabled value={rating} style={{ fontSize: '14px' }} />
              <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
                {rating.toFixed(1)} 星
              </div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <DownloadOutlined style={{ fontSize: '14px', color: '#666' }} />
                <Text style={{ fontSize: '14px', fontWeight: 'bold' }}>
                  {formatNumber(downloads)}
                </Text>
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>下載</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <HeartOutlined style={{ fontSize: '14px', color: '#666' }} />
                <Text style={{ fontSize: '14px', fontWeight: 'bold' }}>
                  {formatNumber(favorites)}
                </Text>
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>收藏</div>
            </div>
          </Space>

          <Button type="primary" icon={<EyeOutlined />}>
            查看詳情
          </Button>
        </div>
      </Card>
    );
  }

  // 默認模式
  return (
    <Card
      hoverable
      className={className}
      style={{
        borderRadius: '12px',
        border: 'none',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        ...style,
      }}
      bodyStyle={{ padding: '20px' }}
      onClick={handleView}
    >
      {/* 頭部區域 */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '10px',
            background: getCategoryColor(category),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <ApiOutlined style={{ color: 'white', fontSize: '20px' }} />
        </div>
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Title level={5} style={{ margin: 0 }} ellipsis>
              {name}
            </Title>
            {getStatusIcon(status)}
            <Button
              type="text"
              size="small"
              icon={favorited ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
              onClick={handleFavorite}
              style={{ marginLeft: 'auto' }}
            />
          </div>
          
          <Text 
            style={{ fontSize: '13px', color: '#666', display: 'block', marginBottom: '8px' }}
            ellipsis
          >
            {shortDescription}
          </Text>

          {/* 標籤 */}
          <Space wrap size="small">
            <Tag color={getCategoryColor(category)} style={{ fontSize: '11px' }}>
              {category.toUpperCase()}
            </Tag>
            <Tag style={{ fontSize: '11px' }}>{protocol.toUpperCase()}</Tag>
            {pricing?.type === 'free' && (
              <Tag color="green" style={{ fontSize: '11px' }}>免費</Tag>
            )}
          </Space>
        </div>
      </div>

      {/* 統計區域 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderTop: '1px solid #f5f5f5',
        paddingTop: '12px'
      }}>
        <Space>
          <Rate disabled value={rating} style={{ fontSize: '12px' }} />
          <Text style={{ fontSize: '12px', color: '#999' }}>
            ({formatNumber(downloads)} 次使用)
          </Text>
        </Space>
        
        <Button type="link" size="small">
          查看
        </Button>
      </div>
    </Card>
  );
}

export default APICard;