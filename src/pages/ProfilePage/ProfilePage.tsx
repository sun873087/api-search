import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Card, 
  Typography, 
  Space, 
  Button, 
  Row, 
  Col, 
  Avatar, 
  Tag, 
  Statistic, 
  List, 
  Tabs,
  Rate,
  Progress,
  Empty,
  Badge
} from 'antd';
import { 
  UserOutlined, 
  EditOutlined, 
  ApiOutlined, 
  HeartOutlined, 
  DownloadOutlined, 
  StarOutlined,
  CheckCircleOutlined,
  TrophyOutlined,
  CalendarOutlined,
  LinkOutlined
} from '@ant-design/icons';
import { PageWrapper, APICard } from '@/components';
import { useNavigate } from 'react-router-dom';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

function ProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // 模擬用戶數據
  const userProfile = {
    id: 'user-123',
    username: 'developer123',
    displayName: '王小明',
    email: 'developer@example.com',
    avatar: '',
    bio: '全端開發者，專注於 API 設計和微服務架構。喜歡探索新技術，分享開發經驗。',
    location: '台北, 台灣',
    website: 'https://developer123.dev',
    joinDate: '2023-06-15',
    verified: true,
    stats: {
      apisRegistered: 12,
      favoriteApis: 45,
      totalDownloads: 15420,
      followers: 128,
      following: 89,
      reputation: 1680
    },
    badges: [
      { id: 'early-adopter', name: '早期採用者', icon: '🌟', color: 'gold' },
      { id: 'contributor', name: '貢獻者', icon: '💪', color: 'blue' },
      { id: 'verified-dev', name: '認證開發者', icon: '✅', color: 'green' }
    ]
  };

  // 模擬我的 API 數據
  const myApis = [
    {
      id: 'api-1',
      name: '用戶管理 API',
      shortDescription: '提供完整的用戶管理功能，包括註冊、登入、個人資料管理',
      category: 'authentication',
      protocol: 'rest',
      auth: 'oauth2',
      rating: 4.8,
      downloads: 2340,
      favorites: 45,
      tags: ['用戶管理', '認證', 'OAuth2'],
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: 'api-2', 
      name: '支付處理 API',
      shortDescription: '安全的支付處理服務，支援多種支付方式',
      category: 'payment',
      protocol: 'rest',
      auth: 'apikey',
      rating: 4.6,
      downloads: 1850,
      favorites: 32,
      tags: ['支付', '電商', '金融'],
      status: 'active',
      createdAt: '2024-02-10'
    }
  ];

  // 模擬活動歷史
  const activities = [
    {
      id: 'act-1',
      type: 'api_published',
      title: t('profile.activities.api_published') || '發布了新的 API',
      description: '支付處理 API v2.0',
      timestamp: '2024-03-15T10:30:00Z',
      icon: <ApiOutlined />
    },
    {
      id: 'act-2',
      type: 'api_favorited',
      title: t('profile.activities.api_favorited') || '收藏了 API',
      description: '天氣預報 API',
      timestamp: '2024-03-14T15:20:00Z',
      icon: <HeartOutlined />
    },
    {
      id: 'act-3',
      type: 'achievement',
      title: t('profile.activities.achievement') || '獲得成就',
      description: '貢獻者徽章',
      timestamp: '2024-03-12T09:15:00Z',
      icon: <TrophyOutlined />
    }
  ];

  const renderOverview = () => (
    <Row gutter={[24, 24]}>
      {/* 個人統計 */}
      <Col xs={24} lg={16}>
        <Card title={t('profile.stats.title') || '個人統計'} style={{ marginBottom: '24px' }}>
          <Row gutter={16}>
            <Col span={6}>
              <Statistic 
                title={t('profile.stats.apis_registered')} 
                value={userProfile.stats.apisRegistered}
                prefix={<ApiOutlined />}
              />
            </Col>
            <Col span={6}>
              <Statistic 
                title={t('profile.stats.favorite_apis')} 
                value={userProfile.stats.favoriteApis}
                prefix={<HeartOutlined />}
              />
            </Col>
            <Col span={6}>
              <Statistic 
                title={t('profile.stats.total_downloads')} 
                value={userProfile.stats.totalDownloads}
                prefix={<DownloadOutlined />}
              />
            </Col>
            <Col span={6}>
              <Statistic 
                title={t('profile.stats.reputation')} 
                value={userProfile.stats.reputation}
                prefix={<StarOutlined />}
              />
            </Col>
          </Row>
        </Card>

        {/* 近期活動 */}
        <Card title={t('profile.activities.title') || '近期活動'}>
          <List
            dataSource={activities}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={<Avatar icon={item.icon} />}
                  title={item.title}
                  description={
                    <Space direction="vertical" size="small">
                      <Text>{item.description}</Text>
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {new Date(item.timestamp).toLocaleDateString('zh-TW')}
                      </Text>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        </Card>
      </Col>

      {/* 成就與徽章 */}
      <Col xs={24} lg={8}>
        <Card title={t('profile.badges.title') || '成就徽章'} style={{ marginBottom: '24px' }}>
          <Space direction="vertical" style={{ width: '100%' }}>
            {userProfile.badges.map((badge) => (
              <div key={badge.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '8px',
                background: '#f5f5f5',
                borderRadius: '8px' 
              }}>
                <span style={{ fontSize: '20px', marginRight: '8px' }}>
                  {badge.icon}
                </span>
                <div>
                  <Text strong>{badge.name}</Text>
                </div>
              </div>
            ))}
          </Space>
        </Card>

        {/* 技能等級 */}
        <Card title={t('profile.skills.title') || '技能等級'}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <Text>{t('profile.skills.api_design') || 'API 設計'}</Text>
                <Text>85%</Text>
              </div>
              <Progress percent={85} size="small" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <Text>{t('profile.skills.documentation') || '文檔撰寫'}</Text>
                <Text>72%</Text>
              </div>
              <Progress percent={72} size="small" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <Text>{t('profile.skills.community') || '社群貢獻'}</Text>
                <Text>68%</Text>
              </div>
              <Progress percent={68} size="small" />
            </div>
          </Space>
        </Card>
      </Col>
    </Row>
  );

  const renderMyApis = () => (
    <div>
      {myApis.length > 0 ? (
        <Row gutter={[16, 16]}>
          {myApis.map((api) => (
            <Col key={api.id} xs={24} sm={12} lg={8} xl={6}>
              <APICard
                api={{
                  id: api.id,
                  name: api.name,
                  shortDescription: api.shortDescription,
                  category: api.category as any,
                  protocol: api.protocol as any,
                  auth: api.auth as any,
                  rating: api.rating,
                  downloads: api.downloads,
                  favorites: api.favorites,
                  tags: api.tags,
                  provider: {
                    id: userProfile.id,
                    name: userProfile.displayName,
                    verified: userProfile.verified,
                  },
                  pricing: {
                    type: 'free',
                    plans: []
                  },
                  status: api.status as any,
                  baseUrl: '',
                  version: '1.0.0',
                  createdAt: api.createdAt,
                  updatedAt: api.createdAt,
                }}
                mode="default"
                onView={(id) => navigate(`/api/${id}`)}
                onFavorite={() => {}}
              />
            </Col>
          ))}
        </Row>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('profile.no_apis') || '還沒有註冊任何 API'}
        >
          <Button 
            type="primary" 
            onClick={() => navigate('/register')}
          >
            {t('header.register_api')}
          </Button>
        </Empty>
      )}
    </div>
  );

  return (
    <PageWrapper>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
        {/* 個人資料標題區 */}
        <Card style={{ marginBottom: '24px' }}>
          <Row align="middle" gutter={[24, 16]}>
            <Col>
              <Badge 
                count={userProfile.verified ? <CheckCircleOutlined style={{ color: '#52c41a' }} /> : 0}
                offset={[-8, 8]}
              >
                <Avatar size={80} icon={<UserOutlined />} />
              </Badge>
            </Col>
            <Col flex="auto">
              <Space direction="vertical" size="small">
                <div>
                  <Title level={2} style={{ margin: 0 }}>
                    {userProfile.displayName}
                    {userProfile.verified && (
                      <CheckCircleOutlined 
                        style={{ color: '#52c41a', marginLeft: '8px', fontSize: '20px' }} 
                      />
                    )}
                  </Title>
                  <Text type="secondary">@{userProfile.username}</Text>
                </div>
                <Paragraph style={{ margin: 0, maxWidth: '500px' }}>
                  {userProfile.bio}
                </Paragraph>
                <Space>
                  <Text type="secondary">
                    <CalendarOutlined /> {t('profile.joined_date')} {new Date(userProfile.joinDate).toLocaleDateString('zh-TW')}
                  </Text>
                  {userProfile.website && (
                    <Text type="secondary">
                      <LinkOutlined /> {userProfile.website}
                    </Text>
                  )}
                </Space>
              </Space>
            </Col>
            <Col>
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => navigate('/settings')}
              >
                {t('profile.edit_profile')}
              </Button>
            </Col>
          </Row>
        </Card>

        {/* 標籤頁 */}
        <Card>
          <Tabs 
            activeKey={activeTab} 
            onChange={setActiveTab}
            items={[
              {
                key: 'overview',
                label: t('profile.overview'),
                children: renderOverview()
              },
              {
                key: 'apis',
                label: `${t('profile.my_apis')} (${myApis.length})`,
                children: renderMyApis()
              }
            ]}
          />
        </Card>
      </div>
    </PageWrapper>
  );
}

export default ProfilePage;