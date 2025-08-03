import React, { useState } from 'react';
import { Card, Typography, Menu, Layout, Tag, Button, Space, Collapse, Input } from 'antd';
import { ApiOutlined, SearchOutlined, CopyOutlined, PlayCircleOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Sider, Content } = Layout;
const { Panel } = Collapse;
const { Search } = Input;

interface APIDocumentationProps {
  apiId: string;
}

function APIDocumentation({ apiId }: APIDocumentationProps) {
  const [selectedEndpoint, setSelectedEndpoint] = useState('get-users');
  const [searchText, setSearchText] = useState('');

  // 模擬 API 端點數據
  const endpoints = [
    {
      key: 'get-users',
      method: 'GET',
      path: '/users',
      summary: '獲取用戶列表',
      description: '獲取系統中所有用戶的列表信息',
      tags: ['Users'],
    },
    {
      key: 'create-user',
      method: 'POST',
      path: '/users',
      summary: '創建新用戶',
      description: '在系統中創建一個新的用戶帳戶',
      tags: ['Users'],
    },
    {
      key: 'get-user',
      method: 'GET',
      path: '/users/{id}',
      summary: '獲取用戶詳情',
      description: '根據用戶ID獲取特定用戶的詳細信息',
      tags: ['Users'],
    },
    {
      key: 'update-user',
      method: 'PUT',
      path: '/users/{id}',
      summary: '更新用戶信息',
      description: '更新指定用戶的信息',
      tags: ['Users'],
    },
  ];

  const getMethodColor = (method: string) => {
    const colors = {
      GET: 'blue',
      POST: 'green',
      PUT: 'orange',
      DELETE: 'red',
      PATCH: 'purple',
    };
    return colors[method as keyof typeof colors] || 'default';
  };

  const menuItems = endpoints.map(endpoint => ({
    key: endpoint.key,
    label: (
      <div style={{ padding: '4px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Tag color={getMethodColor(endpoint.method)} style={{ margin: 0, fontSize: '11px' }}>
            {endpoint.method}
          </Tag>
          <Text code style={{ fontSize: '12px' }}>{endpoint.path}</Text>
        </div>
        <Text style={{ fontSize: '12px', color: '#666' }}>{endpoint.summary}</Text>
      </div>
    ),
  }));

  const selectedEndpointData = endpoints.find(e => e.key === selectedEndpoint);

  return (
    <Layout style={{ background: 'transparent', minHeight: '600px' }}>
      {/* 左側端點導航 */}
      <Sider
        theme="light"
        width={300}
        style={{
          background: '#fff',
          borderRadius: '12px',
          marginRight: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <div style={{ padding: '16px' }}>
          <Title level={5} style={{ margin: '0 0 16px 0' }}>API 端點</Title>
          <Search
            placeholder="搜尋端點..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ marginBottom: '16px' }}
            size="small"
          />
          <Menu
            mode="inline"
            selectedKeys={[selectedEndpoint]}
            items={menuItems}
            onClick={({ key }) => setSelectedEndpoint(key)}
            style={{ border: 'none' }}
          />
        </div>
      </Sider>

      {/* 右側端點詳情 */}
      <Content>
        <Card
          style={{
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
          bodyStyle={{ padding: '24px' }}
        >
          {selectedEndpointData && (
            <div>
              {/* 端點標題 */}
              <div style={{ marginBottom: '24px' }}>
                <Space align="start" style={{ marginBottom: '12px' }}>
                  <Tag color={getMethodColor(selectedEndpointData.method)} style={{ fontSize: '14px', padding: '4px 12px' }}>
                    {selectedEndpointData.method}
                  </Tag>
                  <Text code style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    {selectedEndpointData.path}
                  </Text>
                  <Button type="text" icon={<CopyOutlined />} size="small" />
                </Space>
                <Title level={4} style={{ margin: '0 0 8px 0' }}>
                  {selectedEndpointData.summary}
                </Title>
                <Paragraph style={{ color: '#666' }}>
                  {selectedEndpointData.description}
                </Paragraph>
              </div>

              {/* 詳細文檔 */}
              <Collapse defaultActiveKey={['parameters', 'response']} ghost>
                <Panel header="參數" key="parameters">
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    <Text strong>查詢參數：</Text>
                    <div style={{ marginTop: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                        <Text code>limit</Text>
                        <Text type="secondary">整數，可選，默認值：20</Text>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                        <Text code>offset</Text>
                        <Text type="secondary">整數，可選，默認值：0</Text>
                      </div>
                    </div>
                  </div>
                </Panel>

                <Panel header="響應" key="response">
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    <Text strong>200 OK：</Text>
                    <pre style={{ 
                      background: '#fff', 
                      padding: '12px', 
                      borderRadius: '6px', 
                      marginTop: '8px',
                      border: '1px solid #e1e1e1',
                      fontSize: '12px'
                    }}>
{`{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "per_page": 20
}`}
                    </pre>
                  </div>
                </Panel>

                <Panel header="代碼範例" key="examples">
                  <Collapse size="small">
                    <Panel header="JavaScript" key="js">
                      <pre style={{ 
                        background: '#f8f9fa', 
                        padding: '12px', 
                        borderRadius: '6px',
                        fontSize: '12px'
                      }}>
{`fetch('/api/users?limit=10&offset=0')
  .then(response => response.json())
  .then(data => console.log(data));`}
                      </pre>
                    </Panel>
                    <Panel header="Python" key="python">
                      <pre style={{ 
                        background: '#f8f9fa', 
                        padding: '12px', 
                        borderRadius: '6px',
                        fontSize: '12px'
                      }}>
{`import requests

response = requests.get('/api/users', params={'limit': 10, 'offset': 0})
data = response.json()`}
                      </pre>
                    </Panel>
                    <Panel header="cURL" key="curl">
                      <pre style={{ 
                        background: '#f8f9fa', 
                        padding: '12px', 
                        borderRadius: '6px',
                        fontSize: '12px'
                      }}>
{`curl -X GET "/api/users?limit=10&offset=0" \\
  -H "Content-Type: application/json"`}
                      </pre>
                    </Panel>
                  </Collapse>
                </Panel>
              </Collapse>

              {/* 測試按鈕 */}
              <div style={{ marginTop: '24px', textAlign: 'center' }}>
                <Button type="primary" icon={<PlayCircleOutlined />} size="large">
                  測試此端點
                </Button>
              </div>
            </div>
          )}
        </Card>
      </Content>
    </Layout>
  );
}

export default APIDocumentation;