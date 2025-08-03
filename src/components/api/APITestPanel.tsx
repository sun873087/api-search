import React, { useState } from 'react';
import { Card, Form, Input, Select, Button, Space, Typography, Tabs, Alert, Spin } from 'antd';
import { PlayCircleOutlined, CopyOutlined, DownloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface APITestPanelProps {
  endpoint: string;
  method: string;
}

function APITestPanel({ endpoint, method }: APITestPanelProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [requestTime, setRequestTime] = useState<number>(0);

  const handleTest = async () => {
    try {
      setLoading(true);
      const startTime = Date.now();
      
      // 模擬 API 請求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockResponse = {
        status: 200,
        statusText: 'OK',
        headers: {
          'content-type': 'application/json',
          'x-ratelimit-limit': '1000',
          'x-ratelimit-remaining': '999',
        },
        data: {
          success: true,
          data: [
            { id: 1, name: 'John Doe', email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
          ],
          total: 2,
          page: 1,
          per_page: 20,
        },
      };

      setResponse(mockResponse);
      setRequestTime(Date.now() - startTime);
    } catch (error) {
      console.error('Request failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '16px', minHeight: '600px' }}>
      {/* 左側：請求配置 */}
      <Card
        title="請求配置"
        style={{ flex: 1, height: 'fit-content' }}
        bodyStyle={{ padding: '20px' }}
      >
        <Form form={form} layout="vertical">
          {/* 認證 */}
          <Form.Item label="認證方式">
            <Select defaultValue="apikey">
              <Select.Option value="none">無需認證</Select.Option>
              <Select.Option value="apikey">API Key</Select.Option>
              <Select.Option value="bearer">Bearer Token</Select.Option>
              <Select.Option value="basic">Basic Auth</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="API Key">
            <Input.Password placeholder="輸入您的 API Key" />
          </Form.Item>

          {/* 參數 */}
          <Form.Item label="查詢參數">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Input placeholder="參數名" addonBefore="limit" defaultValue="20" />
              <Input placeholder="參數名" addonBefore="offset" defaultValue="0" />
            </Space>
          </Form.Item>

          {method === 'POST' && (
            <Form.Item label="請求體 (JSON)">
              <TextArea
                rows={6}
                placeholder='{"name": "John Doe", "email": "john@example.com"}'
              />
            </Form.Item>
          )}

          <Form.Item label="自定義標頭">
            <TextArea
              rows={3}
              placeholder="Content-Type: application/json&#10;Accept: application/json"
            />
          </Form.Item>

          <Button
            type="primary"
            icon={<PlayCircleOutlined />}
            loading={loading}
            onClick={handleTest}
            size="large"
            block
          >
            發送請求
          </Button>
        </Form>
      </Card>

      {/* 右側：響應結果 */}
      <Card
        title={
          <Space>
            <span>響應結果</span>
            {response && (
              <Space>
                <Text type="secondary">({requestTime}ms)</Text>
                <Button type="text" icon={<CopyOutlined />} size="small">
                  複製
                </Button>
                <Button type="text" icon={<DownloadOutlined />} size="small">
                  下載
                </Button>
              </Space>
            )}
          </Space>
        }
        style={{ flex: 1 }}
        bodyStyle={{ padding: '20px' }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <Spin size="large" />
            <div style={{ marginTop: '16px' }}>
              <Text>正在發送請求...</Text>
            </div>
          </div>
        ) : response ? (
          <Tabs defaultActiveKey="response">
            <Tabs.TabPane tab="響應體" key="response">
              <Alert
                message={`${response.status} ${response.statusText}`}
                type={response.status === 200 ? 'success' : 'error'}
                style={{ marginBottom: '16px' }}
              />
              <pre style={{
                background: '#f8f9fa',
                padding: '16px',
                borderRadius: '8px',
                fontSize: '12px',
                overflow: 'auto',
                maxHeight: '400px',
              }}>
                {JSON.stringify(response.data, null, 2)}
              </pre>
            </Tabs.TabPane>
            
            <Tabs.TabPane tab="響應標頭" key="headers">
              <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                {Object.entries(response.headers).map(([key, value]) => (
                  <div key={key} style={{ marginBottom: '8px' }}>
                    <Text strong>{key}:</Text> <Text code>{value as string}</Text>
                  </div>
                ))}
              </div>
            </Tabs.TabPane>

            <Tabs.TabPane tab="請求詳情" key="request">
              <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                <div style={{ marginBottom: '12px' }}>
                  <Text strong>URL:</Text>
                  <br />
                  <Text code>{method} {endpoint}</Text>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <Text strong>請求時間:</Text> {requestTime}ms
                </div>
                <div>
                  <Text strong>狀態:</Text> {response.status} {response.statusText}
                </div>
              </div>
            </Tabs.TabPane>
          </Tabs>
        ) : (
          <div style={{ textAlign: 'center', color: '#999', padding: '60px 0' }}>
            <PlayCircleOutlined style={{ fontSize: '48px', marginBottom: '16px' }} />
            <div>點擊"發送請求"開始測試 API</div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default APITestPanel;