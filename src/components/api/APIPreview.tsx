import React, { useState } from 'react';
import { 
  Card, 
  Typography, 
  Space, 
  Button, 
  Tabs, 
  Modal,
  Row,
  Col,
  Tag,
  Rate,
  Statistic,
  Divider,
  Alert
} from 'antd';
import { 
  EyeOutlined, 
  EditOutlined,
  FullscreenOutlined,
  ShareAltOutlined,
  HeartOutlined,
  DownloadOutlined,
  ApiOutlined,
  StarOutlined,
  UserOutlined
} from '@ant-design/icons';
import { APICard } from '@/components';
import type { API } from '@/types';

const { Title, Text, Paragraph } = Typography;

interface APIPreviewProps {
  apiData: Partial<API>;
  onEdit?: () => void;
  previewMode?: 'card' | 'detail' | 'both';
}

function APIPreview({ apiData, onEdit, previewMode = 'both' }: APIPreviewProps) {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [activePreviewMode, setActivePreviewMode] = useState<'card' | 'detail'>('card');

  // 生成預覽用的完整 API 數據
  const generatePreviewData = (): API => {
    return {
      id: 'preview-api',
      name: apiData.name || '示例 API',
      version: apiData.version || '1.0.0',
      shortDescription: apiData.shortDescription || '這是一個示例 API 的簡短描述',
      description: apiData.description || '這是一個完整的 API 描述，包含更多詳細信息...',
      category: apiData.category || 'other',
      protocol: apiData.protocol || 'rest',
      auth: apiData.auth || 'apikey',
      rating: 4.5,
      downloads: 1250,
      favorites: 85,
      tags: apiData.tags || ['preview', 'example'],
      provider: {
        id: 'preview-provider',
        name: '預覽提供者',
        verified: true,
      },
      pricing: {
        type: 'freemium',
        plans: [
          { name: '免費', price: 0, period: 'month', requests: 1000, features: ['基本功能'] },
          { name: '專業版', price: 29, period: 'month', requests: 50000, features: ['進階功能', '優先支援'] },
        ],
      },
      status: 'active',
      baseUrl: apiData.baseUrl || 'https://api.example.com/v1',
      documentation: {
        openApiUrl: 'https://api.example.com/openapi.json',
        readme: '完整的 API 文檔說明',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  const previewData = generatePreviewData();

  // 渲染卡片預覽
  const renderCardPreview = () => (
    <div>
      <div style={{ marginBottom: '16px', textAlign: 'center' }}>
        <Text type="secondary">API 卡片預覽</Text>
      </div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        padding: '20px',
        background: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <div style={{ width: '300px' }}>
          <APICard
            api={previewData}
            mode="default"
            favorited={false}
            onView={() => setActivePreviewMode('detail')}
            onFavorite={() => {}}
          />
        </div>
      </div>
    </div>
  );

  // 渲染詳情頁預覽
  const renderDetailPreview = () => (
    <div>
      <div style={{ marginBottom: '16px', textAlign: 'center' }}>
        <Text type="secondary">詳情頁預覽</Text>
      </div>
      
      <Card style={{ 
        border: '1px solid #e8e8e8',
        borderRadius: '12px',
        overflow: 'hidden'
      }}>
        {/* 頭部區域 */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '32px 24px',
          margin: '-24px -24px 24px -24px'
        }}>
          <Row gutter={[24, 16]} align="middle">
            <Col flex="auto">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <ApiOutlined style={{ fontSize: '32px', marginRight: '12px' }} />
                <div>
                  <Title level={2} style={{ color: 'white', margin: 0 }}>
                    {previewData.name}
                  </Title>
                  <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                    v{previewData.version}
                  </Text>
                </div>
              </div>
              <Paragraph style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '16px' }}>
                {previewData.shortDescription}
              </Paragraph>
              <Space wrap>
                {previewData.tags.map(tag => (
                  <Tag key={tag} color="rgba(255,255,255,0.2)" style={{ border: 'none' }}>
                    {tag}
                  </Tag>
                ))}
              </Space>
            </Col>
            <Col>
              <Space direction="vertical" align="center">
                <Rate disabled defaultValue={Math.floor(previewData.rating)} />
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {previewData.rating}/5.0
                </Text>
              </Space>
            </Col>
          </Row>
        </div>

        {/* 統計數據 */}
        <Row gutter={16} style={{ marginBottom: '24px' }}>
          <Col span={6}>
            <Statistic 
              title="下載量" 
              value={previewData.downloads} 
              prefix={<DownloadOutlined />}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="收藏數" 
              value={previewData.favorites} 
              prefix={<HeartOutlined />}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="瀏覽量" 
              value={1250} 
              prefix={<EyeOutlined />}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="正常運行時間" 
              value={99.9} 
              suffix="%" 
              precision={1}
            />
          </Col>
        </Row>

        <Divider />

        {/* 基本信息 */}
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Text strong>協議類型</Text>
                <div><Tag color="blue">{previewData.protocol}</Tag></div>
              </div>
              <div>
                <Text strong>認證方式</Text>
                <div><Tag color="green">{previewData.auth?.toUpperCase()}</Tag></div>
              </div>
            </Space>
          </Col>
          <Col span={12}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Text strong>提供者</Text>
                <div>
                  <Space>
                    <UserOutlined />
                    <span>{previewData.provider.name}</span>
                    {previewData.provider.verified && (
                      <Tag color="gold" icon={<StarOutlined />}>已驗證</Tag>
                    )}
                  </Space>
                </div>
              </div>
              <div>
                <Text strong>定價模式</Text>
                <div><Tag color="purple">{previewData.pricing.type}</Tag></div>
              </div>
            </Space>
          </Col>
        </Row>

        <Divider />

        {/* 描述 */}
        <div>
          <Title level={4}>API 描述</Title>
          <Paragraph>
            {previewData.description}
          </Paragraph>
        </div>
      </Card>
    </div>
  );

  // 渲染預覽內容
  const renderPreviewContent = () => {
    if (previewMode === 'card') {
      return renderCardPreview();
    } else if (previewMode === 'detail') {
      return renderDetailPreview();
    } else {
      return (
        <Tabs
          activeKey={activePreviewMode}
          onChange={(key) => setActivePreviewMode(key as 'card' | 'detail')}
          items={[
            {
              key: 'card',
              label: '卡片預覽',
              children: renderCardPreview(),
            },
            {
              key: 'detail',
              label: '詳情預覽',
              children: renderDetailPreview(),
            },
          ]}
        />
      );
    }
  };

  return (
    <div>
      <Card
        title={
          <Space>
            <EyeOutlined />
            <span>API 預覽</span>
          </Space>
        }
        extra={
          <Space>
            <Button 
              type="text" 
              icon={<EditOutlined />}
              onClick={onEdit}
            >
              編輯
            </Button>
            <Button 
              type="text" 
              icon={<ShareAltOutlined />}
              onClick={() => {
                // 分享功能
                navigator.clipboard.writeText(window.location.href);
                // message.success('預覽鏈接已複製到剪貼板');
              }}
            >
              分享
            </Button>
            <Button 
              type="primary"
              icon={<FullscreenOutlined />}
              onClick={() => setPreviewVisible(true)}
            >
              全屏預覽
            </Button>
          </Space>
        }
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <Alert
          message="預覽提示"
          description="這是根據您填寫的信息生成的 API 預覽效果。實際顯示可能會根據平台主題和設置有所不同。"
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
        />

        {renderPreviewContent()}
      </Card>

      {/* 全屏預覽模態框 */}
      <Modal
        title="全屏預覽"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button key="edit" icon={<EditOutlined />} onClick={onEdit}>
            編輯信息
          </Button>,
          <Button key="close" onClick={() => setPreviewVisible(false)}>
            關閉
          </Button>,
        ]}
        width="90%"
        style={{ top: 20 }}
      >
        <div style={{ maxHeight: '70vh', overflow: 'auto' }}>
          {renderPreviewContent()}
        </div>
      </Modal>
    </div>
  );
}

export default APIPreview;