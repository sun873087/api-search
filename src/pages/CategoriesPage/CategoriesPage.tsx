import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Card, 
  Row, 
  Col, 
  Badge, 
  Input,
  Select,
  Button,
  Space,
  Tag,
  Divider,
  Statistic,
  Empty
} from 'antd';
import { 
  AppstoreOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ShoppingCartOutlined,
  MessageOutlined,
  SafetyOutlined,
  ToolOutlined,
  FileImageOutlined,
  SoundOutlined,
  BarChartOutlined,
  GlobalOutlined,
  MobileOutlined,
  TeamOutlined,
  HeartOutlined,
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  ApiOutlined
} from '@ant-design/icons';
import { PageWrapper } from '@/components';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

interface CategoryData {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: React.ReactNode;
  apiCount: number;
  color: string;
  trending: boolean;
  featured: boolean;
  subcategories: string[];
}

function CategoriesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'count' | 'trending'>('name');
  const [filterBy, setFilterBy] = useState<'all' | 'trending' | 'featured'>('all');

  const categories: CategoryData[] = [
    {
      id: 'ai-ml',
      name: 'AI / 機器學習',
      nameEn: 'AI / Machine Learning',
      description: '人工智慧、機器學習、深度學習相關 API',
      icon: <DatabaseOutlined />,
      apiCount: 156,
      color: '#722ed1',
      trending: true,
      featured: true,
      subcategories: ['自然語言處理', '電腦視覺', '語音識別', '推薦系統', '預測分析']
    },
    {
      id: 'cloud-storage',
      name: '雲端儲存',
      nameEn: 'Cloud Storage',
      description: '檔案儲存、雲端硬碟、資料備份服務',
      icon: <CloudOutlined />,
      apiCount: 89,
      color: '#1890ff',
      trending: true,
      featured: false,
      subcategories: ['檔案上傳', '資料同步', '備份服務', '內容分發', '檔案管理']
    },
    {
      id: 'ecommerce',
      name: '電子商務',
      nameEn: 'E-commerce',
      description: '購物車、支付、訂單管理、產品目錄',
      icon: <ShoppingCartOutlined />,
      apiCount: 234,
      color: '#52c41a',
      trending: false,
      featured: true,
      subcategories: ['支付處理', '購物車', '訂單管理', '庫存管理', '產品搜尋']
    },
    {
      id: 'communication',
      name: '通訊服務',
      nameEn: 'Communication',
      description: '簡訊、郵件、即時通訊、視訊會議',
      icon: <MessageOutlined />,
      apiCount: 167,
      color: '#faad14',
      trending: true,
      featured: false,
      subcategories: ['簡訊服務', '郵件發送', '即時通訊', '視訊通話', '通知推送']
    },
    {
      id: 'security',
      name: '安全與認證',
      nameEn: 'Security & Auth',
      description: '身份驗證、授權、安全檢測、加密服務',
      icon: <SafetyOutlined />,
      apiCount: 198,
      color: '#ff4d4f',
      trending: false,
      featured: true,
      subcategories: ['OAuth', '雙因子認證', '加密解密', '安全掃描', '權限管理']
    },
    {
      id: 'developer-tools',
      name: '開發者工具',
      nameEn: 'Developer Tools',
      description: '程式碼分析、CI/CD、版本控制、監控',
      icon: <ToolOutlined />,
      apiCount: 143,
      color: '#13c2c2',
      trending: false,
      featured: false,
      subcategories: ['程式碼檢查', '自動部署', '效能監控', '錯誤追蹤', '測試自動化']
    },
    {
      id: 'media',
      name: '多媒體處理',
      nameEn: 'Media Processing',
      description: '圖片處理、影片轉換、音頻分析',
      icon: <FileImageOutlined />,
      apiCount: 112,
      color: '#eb2f96',
      trending: true,
      featured: false,
      subcategories: ['圖片編輯', '影片壓縮', '音頻轉換', '格式轉換', '內容識別']
    },
    {
      id: 'audio',
      name: '音頻服務',
      nameEn: 'Audio Services',
      description: '語音合成、音樂識別、音頻分析',
      icon: <SoundOutlined />,
      apiCount: 78,
      color: '#f759ab',
      trending: false,
      featured: false,
      subcategories: ['語音合成', '音樂識別', '聲音分析', '語音轉文字', '音效處理']
    },
    {
      id: 'analytics',
      name: '數據分析',
      nameEn: 'Data Analytics',
      description: '數據視覺化、統計分析、商業智慧',
      icon: <BarChartOutlined />,
      apiCount: 134,
      color: '#fa8c16',
      trending: true,
      featured: true,
      subcategories: ['數據視覺化', '統計報表', '預測分析', '用戶行為', '商業指標']
    },
    {
      id: 'maps-location',
      name: '地圖與定位',
      nameEn: 'Maps & Location',
      description: '地圖服務、導航、地理編碼、位置追蹤',
      icon: <GlobalOutlined />,
      apiCount: 87,
      color: '#096dd9',
      trending: false,
      featured: false,
      subcategories: ['地圖顯示', '路線規劃', '地理編碼', '位置搜尋', '距離計算']
    },
    {
      id: 'mobile',
      name: '行動應用',
      nameEn: 'Mobile Services',
      description: '推播通知、行動支付、應用分析',
      icon: <MobileOutlined />,
      apiCount: 156,
      color: '#7cb305',
      trending: true,
      featured: false,
      subcategories: ['推播通知', '行動支付', '應用分析', '設備資訊', '應用商店']
    },
    {
      id: 'social',
      name: '社群媒體',
      nameEn: 'Social Media',
      description: '社群平台整合、內容發布、用戶互動',
      icon: <TeamOutlined />,
      apiCount: 201,
      color: '#531dab',
      trending: false,
      featured: true,
      subcategories: ['內容發布', '用戶互動', '社群分析', '粉絲管理', '社群監聽']
    },
  ];

  const filteredCategories = categories
    .filter(category => {
      // 搜尋過濾
      const matchesSearch = !searchKeyword || 
        category.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        category.nameEn.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        category.description.toLowerCase().includes(searchKeyword.toLowerCase());
      
      // 分類過濾
      const matchesFilter = filterBy === 'all' || 
        (filterBy === 'trending' && category.trending) ||
        (filterBy === 'featured' && category.featured);
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'count':
          return b.apiCount - a.apiCount;
        case 'trending':
          return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const totalAPIs = categories.reduce((sum, cat) => sum + cat.apiCount, 0);
  const trendingCount = categories.filter(cat => cat.trending).length;
  const featuredCount = categories.filter(cat => cat.featured).length;

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/?category=${categoryId}`);
  };

  return (
    <PageWrapper>
      <div style={{ minHeight: '100vh'}}>
        {/* Hero Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '40px 40px',
          borderRadius: '16px',
          marginBottom: '40px',
          textAlign: 'center',
          color: 'white'
        }}>
          <AppstoreOutlined style={{ fontSize: '64px', marginBottom: '24px' }} />
          <Title level={1} style={{ color: 'white', marginBottom: '16px' }}>
            API 分類瀏覽
          </Title>
          <Paragraph style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto 32px' }}>
            探索各種類別的 API 服務，找到最適合你專案需求的解決方案
          </Paragraph>

          {/* 統計資訊 */}
          <Row gutter={[24, 24]} justify="center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <Col xs={8}>
              <Statistic 
                title="總計 API"
                value={totalAPIs}
                valueStyle={{ color: 'white', fontSize: '24px' }}
                suffix="個"
              />
            </Col>
            <Col xs={8}>
              <Statistic 
                title="熱門分類"
                value={trendingCount}
                valueStyle={{ color: 'white', fontSize: '24px' }}
                suffix="個"
              />
            </Col>
            <Col xs={8}>
              <Statistic 
                title="精選分類"
                value={featuredCount}
                valueStyle={{ color: 'white', fontSize: '24px' }}
                suffix="個"
              />
            </Col>
          </Row>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          {/* 搜尋和篩選 */}
          <Card style={{ marginBottom: '24px' }}>
            <Row gutter={[16, 16]} align="middle">
              <Col xs={24} sm={12} md={8}>
                <Search
                  placeholder="搜尋分類..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  prefix={<SearchOutlined />}
                  allowClear
                />
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Select
                  value={filterBy}
                  onChange={setFilterBy}
                  style={{ width: '100%' }}
                  prefix={<FilterOutlined />}
                >
                  <Option value="all">全部分類</Option>
                  <Option value="trending">熱門分類</Option>
                  <Option value="featured">精選分類</Option>
                </Select>
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Select
                  value={sortBy}
                  onChange={setSortBy}
                  style={{ width: '100%' }}
                  prefix={<SortAscendingOutlined />}
                >
                  <Option value="name">按名稱排序</Option>
                  <Option value="count">按 API 數量</Option>
                  <Option value="trending">按熱門程度</Option>
                </Select>
              </Col>
              <Col xs={24} sm={24} md={8}>
                <Text type="secondary">
                  找到 {filteredCategories.length} 個分類
                </Text>
              </Col>
            </Row>
          </Card>

          {/* 分類網格 */}
          {filteredCategories.length > 0 ? (
            <Row gutter={[24, 24]}>
              {filteredCategories.map((category) => (
                <Col key={category.id} xs={24} sm={12} lg={8} xl={6}>
                  <Card
                    hoverable
                    style={{ height: '100%', position: 'relative' }}
                    onClick={() => handleCategoryClick(category.id)}
                    cover={
                      <div style={{
                        background: `linear-gradient(135deg, ${category.color}20 0%, ${category.color}40 100%)`,
                        padding: '32px 24px',
                        textAlign: 'center',
                        borderBottom: `3px solid ${category.color}`
                      }}>
                        <div style={{ 
                          fontSize: '48px', 
                          color: category.color,
                          marginBottom: '16px'
                        }}>
                          {category.icon}
                        </div>
                        <Title level={4} className="category-card-title" style={{ margin: 0, color: category.color }}>
                          {category.name}
                        </Title>
                        <Text type="secondary" className="category-card-subtitle" style={{ fontSize: '12px' }}>
                          {category.nameEn}
                        </Text>
                      </div>
                    }
                    actions={[
                      <Button 
                        type="primary" 
                        icon={<ApiOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCategoryClick(category.id);
                        }}
                      >
                        瀏覽 API
                      </Button>
                    ]}
                  >
                    {/* 標籤 */}
                    <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 1 }}>
                      <Space direction="vertical" size="small">
                        {category.trending && (
                          <Tag color="red" style={{ margin: 0 }}>熱門</Tag>
                        )}
                        {category.featured && (
                          <Tag color="gold" style={{ margin: 0 }}>精選</Tag>
                        )}
                      </Space>
                    </div>

                    {/* API 數量 */}
                    <div style={{ marginBottom: '12px' }}>
                      <Badge 
                        count={category.apiCount} 
                        style={{ backgroundColor: category.color }}
                        title={`${category.apiCount} 個 API`}
                      />
                      <Text className="api-count-text" style={{ marginLeft: '8px' }}>個 API</Text>
                    </div>

                    {/* 描述 */}
                    <Paragraph 
                      className="category-description"
                      style={{ 
                        fontSize: '14px', 
                        lineHeight: '1.4',
                        marginBottom: '16px'
                      }}
                      ellipsis={{ rows: 2 }}
                    >
                      {category.description}
                    </Paragraph>

                    <Divider style={{ margin: '12px 0' }} />

                    {/* 子分類 */}
                    <div>
                      <Text strong className="services-label" style={{ fontSize: '12px' }}>
                        主要服務：
                      </Text>
                      <div style={{ marginTop: '8px' }}>
                        <Space size={4} wrap>
                          {category.subcategories.slice(0, 3).map((sub, index) => (
                            <Tag 
                              key={index} 
                              size="small"
                              style={{ 
                                fontSize: '11px',
                                border: `1px solid ${category.color}30`,
                                background: `${category.color}10`,
                                color: category.color
                              }}
                            >
                              {sub}
                            </Tag>
                          ))}
                          {category.subcategories.length > 3 && (
                            <Tag size="small" style={{ fontSize: '11px' }}>
                              +{category.subcategories.length - 3}
                            </Tag>
                          )}
                        </Space>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <Card style={{ textAlign: 'center', padding: '60px 20px' }}>
              <Empty
                image={<AppstoreOutlined style={{ fontSize: '64px', color: '#d9d9d9' }} />}
                description={
                  <div>
                    <Title level={4} style={{ color: '#999' }}>找不到符合條件的分類</Title>
                    <Paragraph style={{ color: '#999' }}>
                      請嘗試調整搜尋關鍵字或篩選條件
                    </Paragraph>
                  </div>
                }
              >
                <Button 
                  type="primary" 
                  onClick={() => {
                    setSearchKeyword('');
                    setFilterBy('all');
                  }}
                >
                  重置篩選
                </Button>
              </Empty>
            </Card>
          )}

          {/* 底部行動呼籲 */}
          <Card style={{ 
            marginTop: '48px', 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            border: 'none'
          }}>
            <HeartOutlined style={{ fontSize: '48px', color: '#ff4d4f', marginBottom: '16px' }} />
            <Title level={3}>沒有找到你需要的 API？</Title>
            <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}>
              我們持續新增更多 API 服務，或者你也可以提交你的 API 到我們的平台
            </Paragraph>
            <Space size="large">
              <Button type="primary" size="large" onClick={() => navigate('/register')}>
                提交你的 API
              </Button>
              <Button size="large" onClick={() => navigate('/')}>
                瀏覽所有 API
              </Button>
            </Space>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}

export default CategoriesPage;