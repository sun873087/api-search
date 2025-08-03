import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Select, 
  Input, 
  Form, 
  Typography, 
  Space, 
  Button, 
  Switch,
  Alert,
  Tabs,
  Collapse,
  Tooltip
} from 'antd';
import { 
  KeyOutlined, 
  SafetyOutlined, 
  UserOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  InfoCircleOutlined,
  LinkOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Password } = Input;
const { Panel } = Collapse;

interface AuthInputProps {
  value?: AuthConfig;
  onChange?: (config: AuthConfig) => void;
  disabled?: boolean;
}

interface AuthConfig {
  type: 'none' | 'apikey' | 'bearer' | 'basic' | 'oauth2';
  apiKey?: string;
  token?: string;
  username?: string;
  password?: string;
  oauth2?: {
    clientId?: string;
    clientSecret?: string;
    scope?: string;
    authUrl?: string;
    tokenUrl?: string;
  };
  headerName?: string;
  location?: 'header' | 'query' | 'cookie';
}

function AuthInput({ value, onChange, disabled = false }: AuthInputProps) {
  const [authConfig, setAuthConfig] = useState<AuthConfig>(
    value || { type: 'none' }
  );
  const [rememberAuth, setRememberAuth] = useState(false);

  useEffect(() => {
    if (value) {
      setAuthConfig(value);
    }
  }, [value]);

  const handleConfigChange = (updates: Partial<AuthConfig>) => {
    const newConfig = { ...authConfig, ...updates };
    setAuthConfig(newConfig);
    onChange?.(newConfig);
  };

  const renderAuthTypeSelector = () => (
    <Form.Item label="認證方式" required>
      <Select
        value={authConfig.type}
        onChange={(type) => handleConfigChange({ type })}
        disabled={disabled}
        style={{ width: '100%' }}
      >
        <Select.Option value="none">
          <Space>
            <SafetyOutlined />
            無需認證
          </Space>
        </Select.Option>
        <Select.Option value="apikey">
          <Space>
            <KeyOutlined />
            API Key
          </Space>
        </Select.Option>
        <Select.Option value="bearer">
          <Space>
            <SafetyOutlined />
            Bearer Token
          </Space>
        </Select.Option>
        <Select.Option value="basic">
          <Space>
            <UserOutlined />
            Basic Auth
          </Space>
        </Select.Option>
        <Select.Option value="oauth2">
          <Space>
            <LinkOutlined />
            OAuth 2.0
          </Space>
        </Select.Option>
      </Select>
    </Form.Item>
  );

  const renderApiKeyAuth = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item label="Header 名稱">
        <Input
          value={authConfig.headerName || 'X-API-Key'}
          onChange={(e) => handleConfigChange({ headerName: e.target.value })}
          placeholder="例如: X-API-Key, Authorization"
          disabled={disabled}
        />
      </Form.Item>
      
      <Form.Item label="位置">
        <Select
          value={authConfig.location || 'header'}
          onChange={(location) => handleConfigChange({ location })}
          disabled={disabled}
        >
          <Select.Option value="header">Header</Select.Option>
          <Select.Option value="query">Query Parameter</Select.Option>
          <Select.Option value="cookie">Cookie</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item label="API Key" required>
        <Password
          value={authConfig.apiKey}
          onChange={(e) => handleConfigChange({ apiKey: e.target.value })}
          placeholder="輸入您的 API Key"
          disabled={disabled}
          iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
        />
      </Form.Item>

      <Alert
        message="安全提示"
        description="API Key 將會安全地儲存在本地，不會被發送到我們的服務器。"
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        style={{ marginTop: '8px' }}
      />
    </Space>
  );

  const renderBearerAuth = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item label="Bearer Token" required>
        <Password
          value={authConfig.token}
          onChange={(e) => handleConfigChange({ token: e.target.value })}
          placeholder="輸入您的 Bearer Token"
          disabled={disabled}
          iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
        />
      </Form.Item>

      <Alert
        message="Token 格式"
        description="請確保 Token 格式正確，系統會自動添加 'Bearer ' 前綴。"
        type="info"
        showIcon
        style={{ marginTop: '8px' }}
      />
    </Space>
  );

  const renderBasicAuth = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item label="用戶名" required>
        <Input
          value={authConfig.username}
          onChange={(e) => handleConfigChange({ username: e.target.value })}
          placeholder="輸入用戶名"
          disabled={disabled}
          prefix={<UserOutlined />}
        />
      </Form.Item>

      <Form.Item label="密碼" required>
        <Password
          value={authConfig.password}
          onChange={(e) => handleConfigChange({ password: e.target.value })}
          placeholder="輸入密碼"
          disabled={disabled}
          iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
        />
      </Form.Item>

      <Alert
        message="Basic Auth"
        description="用戶名和密碼會被 Base64 編碼後添加到 Authorization header。"
        type="info"
        showIcon
        style={{ marginTop: '8px' }}
      />
    </Space>
  );

  const renderOAuth2Auth = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Collapse defaultActiveKey={['basic']} ghost>
        <Panel header="基本配置" key="basic">
          <Form.Item label="Client ID" required>
            <Input
              value={authConfig.oauth2?.clientId}
              onChange={(e) => handleConfigChange({
                oauth2: { ...authConfig.oauth2, clientId: e.target.value }
              })}
              placeholder="輸入 Client ID"
              disabled={disabled}
            />
          </Form.Item>

          <Form.Item label="Client Secret">
            <Password
              value={authConfig.oauth2?.clientSecret}
              onChange={(e) => handleConfigChange({
                oauth2: { ...authConfig.oauth2, clientSecret: e.target.value }
              })}
              placeholder="輸入 Client Secret (可選)"
              disabled={disabled}
            />
          </Form.Item>

          <Form.Item label="Scope">
            <Input
              value={authConfig.oauth2?.scope}
              onChange={(e) => handleConfigChange({
                oauth2: { ...authConfig.oauth2, scope: e.target.value }
              })}
              placeholder="例如: read write admin"
              disabled={disabled}
            />
          </Form.Item>
        </Panel>

        <Panel header="高級配置" key="advanced">
          <Form.Item label="Authorization URL">
            <Input
              value={authConfig.oauth2?.authUrl}
              onChange={(e) => handleConfigChange({
                oauth2: { ...authConfig.oauth2, authUrl: e.target.value }
              })}
              placeholder="https://api.example.com/oauth/authorize"
              disabled={disabled}
            />
          </Form.Item>

          <Form.Item label="Token URL">
            <Input
              value={authConfig.oauth2?.tokenUrl}
              onChange={(e) => handleConfigChange({
                oauth2: { ...authConfig.oauth2, tokenUrl: e.target.value }
              })}
              placeholder="https://api.example.com/oauth/token"
              disabled={disabled}
            />
          </Form.Item>
        </Panel>
      </Collapse>

      <Button type="primary" icon={<LinkOutlined />} disabled={disabled}>
        開始 OAuth 授權
      </Button>

      <Alert
        message="OAuth 2.0 流程"
        description="點擊授權按鈕將會打開新窗口進行 OAuth 認證，完成後會自動獲取 access token。"
        type="info"
        showIcon
        style={{ marginTop: '8px' }}
      />
    </Space>
  );

  const renderAuthForm = () => {
    switch (authConfig.type) {
      case 'apikey':
        return renderApiKeyAuth();
      case 'bearer':
        return renderBearerAuth();
      case 'basic':
        return renderBasicAuth();
      case 'oauth2':
        return renderOAuth2Auth();
      case 'none':
      default:
        return (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
            <SafetyOutlined style={{ fontSize: '48px', marginBottom: '16px' }} />
            <div>此 API 無需認證</div>
            <Text type="secondary">您可以直接發送請求</Text>
          </div>
        );
    }
  };

  return (
    <Card
      title={
        <Space>
          <SafetyOutlined />
          <span>API 認證設置</span>
          <Tooltip title="配置 API 訪問所需的認證信息">
            <InfoCircleOutlined style={{ color: '#999' }} />
          </Tooltip>
        </Space>
      }
      extra={
        authConfig.type !== 'none' && (
          <Space>
            <Text type="secondary">記住認證信息</Text>
            <Switch
              checked={rememberAuth}
              onChange={setRememberAuth}
              disabled={disabled}
              size="small"
            />
          </Space>
        )
      }
      style={{
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Form layout="vertical">
        {renderAuthTypeSelector()}
        {renderAuthForm()}
      </Form>
    </Card>
  );
}

export default AuthInput;