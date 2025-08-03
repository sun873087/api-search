import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Space, 
  Button, 
  Tabs, 
  Alert,
  Spin,
  Modal,
  List,
  Tag,
  Tooltip,
  message
} from 'antd';
import { 
  PlayCircleOutlined, 
  CopyOutlined, 
  HistoryOutlined,
  ReloadOutlined,
  EyeOutlined,
  DeleteOutlined,
  SendOutlined
} from '@ant-design/icons';
import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';

const { Title, Text } = Typography;

interface RequestConfig {
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: any;
  auth?: any;
}

interface RequestPreviewProps {
  config: RequestConfig;
  onSend?: (config: RequestConfig) => Promise<any>;
  loading?: boolean;
  disabled?: boolean;
}

interface RequestHistory {
  id: string;
  timestamp: number;
  config: RequestConfig;
  response?: any;
  status?: 'success' | 'error';
  duration?: number;
}

function RequestPreview({ 
  config, 
  onSend, 
  loading = false, 
  disabled = false 
}: RequestPreviewProps) {
  const [sending, setSending] = useState(false);
  const [history, setHistory] = useState<RequestHistory[]>([]);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // 從本地存儲加載歷史記錄
  useEffect(() => {
    const savedHistory = localStorage.getItem('api-request-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to load request history:', error);
      }
    }
  }, []);

  // 保存歷史記錄到本地存儲
  const saveHistory = (newHistory: RequestHistory[]) => {
    setHistory(newHistory);
    localStorage.setItem('api-request-history', JSON.stringify(newHistory.slice(0, 50))); // 只保留最近50條
  };

  // 生成請求預覽內容
  const generateRequestPreview = () => {
    const { method, url, headers, body } = config;
    
    let preview = `${method.toUpperCase()} ${url}\n\n`;
    
    // 添加 headers
    if (headers && Object.keys(headers).length > 0) {
      Object.entries(headers).forEach(([key, value]) => {
        preview += `${key}: ${value}\n`;
      });
      preview += '\n';
    }
    
    // 添加 body
    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      preview += typeof body === 'string' ? body : JSON.stringify(body, null, 2);
    }
    
    return preview;
  };

  // 生成 cURL 命令
  const generateCurlCommand = () => {
    const { method, url, headers, body } = config;
    
    let curl = `curl -X ${method.toUpperCase()} "${url}"`;
    
    // 添加 headers
    if (headers) {
      Object.entries(headers).forEach(([key, value]) => {
        curl += ` \\\n  -H "${key}: ${value}"`;
      });
    }
    
    // 添加 body
    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      const bodyString = typeof body === 'string' ? body : JSON.stringify(body);
      curl += ` \\\n  -d '${bodyString}'`;
    }
    
    return curl;
  };

  // 發送請求
  const handleSend = async (retryFromHistory?: RequestConfig) => {
    const requestConfig = retryFromHistory || config;
    setSending(true);
    const startTime = Date.now();
    
    try {
      const response = await onSend?.(requestConfig);
      const duration = Date.now() - startTime;
      
      // 添加到歷史記錄
      const historyItem: RequestHistory = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        config: requestConfig,
        response,
        status: 'success',
        duration,
      };
      
      saveHistory([historyItem, ...history]);
      message.success(`請求成功 (${duration}ms)`);
      
    } catch (error: any) {
      const duration = Date.now() - startTime;
      
      // 添加錯誤到歷史記錄
      const historyItem: RequestHistory = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        config: requestConfig,
        response: error,
        status: 'error',
        duration,
      };
      
      saveHistory([historyItem, ...history]);
      message.error(`請求失敗: ${error.message}`);
      
    } finally {
      setSending(false);
      setRetryCount(retryCount + 1);
    }
  };

  // 重試請求
  const handleRetry = () => {
    handleSend();
  };

  // 複製內容
  const handleCopy = (content: string, type: string) => {
    navigator.clipboard.writeText(content);
    message.success(`${type} 已複製到剪貼板`);
  };

  // 清空歷史記錄
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('api-request-history');
    message.success('歷史記錄已清空');
  };

  // 從歷史記錄重新發送
  const retryFromHistory = (historyItem: RequestHistory) => {
    Modal.confirm({
      title: '重新發送請求',
      content: '是否要使用此歷史配置重新發送請求？',
      onOk: () => handleSend(historyItem.config),
    });
  };

  const requestPreview = generateRequestPreview();
  const curlCommand = generateCurlCommand();

  return (
    <div>
      <Card
        title={
          <Space>
            <EyeOutlined />
            <span>請求預覽</span>
          </Space>
        }
        extra={
          <Space>
            <Button 
              type="text" 
              icon={<HistoryOutlined />}
              onClick={() => setHistoryVisible(true)}
            >
              歷史 ({history.length})
            </Button>
            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={handleRetry}
              disabled={disabled}
            >
              重試
            </Button>
            <Button
              type="primary"
              icon={sending ? <Spin size="small" /> : <SendOutlined />}
              onClick={() => handleSend()}
              loading={sending || loading}
              disabled={disabled}
              size="large"
            >
              發送請求
            </Button>
          </Space>
        }
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <Tabs defaultActiveKey="preview" items={[
          {
            key: 'preview',
            label: '請求預覽',
            children: (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Text strong>HTTP 請求</Text>
                  <Button
                    type="text"
                    icon={<CopyOutlined />}
                    size="small"
                    onClick={() => handleCopy(requestPreview, '請求內容')}
                  >
                    複製
                  </Button>
                </div>
                <pre style={{
                  background: '#f8f9fa',
                  padding: '16px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  overflow: 'auto',
                  maxHeight: '400px',
                  margin: 0,
                  border: '1px solid #e8e8e8',
                }}>
                  {requestPreview}
                </pre>
              </div>
            ),
          },
          {
            key: 'curl',
            label: 'cURL',
            children: (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Text strong>cURL 命令</Text>
                  <Button
                    type="text"
                    icon={<CopyOutlined />}
                    size="small"
                    onClick={() => handleCopy(curlCommand, 'cURL 命令')}
                  >
                    複製
                  </Button>
                </div>
                <pre style={{
                  background: '#1e1e1e',
                  color: '#d4d4d4',
                  padding: '16px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  overflow: 'auto',
                  maxHeight: '400px',
                  margin: 0,
                }}>
                  {curlCommand}
                </pre>
              </div>
            ),
          },
          {
            key: 'json',
            label: 'JSON',
            children: (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Text strong>請求配置 (JSON)</Text>
                  <Button
                    type="text"
                    icon={<CopyOutlined />}
                    size="small"
                    onClick={() => handleCopy(JSON.stringify(config, null, 2), 'JSON 配置')}
                  >
                    複製
                  </Button>
                </div>
                <CodeMirror
                  value={JSON.stringify(config, null, 2)}
                  extensions={[json()]}
                  theme={oneDark}
                  editable={false}
                  style={{
                    fontSize: '12px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '6px',
                  }}
                />
              </div>
            ),
          },
        ]} />

        {retryCount > 0 && (
          <Alert
            message={`已重試 ${retryCount} 次`}
            type="info"
            showIcon
            style={{ marginTop: '16px' }}
          />
        )}
      </Card>

      {/* 歷史記錄模態框 */}
      <Modal
        title={
          <Space>
            <HistoryOutlined />
            <span>請求歷史</span>
            <Text type="secondary">({history.length})</Text>
          </Space>
        }
        open={historyVisible}
        onCancel={() => setHistoryVisible(false)}
        footer={[
          <Button key="clear" danger onClick={clearHistory}>
            清空歷史
          </Button>,
          <Button key="close" onClick={() => setHistoryVisible(false)}>
            關閉
          </Button>,
        ]}
        width={800}
      >
        <List
          dataSource={history}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Tooltip title="重新發送">
                  <Button
                    type="text"
                    icon={<PlayCircleOutlined />}
                    onClick={() => retryFromHistory(item)}
                  />
                </Tooltip>,
                <Tooltip title="複製配置">
                  <Button
                    type="text"
                    icon={<CopyOutlined />}
                    onClick={() => handleCopy(JSON.stringify(item.config, null, 2), '請求配置')}
                  />
                </Tooltip>,
              ]}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Tag color={item.config.method === 'GET' ? 'blue' : 'green'}>
                      {item.config.method}
                    </Tag>
                    <Text code style={{ fontSize: '12px' }}>
                      {item.config.url}
                    </Text>
                    <Tag color={item.status === 'success' ? 'success' : 'error'}>
                      {item.status === 'success' ? '成功' : '失敗'}
                    </Tag>
                  </Space>
                }
                description={
                  <Space>
                    <Text type="secondary">
                      {new Date(item.timestamp).toLocaleString()}
                    </Text>
                    {item.duration && (
                      <Text type="secondary">
                        {item.duration}ms
                      </Text>
                    )}
                  </Space>
                }
              />
            </List.Item>
          )}
          locale={{ emptyText: '暫無請求歷史' }}
        />
      </Modal>
    </div>
  );
}

export default RequestPreview;