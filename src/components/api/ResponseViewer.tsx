import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Space, 
  Button, 
  Tabs, 
  Alert,
  Tag,
  Collapse,
  Input,
  Empty,
  Tooltip,
  message,
  Progress
} from 'antd';
import { 
  CopyOutlined, 
  DownloadOutlined,
  SearchOutlined,
  CompressOutlined,
  ExpandOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { xml } from '@codemirror/lang-xml';
import { html } from '@codemirror/lang-html';
import { oneDark, oneLight } from '@codemirror/theme-one-dark';

const { Title, Text } = Typography;
const { Panel } = Collapse;
const { Search } = Input;

interface ResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  duration: number;
  size: number;
  timestamp: number;
}

interface ResponseViewerProps {
  response?: ResponseData;
  loading?: boolean;
  error?: string;
}

function ResponseViewer({ response, loading = false, error }: ResponseViewerProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  // 獲取狀態顏色
  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'success';
    if (status >= 300 && status < 400) return 'warning';
    if (status >= 400 && status < 500) return 'error';
    if (status >= 500) return 'error';
    return 'default';
  };

  // 獲取狀態圖標
  const getStatusIcon = (status: number) => {
    if (status >= 200 && status < 300) return <CheckCircleOutlined />;
    if (status >= 300 && status < 400) return <InfoCircleOutlined />;
    if (status >= 400) return <ExclamationCircleOutlined />;
    return <InfoCircleOutlined />;
  };

  // 格式化文件大小
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 檢測內容類型
  const detectContentType = (headers: Record<string, string>, data: any) => {
    const contentType = headers['content-type'] || headers['Content-Type'] || '';
    
    if (contentType.includes('application/json')) return 'json';
    if (contentType.includes('text/xml') || contentType.includes('application/xml')) return 'xml';
    if (contentType.includes('text/html')) return 'html';
    if (contentType.includes('text/plain')) return 'text';
    
    // 根據數據結構猜測
    if (typeof data === 'object') return 'json';
    if (typeof data === 'string' && data.trim().startsWith('<')) {
      return data.includes('<!DOCTYPE html') ? 'html' : 'xml';
    }
    
    return 'text';
  };

  // 格式化響應數據
  const formatResponseData = (data: any, contentType: string) => {
    if (contentType === 'json') {
      return typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    }
    return typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  };

  // 獲取語言支持
  const getLanguageExtension = (contentType: string) => {
    switch (contentType) {
      case 'json': return [json()];
      case 'xml': return [xml()];
      case 'html': return [html()];
      default: return [];
    }
  };

  // 複製內容
  const handleCopy = (content: string, type: string) => {
    navigator.clipboard.writeText(content);
    message.success(`${type} 已複製到剪貼板`);
  };

  // 下載響應
  const handleDownload = () => {
    if (!response) return;
    
    const contentType = detectContentType(response.headers, response.data);
    const content = formatResponseData(response.data, contentType);
    const extension = contentType === 'json' ? 'json' : 'txt';
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `response-${new Date().toISOString().split('T')[0]}.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
    
    message.success('響應已下載');
  };

  // 搜索功能
  const highlightSearch = (content: string, search: string) => {
    if (!search) return content;
    
    const regex = new RegExp(`(${search})`, 'gi');
    return content.replace(regex, '**$1**');
  };

  if (loading) {
    return (
      <Card
        title="響應結果"
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <Progress 
            type="circle" 
            percent={75} 
            format={() => '發送中'} 
            strokeColor={{
              '0%': '#108ee9',
              '100%': '#87d068',
            }}
          />
          <div style={{ marginTop: '16px' }}>
            <Text type="secondary">正在等待響應...</Text>
          </div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card
        title="響應結果"
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <Alert
          message="請求失敗"
          description={error}
          type="error"
          showIcon
          style={{ marginBottom: '16px' }}
        />
      </Card>
    );
  }

  if (!response) {
    return (
      <Card
        title="響應結果"
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <Empty
          description="發送請求後將在此處顯示響應結果"
          style={{ padding: '60px 0' }}
        />
      </Card>
    );
  }

  const contentType = detectContentType(response.headers, response.data);
  const formattedData = formatResponseData(response.data, contentType);
  const languageExtensions = getLanguageExtension(contentType);

  return (
    <Card
      title={
        <Space>
          <span>響應結果</span>
          <Tag color={getStatusColor(response.status)} icon={getStatusIcon(response.status)}>
            {response.status} {response.statusText}
          </Tag>
          <Text type="secondary">
            <ClockCircleOutlined /> {response.duration}ms
          </Text>
          <Text type="secondary">
            {formatSize(response.size)}
          </Text>
        </Space>
      }
      extra={
        <Space>
          <Tooltip title="切換主題">
            <Button
              type="text"
              icon={theme === 'light' ? <CompressOutlined /> : <ExpandOutlined />}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              size="small"
            />
          </Tooltip>
          <Button
            type="text"
            icon={<CopyOutlined />}
            onClick={() => handleCopy(formattedData, '響應內容')}
            size="small"
          >
            複製
          </Button>
          <Button
            type="text"
            icon={<DownloadOutlined />}
            onClick={handleDownload}
            size="small"
          >
            下載
          </Button>
        </Space>
      }
      style={{
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Tabs defaultActiveKey="body" items={[
        {
          key: 'body',
          label: `響應體 (${contentType.toUpperCase()})`,
          children: (
            <div>
              {/* 搜索框 */}
              <div style={{ marginBottom: '12px' }}>
                <Search
                  placeholder="搜索響應內容..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ maxWidth: '300px' }}
                  size="small"
                />
              </div>
              
              {/* 響應內容 */}
              <CodeMirror
                value={formattedData}
                extensions={languageExtensions}
                theme={theme === 'dark' ? oneDark : oneLight}
                editable={false}
                style={{
                  fontSize: '12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '6px',
                  maxHeight: '500px',
                }}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  searchKeymap: true,
                }}
              />
            </div>
          ),
        },
        {
          key: 'headers',
          label: `響應標頭 (${Object.keys(response.headers).length})`,
          children: (
            <Collapse defaultActiveKey={['response-headers']} ghost>
              <Panel header="響應標頭" key="response-headers">
                <div style={{ 
                  background: '#f8f9fa', 
                  padding: '16px', 
                  borderRadius: '8px',
                  fontFamily: 'Monaco, Menlo, Consolas, monospace',
                  fontSize: '12px'
                }}>
                  {Object.entries(response.headers).map(([key, value]) => (
                    <div key={key} style={{ marginBottom: '8px', wordBreak: 'break-all' }}>
                      <Text strong style={{ color: '#1890ff' }}>{key}:</Text>{' '}
                      <Text code>{value}</Text>
                    </div>
                  ))}
                </div>
              </Panel>
            </Collapse>
          ),
        },
        {
          key: 'details',
          label: '請求詳情',
          children: (
            <div style={{ 
              background: '#f8f9fa', 
              padding: '16px', 
              borderRadius: '8px' 
            }}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text strong>時間戳:</Text>{' '}
                  <Text code>{new Date(response.timestamp).toLocaleString()}</Text>
                </div>
                <div>
                  <Text strong>響應時間:</Text>{' '}
                  <Text code>{response.duration}ms</Text>
                </div>
                <div>
                  <Text strong>響應大小:</Text>{' '}
                  <Text code>{formatSize(response.size)}</Text>
                </div>
                <div>
                  <Text strong>內容類型:</Text>{' '}
                  <Tag color="blue">{contentType.toUpperCase()}</Tag>
                </div>
                <div>
                  <Text strong>狀態:</Text>{' '}
                  <Tag color={getStatusColor(response.status)}>
                    {response.status} {response.statusText}
                  </Tag>
                </div>
              </Space>
            </div>
          ),
        },
      ]} />
    </Card>
  );
}

export default ResponseViewer;