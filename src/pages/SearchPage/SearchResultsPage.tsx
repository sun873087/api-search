import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Typography, Space, Tag, Row, Col, Layout, Spin, Pagination, Select, Button, Drawer } from 'antd';
import { ApiOutlined, FilterOutlined } from '@ant-design/icons';
import { PageWrapper, AdvancedSearchBar, CollapsibleSearchFilters, APICard } from '@/components';
import { useSearch } from '@/hooks';

const { Title, Paragraph } = Typography;
const { Sider, Content } = Layout;

function SearchResultsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const queryFromUrl = searchParams.get('q') || '';

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);
  
  const {
    keyword,
    loading,
    error,
    results,
    totalResults,
    searchTime,
    filters,
    sort,
    pagination,
    updateKeyword,
    updateFilters,
    updateSort,
    updatePagination,
    resetFilters,
    search,
  } = useSearch({
    initialKeyword: queryFromUrl,
  });

  // 當 URL 參數變化時，更新搜尋
  useEffect(() => {
    if (queryFromUrl && queryFromUrl !== keyword) {
      updateKeyword(queryFromUrl);
      search(queryFromUrl);
    }
  }, [queryFromUrl]);

  const handleSearch = (value: string) => {
    if (value.trim()) {
      const trimmedValue = value.trim();
      updateKeyword(trimmedValue);
      search(trimmedValue);
      // 更新 URL
      setSearchParams({ q: trimmedValue });
    }
  };

  const handleInputChange = (value: string) => {
    updateKeyword(value);
  };

  const handleTagClick = (tag: string) => {
    updateKeyword(tag);
    search(tag);
    setSearchParams({ q: tag });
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
        {/* 簡化的搜尋區域 */}
        <div 
          style={{ 
            background: '#f8f9fa',
            padding: '24px 32px',
            borderRadius: '8px',
            marginBottom: '32px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
          }}
        >
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <AdvancedSearchBar
              value={keyword}
              onSearch={handleSearch}
              onChange={handleInputChange}
              loading={loading}
              size="middle"
              showFilters={false}
              style={{
                boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
              }}
            />
          </div>
        </div>

        {/* 搜尋結果區域 */}
        <div style={{ marginTop: '40px' }}>
          <Layout style={{ background: 'transparent' }}>
            {/* 左側篩選器 */}
            {!isMobile && (
              <Sider
                theme="light"
                width={280}
                collapsed={collapsed}
                collapsedWidth={0}
                style={{
                  background: '#fff',
                  borderRadius: '12px',
                  marginRight: '24px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  minHeight: '600px',
                }}
                breakpoint="lg"
                onBreakpoint={(broken) => {
                  setCollapsed(broken);
                }}
              >
                <div style={{ padding: '16px' }}>
                  <CollapsibleSearchFilters
                    filters={filters}
                    onFiltersChange={updateFilters}
                    onReset={resetFilters}
                    loading={loading}
                  />
                </div>
              </Sider>
            )}

            {/* 右側搜尋結果 */}
            <Content>
              <Spin spinning={loading} size="large">
                <div style={{
                  background: '#fff',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  minHeight: '600px',
                }}>
                  {error ? (
                    <div style={{ textAlign: 'center', color: '#ff4d4f', marginTop: '100px' }}>
                      <Title level={4} style={{ color: '#ff4d4f' }}>搜尋錯誤</Title>
                      <Paragraph>{error}</Paragraph>
                    </div>
                  ) : (
                    <>
                      {/* 搜尋結果標題 - 只在有結果時顯示 */}
                      {results && results.items && results.items.length > 0 && (
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '24px',
                          borderBottom: '1px solid #f0f0f0',
                          paddingBottom: '16px',
                        }}>
                          <div>
                            <Title level={4} style={{ margin: 0 }}>
                              搜尋結果 "{keyword}"
                            </Title>
                            <Paragraph style={{ margin: '4px 0 0 0', color: '#666' }}>
                              找到 {totalResults} 個結果
                              {searchTime > 0 && ` (${searchTime} 秒)`}
                            </Paragraph>
                          </div>
                          <Space>
                            <Button
                              type="text"
                              icon={<FilterOutlined />}
                              onClick={() => {
                                if (isMobile) {
                                  setDrawerVisible(true);
                                } else {
                                  setCollapsed(!collapsed);
                                }
                              }}
                              style={{ 
                                display: (isMobile || collapsed) ? 'inline-flex' : 'none',
                                marginRight: '8px'
                              }}
                            >
                              篩選器
                            </Button>
                            <span style={{ color: '#666', marginRight: '8px' }}>排序</span>
                            <Select
                              value={`${sort.field}-${sort.order}`}
                              onChange={(value) => {
                                const [field, order] = value.split('-');
                                updateSort({ field: field as any, order: order as any });
                              }}
                              style={{ width: '150px' }}
                              size="small"
                            >
                              <Select.Option value="relevance-desc">相關性</Select.Option>
                              <Select.Option value="rating-desc">評分高到低</Select.Option>
                              <Select.Option value="rating-asc">評分低到高</Select.Option>
                              <Select.Option value="downloads-desc">下載量高到低</Select.Option>
                              <Select.Option value="downloads-asc">下載量低到高</Select.Option>
                              <Select.Option value="favorites-desc">收藏數高到低</Select.Option>
                              <Select.Option value="name-asc">名稱 A-Z</Select.Option>
                            </Select>
                          </Space>
                        </div>
                      )}

                      {/* 搜尋結果列表 */}
                      {results && results.items && results.items.length > 0 ? (
                        <Row gutter={[16, 16]}>
                          {results.items.map((item) => (
                            <Col key={item.id} xs={24} sm={12} lg={8} xl={6}>
                              <APICard
                                api={{
                                  id: item.id,
                                  name: item.name,
                                  shortDescription: item.shortDescription,
                                  category: item.category,
                                  protocol: item.protocol,
                                  auth: item.auth,
                                  rating: item.rating,
                                  downloads: item.downloads,
                                  favorites: item.favorites,
                                  tags: item.tags,
                                  provider: item.provider,
                                  pricing: item.pricing,
                                }}
                                mode="default"
                                onView={(id) => navigate(`/api/${id}`)}
                                onFavorite={(id) => console.log('Favorite API:', id)}
                              />
                            </Col>
                          ))}
                        </Row>
                      ) : keyword.trim() ? (
                        <div style={{ 
                          textAlign: 'center', 
                          marginTop: '60px',
                          padding: '48px',
                          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                          borderRadius: '16px',
                          border: '1px solid #e8e8e8'
                        }}>
                          <ApiOutlined style={{ 
                            fontSize: '72px', 
                            marginBottom: '24px',
                            color: '#1890ff',
                            opacity: 0.6
                          }} />
                          <div className="no-results-title" style={{ 
                            fontSize: '20px', 
                            fontWeight: '600',
                            marginBottom: '12px'
                          }}>
                            找不到符合 "{keyword}" 的 API
                          </div>
                          <div className="no-results-subtitle" style={{ 
                            fontSize: '14px',
                            marginBottom: '32px',
                            lineHeight: '1.6'
                          }}>
                            沒有找到符合您搜尋條件的 API，請嘗試以下建議：
                          </div>
                          
                          {/* 搜尋建議 */}
                          <div className="search-suggestions-box" style={{ 
                            borderRadius: '12px',
                            padding: '24px',
                            marginBottom: '32px',
                            textAlign: 'left'
                          }}>
                            <div className="suggestions-title" style={{ 
                              fontSize: '16px', 
                              fontWeight: '500',
                              marginBottom: '16px',
                              textAlign: 'center'
                            }}>
                              💡 搜尋建議
                            </div>
                            <ul className="suggestions-list" style={{ 
                              margin: 0, 
                              paddingLeft: '20px',
                              lineHeight: '1.8'
                            }}>
                              <li>檢查關鍵字的拼寫是否正確</li>
                              <li>嘗試使用更簡單或更常見的詞彙</li>
                              <li>使用同義詞或相關的技術術語</li>
                              <li>減少搜尋條件或移除一些篩選器</li>
                              <li>瀏覽不同的 API 分類</li>
                            </ul>
                          </div>

                          {/* 熱門搜尋關鍵字 */}
                          <div style={{ marginBottom: '32px' }}>
                            <div className="popular-searches-title" style={{ 
                              fontSize: '14px',
                              marginBottom: '12px'
                            }}>
                              🔥 試試這些熱門搜尋：
                            </div>
                            <Space wrap size="small">
                              {['AI', 'Payment', 'Authentication', 'Database', 'Image', 'Email'].map(tag => (
                                <Tag 
                                  key={tag}
                                  style={{ 
                                    cursor: 'pointer',
                                    padding: '4px 12px',
                                    borderRadius: '16px',
                                    border: '1px solid #1890ff',
                                    color: '#1890ff',
                                    background: 'rgba(24, 144, 255, 0.1)'
                                  }}
                                  onClick={() => handleTagClick(tag)}
                                >
                                  {tag}
                                </Tag>
                              ))}
                            </Space>
                          </div>

                          {/* 行動按鈕 */}
                          <div style={{ marginTop: '24px' }}>
                            <Space size="large" wrap>
                              <Button 
                                type="primary" 
                                size="large"
                                onClick={() => navigate('/')}
                                style={{ 
                                  borderRadius: '8px',
                                  padding: '8px 24px',
                                  height: 'auto'
                                }}
                              >
                                🔍 重新搜尋
                              </Button>
                              <Button 
                                size="large"
                                onClick={() => navigate('/categories')}
                                style={{ 
                                  borderRadius: '8px',
                                  padding: '8px 24px',
                                  height: 'auto'
                                }}
                              >
                                📂 瀏覽分類
                              </Button>
                              <Button 
                                size="large"
                                onClick={() => navigate('/')}
                                style={{ 
                                  borderRadius: '8px',
                                  padding: '8px 24px',
                                  height: 'auto'
                                }}
                              >
                                🏠 返回首頁
                              </Button>
                            </Space>
                          </div>

                          {/* 聯絡我們 */}
                          <div style={{ 
                            marginTop: '32px',
                            padding: '16px',
                            background: 'rgba(24, 144, 255, 0.05)',
                            borderRadius: '8px',
                            border: '1px solid rgba(24, 144, 255, 0.2)'
                          }}>
                            <div className="contact-us-title" style={{ 
                              fontSize: '14px', 
                              color: '#1890ff',
                              marginBottom: '8px',
                              fontWeight: '500'
                            }}>
                              📧 找不到您需要的 API？
                            </div>
                            <div className="contact-us-subtitle" style={{ 
                              fontSize: '13px'
                            }}>
                              告訴我們您的需求，我們會盡快新增相關的 API 服務
                            </div>
                          </div>
                        </div>
                      ) : (
                        // 沒有關鍵字時顯示的內容
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                          <ApiOutlined style={{ fontSize: '48px', color: '#ccc', marginBottom: '16px' }} />
                          <Title level={4} style={{ color: '#999' }}>請輸入搜尋關鍵字</Title>
                        </div>
                      )}

                      {/* 分頁 */}
                      {results && results.items.length > 0 && results.totalPages > 1 && (
                        <div style={{ 
                          textAlign: 'center', 
                          marginTop: '32px',
                          borderTop: '1px solid #f0f0f0',
                          paddingTop: '24px'
                        }}>
                          <Pagination
                            current={pagination.page}
                            pageSize={pagination.pageSize}
                            total={totalResults}
                            showSizeChanger
                            showQuickJumper
                            showTotal={(total, range) => 
                              `${range[0]}-${range[1]} 共 ${total} 個結果`
                            }
                            pageSizeOptions={['10', '20', '50', '100']}
                            onChange={(page, pageSize) => {
                              updatePagination({ page, pageSize });
                            }}
                            onShowSizeChange={(current, size) => {
                              updatePagination({ page: 1, pageSize: size });
                            }}
                            size="default"
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </Spin>
            </Content>
          </Layout>
        </div>

        {/* 手機版篩選器 Drawer */}
        <Drawer
          title={
            <Space>
              <FilterOutlined />
              <span>篩選器</span>
            </Space>
          }
          placement="left"
          width={320}
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
          style={{
            display: isMobile ? 'block' : 'none'
          }}
        >
          <CollapsibleSearchFilters
            filters={filters}
            onFiltersChange={updateFilters}
            onReset={resetFilters}
            loading={loading}
          />
        </Drawer>
      </div>
    </PageWrapper>
  );
}

export default SearchResultsPage;