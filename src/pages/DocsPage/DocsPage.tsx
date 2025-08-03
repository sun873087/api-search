import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Typography, 
  Card, 
  Row, 
  Col, 
  Anchor, 
  Divider, 
  Steps, 
  Alert,
  Tag,
  Space,
  Button,
  Collapse
} from 'antd';
import { 
  BookOutlined, 
  ApiOutlined, 
  CodeOutlined, 
  QuestionCircleOutlined,
  ThunderboltOutlined,
  SafetyOutlined,
  SettingOutlined,
  LinkOutlined
} from '@ant-design/icons';
import { PageWrapper } from '@/components';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

function DocsPage() {
  const { t } = useTranslation();
  const [activeAnchor, setActiveAnchor] = useState('getting-started');

  const anchorItems = [
    {
      key: 'getting-started',
      href: '#getting-started',
      title: '快速開始',
    },
    {
      key: 'authentication',
      href: '#authentication',
      title: '身份驗證',
    },
    {
      key: 'making-requests',
      href: '#making-requests',
      title: '發送請求',
    },
    {
      key: 'response-format',
      href: '#response-format',
      title: '回應格式',
    },
    {
      key: 'error-handling',
      href: '#error-handling',
      title: '錯誤處理',
    },
    {
      key: 'rate-limiting',
      href: '#rate-limiting',
      title: '請求限制',
    },
    {
      key: 'sdk-libraries',
      href: '#sdk-libraries',
      title: 'SDK 與程式庫',
    },
    {
      key: 'faq',
      href: '#faq',
      title: '常見問題',
    },
  ];

  const steps = [
    {
      title: '註冊帳號',
      description: '在 API Hub 創建免費開發者帳號',
      icon: <BookOutlined />,
    },
    {
      title: '獲取 API Key',
      description: '在控制台生成你的 API 金鑰',
      icon: <SafetyOutlined />,
    },
    {
      title: '選擇 API',
      description: '瀏覽並選擇符合需求的 API',
      icon: <ApiOutlined />,
    },
    {
      title: '開始開發',
      description: '使用文檔和範例開始整合',
      icon: <CodeOutlined />,
    },
  ];

  const faqData = [
    {
      key: '1',
      label: '如何獲取 API 金鑰？',
      children: (
        <div>
          <Paragraph>
            1. 登入你的 API Hub 帳號<br/>
            2. 前往「設定」頁面<br/>
            3. 點擊「生成新的 API 金鑰」<br/>
            4. 複製並安全保存你的金鑰
          </Paragraph>
          <Alert
            message="安全提醒"
            description="請不要在客戶端程式碼中暴露你的 API 金鑰，建議在伺服器端使用。"
            type="warning"
            showIcon
          />
        </div>
      ),
    },
    {
      key: '2',
      label: '有請求次數限制嗎？',
      children: (
        <Paragraph>
          是的，我們有以下限制：<br/>
          • 免費方案：每小時 1,000 次請求<br/>
          • 基礎方案：每小時 10,000 次請求<br/>
          • 專業方案：每小時 100,000 次請求<br/>
          • 企業方案：無限制請求
        </Paragraph>
      ),
    },
    {
      key: '3',
      label: '支援哪些程式語言？',
      children: (
        <Paragraph>
          我們提供多種程式語言的 SDK：<br/>
          • JavaScript/Node.js<br/>
          • Python<br/>
          • Java<br/>
          • C#<br/>
          • PHP<br/>
          • Go<br/>
          • Swift<br/>
          • Kotlin
        </Paragraph>
      ),
    },
    {
      key: '4',
      label: '如何處理錯誤回應？',
      children: (
        <Paragraph>
          所有錯誤都會返回標準的 HTTP 狀態碼和 JSON 格式的錯誤訊息。
          請參考「錯誤處理」章節獲得詳細資訊。
        </Paragraph>
      ),
    },
  ];

  return (
    <PageWrapper>
      <div style={{ minHeight: '100vh' }}>
        {/* Hero Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '60px 0',
          borderRadius: '16px',
          marginBottom: '40px',
          color: 'white',
          textAlign: 'center'
        }}>
          <BookOutlined style={{ fontSize: '64px', marginBottom: '24px' }} />
          <Title level={1} style={{ color: 'white', marginBottom: '16px' }}>
            API 開發文檔
          </Title>
          <Paragraph style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto' }}>
            完整的 API 整合指南，幫助你快速開始使用我們的服務
          </Paragraph>
        </div>

        <Row gutter={[24, 24]} style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          {/* 左側導航 - 桌面版顯示 */}
          <Col xs={0} lg={6}>
            <Card style={{ position: 'sticky', top: '24px' }}>
              <Title level={4} style={{ marginBottom: '16px' }}>
                <BookOutlined style={{ marginRight: '8px' }} />
                目錄
              </Title>
              <Anchor
                items={anchorItems}
                getCurrentAnchor={() => activeAnchor}
                onChange={(currentActiveLink) => {
                  setActiveAnchor(currentActiveLink.replace('#', ''));
                }}
              />
            </Card>
          </Col>

          {/* 主要內容 */}
          <Col xs={24} lg={18}>
            {/* 手機版目錄 */}
            <Card style={{ marginBottom: '24px', display: 'block' }} className="mobile-toc" 
                  bodyStyle={{ display: 'block' }}>
              <style>{`
                @media (min-width: 992px) {
                  .mobile-toc {
                    display: none !important;
                  }
                }
                .mobile-toc .ant-anchor {
                  max-height: 200px;
                  overflow-y: auto;
                }
                .mobile-toc .ant-anchor-wrapper {
                  background: transparent;
                }
              `}</style>
              <Collapse size="small" ghost>
                <Panel header={
                  <Space>
                    <BookOutlined />
                    <Text strong>目錄</Text>
                  </Space>
                } key="toc">
                  <Anchor
                    items={anchorItems}
                    getCurrentAnchor={() => activeAnchor}
                    onChange={(currentActiveLink) => {
                      setActiveAnchor(currentActiveLink.replace('#', ''));
                    }}
                  />
                </Panel>
              </Collapse>
            </Card>
            {/* 快速開始 */}
            <Card id="getting-started" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <ThunderboltOutlined style={{ marginRight: '8px', color: '#52c41a' }} />
                快速開始
              </Title>
              
              <Paragraph>
                歡迎使用 API Hub！這份指南將幫助你在幾分鐘內開始使用我們的 API 服務。
              </Paragraph>

              <Steps
                direction="vertical"
                current={-1}
                items={steps}
                style={{ marginTop: '24px' }}
              />
            </Card>

            {/* 身份驗證 */}
            <Card id="authentication" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <SafetyOutlined style={{ marginRight: '8px', color: '#faad14' }} />
                身份驗證
              </Title>
              
              <Paragraph>
                所有 API 請求都需要包含有效的 API 金鑰。你可以通過以下方式進行身份驗證：
              </Paragraph>

              <Title level={4}>API 金鑰驗證</Title>
              <Paragraph>
                在請求標頭中包含你的 API 金鑰：
              </Paragraph>
              
              <Card style={{ background: '#f6f8fa', border: '1px solid #e1e4e8' }}>
                <pre style={{ 
                  margin: 0, 
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#24292e',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
{`curl -H "Authorization: Bearer YOUR_API_KEY" \\
     -H "Content-Type: application/json" \\
     https://api.apihub.com/v1/endpoint`}
                </pre>
              </Card>

              <Alert
                message="API 金鑰安全"
                description="請妥善保管你的 API 金鑰，不要在客戶端程式碼中暴露它們。建議使用環境變數來儲存金鑰。"
                type="warning"
                showIcon
                style={{ marginTop: '16px' }}
              />
            </Card>

            {/* 發送請求 */}
            <Card id="making-requests" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <ApiOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
                發送請求
              </Title>
              
              <Paragraph>
                所有 API 端點都支援 RESTful 設計原則。以下是一些基本範例：
              </Paragraph>

              <Title level={4}>GET 請求範例</Title>
              <Card style={{ background: '#f6f8fa', border: '1px solid #e1e4e8', marginBottom: '16px' }}>
                <pre style={{ 
                  margin: 0, 
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#24292e',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
{`// JavaScript
fetch('https://api.apihub.com/v1/apis', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));`}
                </pre>
              </Card>

              <Title level={4}>POST 請求範例</Title>
              <Card style={{ background: '#f6f8fa', border: '1px solid #e1e4e8' }}>
                <pre style={{ 
                  margin: 0, 
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#24292e',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
{`// JavaScript
fetch('https://api.apihub.com/v1/apis', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'My API',
    description: 'API description'
  })
})
.then(response => response.json())
.then(data => console.log(data));`}
                </pre>
              </Card>
            </Card>

            {/* 回應格式 */}
            <Card id="response-format" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <CodeOutlined style={{ marginRight: '8px', color: '#722ed1' }} />
                回應格式
              </Title>
              
              <Paragraph>
                所有 API 回應都使用 JSON 格式，並遵循一致的結構：
              </Paragraph>

              <Title level={4}>成功回應</Title>
              <Card style={{ background: '#f6f8fa', border: '1px solid #e1e4e8', marginBottom: '16px' }}>
                <pre style={{ 
                  margin: 0, 
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#24292e',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
{`{
  "success": true,
  "data": {
    // 回應資料
  },
  "message": "操作成功",
  "timestamp": "2023-12-01T10:00:00Z"
}`}
                </pre>
              </Card>

              <Title level={4}>錯誤回應</Title>
              <Card style={{ background: '#f6f8fa', border: '1px solid #e1e4e8' }}>
                <pre style={{ 
                  margin: 0, 
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#24292e',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
{`{
  "success": false,
  "error": {
    "code": "INVALID_API_KEY",
    "message": "提供的 API 金鑰無效"
  },
  "timestamp": "2023-12-01T10:00:00Z"
}`}
                </pre>
              </Card>
            </Card>

            {/* 錯誤處理 */}
            <Card id="error-handling" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <QuestionCircleOutlined style={{ marginRight: '8px', color: '#ff4d4f' }} />
                錯誤處理
              </Title>
              
              <Paragraph>
                API 使用標準 HTTP 狀態碼來表示請求的結果：
              </Paragraph>

              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="green">200</Tag>
                      <Text>請求成功</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="blue">201</Tag>
                      <Text>資源創建成功</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="orange">400</Tag>
                      <Text>請求參數錯誤</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="red">401</Tag>
                      <Text>身份驗證失敗</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="red">403</Tag>
                      <Text>權限不足</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="red">404</Tag>
                      <Text>資源不存在</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="red">429</Tag>
                      <Text>請求次數過多</Text>
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card size="small">
                    <Space>
                      <Tag color="red">500</Tag>
                      <Text>伺服器錯誤</Text>
                    </Space>
                  </Card>
                </Col>
              </Row>
            </Card>

            {/* 請求限制 */}
            <Card id="rate-limiting" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <SettingOutlined style={{ marginRight: '8px', color: '#13c2c2' }} />
                請求限制
              </Title>
              
              <Paragraph>
                為了確保服務穩定性，我們對 API 請求實施了速率限制：
              </Paragraph>

              <Row gutter={[16, 16]}>
                <Col xs={24} md={6}>
                  <Card style={{ textAlign: 'center' }}>
                    <Title level={4} style={{ color: '#52c41a' }}>免費</Title>
                    <Paragraph>1,000 次/小時</Paragraph>
                  </Card>
                </Col>
                <Col xs={24} md={6}>
                  <Card style={{ textAlign: 'center' }}>
                    <Title level={4} style={{ color: '#1890ff' }}>基礎</Title>
                    <Paragraph>10,000 次/小時</Paragraph>
                  </Card>
                </Col>
                <Col xs={24} md={6}>
                  <Card style={{ textAlign: 'center' }}>
                    <Title level={4} style={{ color: '#faad14' }}>專業</Title>
                    <Paragraph>100,000 次/小時</Paragraph>
                  </Card>
                </Col>
                <Col xs={24} md={6}>
                  <Card style={{ textAlign: 'center' }}>
                    <Title level={4} style={{ color: '#722ed1' }}>企業</Title>
                    <Paragraph>無限制</Paragraph>
                  </Card>
                </Col>
              </Row>

              <Alert
                message="超出限制時的處理"
                description="當超出請求限制時，API 會返回 429 狀態碼。建議在應用程式中實作重試機制。"
                type="info"
                showIcon
                style={{ marginTop: '16px' }}
              />
            </Card>

            {/* SDK 與程式庫 */}
            <Card id="sdk-libraries" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <LinkOutlined style={{ marginRight: '8px', color: '#eb2f96' }} />
                SDK 與程式庫
              </Title>
              
              <Paragraph>
                我們提供多種程式語言的官方 SDK，讓整合更加簡單：
              </Paragraph>

              <Row gutter={[16, 16]}>
                {[
                  { name: 'JavaScript', version: 'v2.1.0', color: '#f7df1e' },
                  { name: 'Python', version: 'v1.8.2', color: '#3776ab' },
                  { name: 'Java', version: 'v1.5.0', color: '#ed8b00' },
                  { name: 'C#', version: 'v1.3.1', color: '#239120' },
                  { name: 'PHP', version: 'v2.0.0', color: '#777bb4' },
                  { name: 'Go', version: 'v1.2.0', color: '#00add8' },
                ].map((sdk) => (
                  <Col key={sdk.name} xs={24} sm={12} lg={8}>
                    <Card size="small" hoverable>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Text strong>{sdk.name}</Text>
                          <Tag color={sdk.color}>{sdk.version}</Tag>
                        </div>
                        <Button type="link" size="small" style={{ padding: 0 }}>
                          查看文檔
                        </Button>
                      </Space>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card>

            {/* 常見問題 */}
            <Card id="faq" style={{ marginBottom: '24px' }}>
              <Title level={2}>
                <QuestionCircleOutlined style={{ marginRight: '8px', color: '#fa541c' }} />
                常見問題
              </Title>
              
              <Collapse items={faqData} defaultActiveKey={['1']} />
            </Card>
          </Col>
        </Row>
      </div>
    </PageWrapper>
  );
}

export default DocsPage;