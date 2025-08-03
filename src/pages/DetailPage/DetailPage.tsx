import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Typography, Space, Tag, Button, Rate, Avatar, Breadcrumb, Row, Col, Tabs, Divider } from 'antd';
import { 
  ApiOutlined, 
  DownloadOutlined, 
  HeartOutlined, 
  HomeOutlined,
  ShareAltOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  StarOutlined,
  EyeOutlined
} from '@ant-design/icons';
import { PageWrapper } from '@/components';
import mockAPIsData from '@/data/mockAPIs.json';

const { Title, Paragraph, Text } = Typography;

function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 根據 ID 找到對應的 API
  const api = mockAPIsData.find(item => item.id === id);

  if (!api) {
    return (
      <PageWrapper
        title="API 不存在"
        breadcrumbs={[
          { title: '首頁', path: '/', icon: <HomeOutlined /> },
          { title: 'API 詳情' },
        ]}
      >
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <ApiOutlined style={{ fontSize: '64px', color: '#ccc', marginBottom: '24px' }} />
          <Title level={3} style={{ color: '#999' }}>找不到指定的 API</Title>
          <Button type="primary" onClick={() => navigate('/')}>
            返回首頁
          </Button>
        </div>
      </PageWrapper>
    );
  }

  const {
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

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <PageWrapper
      breadcrumbs={[
        { title: '首頁', path: '/', icon: <HomeOutlined /> },
        { title: 'API 詳情' },
        { title: name },
      ]}
    >
      {/* API 標題區域 */}
      <Card
        style={{
          borderRadius: '16px',
          border: 'none',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          marginBottom: '24px',
        }}
      >
        <Row gutter={24} align="middle">
          <Col flex="none">
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '16px',
                background: getCategoryColor(category),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ApiOutlined style={{ color: 'white', fontSize: '36px' }} />
            </div>
          </Col>
          
          <Col flex="auto">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <Title level={2} style={{ margin: 0 }}>
                {name}
              </Title>
              {getStatusIcon(status)}
            </div>
            
            <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: '12px' }}>
              {shortDescription}
            </Paragraph>

            {/* 提供者資訊 */}
            {provider && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Avatar size="small" src={provider.avatar}>
                  {provider.name?.[0]}
                </Avatar>
                <Text style={{ fontSize: '14px' }}>由 {provider.name} 提供</Text>
                {provider.verified && (
                  <CheckCircleOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
                )}
              </div>
            )}

            {/* 標籤 */}
            <Space wrap size="small">
              <Tag color={getCategoryColor(category)}>{category.toUpperCase()}</Tag>
              <Tag>{protocol.toUpperCase()}</Tag>
              <Tag>{auth === 'none' ? '免費' : auth.toUpperCase()}</Tag>
              {pricing?.type === 'free' && <Tag color="green">免費</Tag>}
              {tags.slice(0, 5).map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Space>
          </Col>

          <Col flex="none">
            <Space direction="vertical" align="center" size="middle">
              <div style={{ textAlign: 'center' }}>
                <Rate disabled value={rating} style={{ fontSize: '16px' }} />
                <div style={{ fontSize: '14px', color: '#999', marginTop: '4px' }}>
                  {rating.toFixed(1)} 星評分
                </div>
              </div>
              
              <Space size="large">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>
                    {formatNumber(downloads)}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>下載次數</div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff4d4f' }}>
                    {formatNumber(favorites)}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>收藏數</div>
                </div>
              </Space>

              <Space>
                <Button type="primary" icon={<EyeOutlined />} size="large">
                  開始使用
                </Button>
                <Button icon={<HeartOutlined />} size="large">
                  收藏
                </Button>
                <Button icon={<ShareAltOutlined />} size="large">
                  分享
                </Button>
              </Space>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 詳細內容標籤頁 */}
      <Tabs defaultActiveKey="overview" size="large">
        <Tabs.TabPane tab="概覽" key="overview">
          <Row gutter={24}>
            <Col span={16}>
              <Card title="API 描述" style={{ marginBottom: '24px' }}>
                <Paragraph>
                  這是一個功能強大的 API，提供了豐富的功能和穩定的服務。
                  支援多種開發語言和框架，具有完善的文檔和範例代碼。
                </Paragraph>
                <Paragraph>
                  主要功能包括：
                </Paragraph>
                <ul>
                  <li>高效的數據處理能力</li>
                  <li>安全的身份驗證機制</li>
                  <li>完善的錯誤處理</li>
                  <li>實時監控和分析</li>
                </ul>
              </Card>
            </Col>
            
            <Col span={8}>
              <Card title="快速資訊" style={{ marginBottom: '24px' }}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>協議類型：</Text>
                    <Tag>{protocol.toUpperCase()}</Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>認證方式：</Text>
                    <Tag>{auth === 'none' ? '無需認證' : auth.toUpperCase()}</Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>定價模式：</Text>
                    <Tag color={pricing?.type === 'free' ? 'green' : 'blue'}>
                      {pricing?.type === 'free' ? '免費' : 
                       pricing?.type === 'freemium' ? '免費增值' : '付費'}
                    </Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>API 狀態：</Text>
                    <Tag color={status === 'active' ? 'green' : 'orange'}>
                      {status === 'active' ? '正常運行' : '測試版本'}
                    </Tag>
                  </div>
                </Space>
              </Card>
            </Col>
          </Row>
        </Tabs.TabPane>
        
        <Tabs.TabPane tab="文檔" key="docs">
          <Card>
            <Title level={4}>API 文檔</Title>
            <Paragraph>
              完整的 API 文檔將在此處顯示，包含詳細的端點說明、參數描述和範例代碼。
            </Paragraph>
            <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px' }}>
              <Text code>GET /api/v1/data</Text>
              <br />
              <Text type="secondary">獲取數據的基本端點</Text>
            </div>
          </Card>
        </Tabs.TabPane>
        
        <Tabs.TabPane tab="測試" key="test">
          <Card>
            <Title level={4}>API 測試</Title>
            <Paragraph>
              在此處可以直接測試 API 功能，無需編寫代碼。
            </Paragraph>
            <Button type="primary" size="large">
              開始測試
            </Button>
          </Card>
        </Tabs.TabPane>
        
        <Tabs.TabPane tab="評論" key="reviews">
          <Card>
            <Title level={4}>用戶評論</Title>
            <Paragraph>
              查看其他開發者對此 API 的評價和使用心得。
            </Paragraph>
          </Card>
        </Tabs.TabPane>
      </Tabs>
    </PageWrapper>
  );
}

export default DetailPage;