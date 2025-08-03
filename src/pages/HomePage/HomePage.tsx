import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, Space, Tag, Row, Col, Card } from 'antd';
import { ApiOutlined, ThunderboltOutlined, SafetyOutlined, DatabaseOutlined } from '@ant-design/icons';
import { PageWrapper, AdvancedSearchBar } from '@/components';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (value: string) => {
    if (value.trim()) {
      // 導航到搜尋結果頁
      navigate(`/search?q=${encodeURIComponent(value.trim())}`);
    }
  };

  const handleInputChange = (value: string) => {
    setSearchValue(value);
  };

  const handleTagClick = (tag: string) => {
    navigate(`/search?q=${encodeURIComponent(tag)}`);
  };

  return (
    <PageWrapper 
      showHeader={false}
      containerProps={{ 
        fluid: true,
        maxWidth: '100%',
        padding: 0,
      }}
    >
      <div style={{ minHeight: '70vh' }}>
        {/* 主要搜尋區域 */}
        <div 
          style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '40px 40px',
            borderRadius: '16px',
            marginBottom: '40px',
            textAlign: 'center',
            color: 'white'
          }}
        >
          <Title level={1} style={{ color: 'white', fontSize: '4rem', marginBottom: '32px', fontWeight: 'bold' }}>
            {t('search.hero_title')}
          </Title>
          <Paragraph style={{ fontSize: '22px', color: 'rgba(255,255,255,0.9)', marginBottom: '48px', maxWidth: '800px', margin: '0 auto 48px' }}>
            {t('search.hero_subtitle')}
          </Paragraph>
          
          {/* 大型搜尋框 */}
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <AdvancedSearchBar
              value={searchValue}
              onSearch={handleSearch}
              onChange={handleInputChange}
              loading={false}
              size="large"
              showFilters={true}
              style={{
                boxShadow: '0 12px 48px rgba(0, 0, 0, 0.15)',
                transform: 'scale(1.05)',
                borderRadius: '12px'
              }}
            />
          </div>

          {/* 熱門搜尋標籤 */}
          <div style={{ marginTop: '48px' }}>
            <Paragraph style={{ marginBottom: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>
              {t('search.popular_searches')}
            </Paragraph>
            <Space wrap size="large">
              <Tag 
                color="purple" 
                style={{ borderRadius: '25px', padding: '8px 20px', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleTagClick('AI/ML APIs')}
              >
                AI/ML APIs
              </Tag>
              <Tag 
                color="blue" 
                style={{ borderRadius: '25px', padding: '8px 20px', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleTagClick('Payment APIs')}
              >
                Payment APIs
              </Tag>
              <Tag 
                color="green" 
                style={{ borderRadius: '25px', padding: '8px 20px', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleTagClick('Authentication')}
              >
                Authentication
              </Tag>
              <Tag 
                color="orange" 
                style={{ borderRadius: '25px', padding: '8px 20px', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleTagClick('Social Media')}
              >
                Social Media
              </Tag>
              <Tag 
                color="cyan" 
                style={{ borderRadius: '25px', padding: '8px 20px', border: 'none', cursor: 'pointer', fontSize: '14px' }}
                onClick={() => handleTagClick('Database APIs')}
              >
                Database APIs
              </Tag>
            </Space>
          </div>
        </div>

        {/* Features Section */}
        <Row gutter={[24, 24]} style={{ marginBottom: '40px' }}>
          <Col xs={24} sm={12} lg={6}>
            <Card 
              hoverable
              style={{ 
                borderRadius: '16px', 
                textAlign: 'center',
                border: 'none',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
              }}
            >
              <ApiOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
              <Title level={4}>{t('features.rich_apis')}</Title>
              <Paragraph style={{ color: '#666' }}>
                {t('features.rich_apis_desc')}
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card 
              hoverable
              style={{ 
                borderRadius: '16px', 
                textAlign: 'center',
                border: 'none',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
              }}
            >
              <ThunderboltOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
              <Title level={4}>{t('features.instant_test')}</Title>
              <Paragraph style={{ color: '#666' }}>
                {t('features.instant_test_desc')}
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card 
              hoverable
              style={{ 
                borderRadius: '16px', 
                textAlign: 'center',
                border: 'none',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
              }}
            >
              <SafetyOutlined style={{ fontSize: '48px', color: '#faad14', marginBottom: '16px' }} />
              <Title level={4}>{t('features.secure_reliable')}</Title>
              <Paragraph style={{ color: '#666' }}>
                {t('features.secure_reliable_desc')}
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card 
              hoverable
              style={{ 
                borderRadius: '16px', 
                textAlign: 'center',
                border: 'none',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
              }}
            >
              <DatabaseOutlined style={{ fontSize: '48px', color: '#722ed1', marginBottom: '16px' }} />
              <Title level={4}>{t('features.detailed_docs')}</Title>
              <Paragraph style={{ color: '#666' }}>
                {t('features.detailed_docs_desc')}
              </Paragraph>
            </Card>
          </Col>
        </Row>

        {/* Stats Section */}
        <Card 
          style={{ 
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            border: 'none'
          }}
        >
          <Row gutter={[24, 24]} style={{ textAlign: 'center' }}>
            <Col xs={24} sm={8}>
              <Title level={2} style={{ color: '#1890ff', marginBottom: '8px' }}>1000+</Title>
              <Paragraph style={{ fontSize: '16px', color: '#666' }}>{t('stats.apis')}</Paragraph>
            </Col>
            <Col xs={24} sm={8}>
              <Title level={2} style={{ color: '#52c41a', marginBottom: '8px' }}>50K+</Title>
              <Paragraph style={{ fontSize: '16px', color: '#666' }}>{t('stats.developers')}</Paragraph>
            </Col>
            <Col xs={24} sm={8}>
              <Title level={2} style={{ color: '#faad14', marginBottom: '8px' }}>99.9%</Title>
              <Paragraph style={{ fontSize: '16px', color: '#666' }}>{t('stats.uptime')}</Paragraph>
            </Col>
          </Row>
        </Card>
      </div>
    </PageWrapper>
  );
}

export default HomePage;