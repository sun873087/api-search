import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Card, 
  Typography, 
  Space, 
  Button, 
  Row, 
  Col, 
  Select, 
  Input, 
  Tag, 
  Empty,
  Pagination,
  Tabs,
  message
} from 'antd';
import { 
  HeartOutlined, 
  SearchOutlined, 
  FilterOutlined, 
  SortAscendingOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  FolderOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { PageWrapper, APICard } from '@/components';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

function FavoritesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortBy, setSortBy] = useState('date_added');
  const [filterCategory, setFilterCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // 模擬收藏夾數據
  const collections = [
    { id: 'default', name: '預設收藏', count: 23, isDefault: true },
    { id: 'work', name: '工作相關', count: 8 },
    { id: 'learning', name: '學習資源', count: 12 },
    { id: 'personal', name: '個人專案', count: 5 }
  ];

  // 模擬收藏的 API 數據
  const favoriteApis = [
    {
      id: 'fav-1',
      name: '天氣預報 API',
      shortDescription: '提供全球天氣預報數據，包括實時天氣和未來7天預報',
      category: 'weather',
      protocol: 'rest',
      auth: 'apikey',
      rating: 4.7,
      downloads: 15420,
      favorites: 284,
      tags: ['天氣', '預報', '氣象'],
      provider: {
        id: 'weather-corp',
        name: 'WeatherCorp',
        verified: true,
      },
      pricing: {
        type: 'freemium',
        plans: []
      },
      dateAdded: '2024-03-10',
      collection: 'default'
    },
    {
      id: 'fav-2',
      name: '圖片處理 API',
      shortDescription: '強大的圖片處理服務，支援裁剪、濾鏡、格式轉換等功能',
      category: 'media',
      protocol: 'rest',
      auth: 'oauth2',
      rating: 4.9,
      downloads: 8750,
      favorites: 156,
      tags: ['圖片', '處理', '濾鏡'],
      provider: {
        id: 'image-tech',
        name: 'ImageTech',
        verified: true,
      },
      pricing: {
        type: 'paid',
        plans: []
      },
      dateAdded: '2024-03-08',
      collection: 'work'
    },
    {
      id: 'fav-3',
      name: '機器學習模型 API',
      shortDescription: '預訓練的機器學習模型，提供文字分析和圖像識別功能',
      category: 'ai',
      protocol: 'rest',
      auth: 'bearer',
      rating: 4.6,
      downloads: 12340,
      favorites: 203,
      tags: ['AI', '機器學習', '分析'],
      provider: {
        id: 'ai-lab',
        name: 'AI Lab',
        verified: true,
      },
      pricing: {
        type: 'freemium',
        plans: []
      },
      dateAdded: '2024-03-05',
      collection: 'learning'
    },
    {
      id: 'fav-4',
      name: '地圖定位 API',
      shortDescription: '精確的地理定位服務，支援地址解析和路線規劃',
      category: 'location',
      protocol: 'rest',
      auth: 'apikey',
      rating: 4.8,
      downloads: 9870,
      favorites: 178,
      tags: ['地圖', '定位', '導航'],
      provider: {
        id: 'geo-maps',
        name: 'GeoMaps',
        verified: true,
      },
      pricing: {
        type: 'freemium',
        plans: []
      },
      dateAdded: '2024-03-03',
      collection: 'personal'
    }
  ];

  // 篩選和排序邏輯
  const getFilteredApis = () => {
    let filtered = favoriteApis;

    // 根據收藏夾篩選
    if (activeTab !== 'all') {
      filtered = filtered.filter(api => api.collection === activeTab);
    }

    // 根據分類篩選
    if (filterCategory !== 'all') {
      filtered = filtered.filter(api => api.category === filterCategory);
    }

    // 根據關鍵字搜尋
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(api => 
        api.name.toLowerCase().includes(keyword) ||
        api.shortDescription.toLowerCase().includes(keyword) ||
        api.tags.some(tag => tag.toLowerCase().includes(keyword))
      );
    }

    // 排序
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          return b.rating - a.rating;
        case 'downloads':
          return b.downloads - a.downloads;
        case 'date_added':
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });

    return filtered;
  };

  const filteredApis = getFilteredApis();
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedApis = filteredApis.slice(startIndex, startIndex + pageSize);

  const handleRemoveFavorite = (apiId: string) => {
    message.success(t('favorites.actions.remove_favorite'));
    // TODO: 實際移除邏輯
  };

  const handleCreateCollection = () => {
    message.info(t('favorites.actions.create_collection'));
    // TODO: 實際建立收藏夾邏輯
  };

  const renderApiGrid = () => (
    <div>
      {paginatedApis.length > 0 ? (
        <>
          <Row gutter={[16, 16]}>
            {paginatedApis.map((api) => (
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
                    provider: api.provider,
                    pricing: {
                      type: api.pricing.type as 'free' | 'freemium' | 'paid',
                      plans: []
                    },
                    status: 'active' as any,
                    baseUrl: '',
                    version: '1.0.0',
                    createdAt: api.dateAdded,
                    updatedAt: api.dateAdded,
                  }}
                  mode="default"
                  onView={(id) => navigate(`/api/${id}`)}
                  onFavorite={() => handleRemoveFavorite(api.id)}
                />
                <div style={{ marginTop: '8px', textAlign: 'center' }}>
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    {t('favorites.favorited_on') || '收藏於'} {new Date(api.dateAdded).toLocaleDateString('zh-TW')}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
          
          {filteredApis.length > pageSize && (
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={filteredApis.length}
                onChange={setCurrentPage}
                showSizeChanger={false}
                showQuickJumper
                showTotal={(total, range) => 
                  `${range[0]}-${range[1]} / ${t('favorites.total_favorites_count', { total }) || `共 ${total} 個收藏`}`
                }
              />
            </div>
          )}
        </>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            searchKeyword || filterCategory !== 'all' 
              ? t('favorites.empty.no_results') 
              : t('favorites.empty.no_favorites')
          }
        >
          {!searchKeyword && filterCategory === 'all' && (
            <Button type="primary" onClick={() => navigate('/')}>
              {t('favorites.empty.explore_apis')}
            </Button>
          )}
        </Empty>
      )}
    </div>
  );

  const collectionTabs = [
    {
      key: 'all',
      label: `${t('common.all') || '全部'} (${favoriteApis.length})`,
      children: renderApiGrid()
    },
    ...collections.map(collection => ({
      key: collection.id,
      label: `${collection.name} (${collection.count})`,
      children: renderApiGrid()
    }))
  ];

  return (
    <PageWrapper>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
        {/* 標題區 */}
        <div style={{ marginBottom: '32px' }}>
          <Title level={2}>
            <HeartOutlined /> {t('favorites.title')}
          </Title>
          <Text type="secondary">
            {t('favorites.subtitle')}
          </Text>
        </div>

        {/* 搜尋和篩選區 */}
        <Card style={{ marginBottom: '24px' }}>
          <Row gutter={[16, 16]} align="middle">
            <Col flex="auto">
              <Search
                placeholder={t('favorites.search_placeholder')}
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                style={{ width: '100%' }}
                enterButton={<SearchOutlined />}
              />
            </Col>
            <Col>
              <Space>
                <Select
                  value={filterCategory}
                  onChange={setFilterCategory}
                  style={{ width: '140px' }}
                  placeholder={t('common.select_category') || '選擇分類'}
                >
                  <Option value="all">{t('favorites.all_categories')}</Option>
                  <Option value="weather">天氣</Option>
                  <Option value="media">媒體</Option>
                  <Option value="ai">人工智能</Option>
                  <Option value="location">位置</Option>
                </Select>
                
                <Select
                  value={sortBy}
                  onChange={setSortBy}
                  style={{ width: '140px' }}
                  placeholder={t('common.sort_by') || '排序方式'}
                >
                  <Option value="date_added">{t('favorites.sort_by.date_added')}</Option>
                  <Option value="name">{t('favorites.sort_by.name')}</Option>
                  <Option value="rating">{t('favorites.sort_by.rating')}</Option>
                  <Option value="downloads">{t('favorites.sort_by.downloads')}</Option>
                </Select>

                <Button 
                  icon={<PlusOutlined />}
                  onClick={handleCreateCollection}
                >
                  {t('favorites.collections.create_new')}
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* 統計資訊 */}
        <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
          <Col span={6}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
                  {favoriteApis.length}
                </Title>
                <Text type="secondary">{t('favorites.stats.total_favorites')}</Text>
              </div>
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <Title level={3} style={{ margin: 0, color: '#52c41a' }}>
                  {collections.length}
                </Title>
                <Text type="secondary">{t('favorites.stats.collections_count')}</Text>
              </div>
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <Title level={3} style={{ margin: 0, color: '#faad14' }}>
                  {Math.round(favoriteApis.reduce((sum, api) => sum + api.rating, 0) / favoriteApis.length * 10) / 10}
                </Title>
                <Text type="secondary">{t('favorites.stats.average_rating')}</Text>
              </div>
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <Title level={3} style={{ margin: 0, color: '#722ed1' }}>
                  {favoriteApis.filter(api => api.pricing.type === 'free').length}
                </Title>
                <Text type="secondary">{t('favorites.stats.free_apis')}</Text>
              </div>
            </Card>
          </Col>
        </Row>

        {/* 收藏夾標籤頁 */}
        <Card>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={collectionTabs}
            tabBarExtraContent={
              <Space>
                <Text type="secondary">
                  {t('common.showing_results', { current: paginatedApis.length, total: filteredApis.length }) || `顯示 ${paginatedApis.length} / ${filteredApis.length} 個結果`}
                </Text>
              </Space>
            }
          />
        </Card>
      </div>
    </PageWrapper>
  );
}

export default FavoritesPage;