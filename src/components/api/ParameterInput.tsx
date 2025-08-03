import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Select, 
  Switch, 
  InputNumber,
  Typography, 
  Space, 
  Button, 
  Tabs,
  Collapse,
  Tag,
  Alert,
  Tooltip,
  Upload,
  message
} from 'antd';
import { 
  PlusOutlined, 
  DeleteOutlined, 
  InfoCircleOutlined,
  FileTextOutlined,
  UploadOutlined,
  CopyOutlined
} from '@ant-design/icons';
import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Panel } = Collapse;

interface Parameter {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  defaultValue?: any;
  enum?: string[];
  example?: any;
  format?: string;
  minimum?: number;
  maximum?: number;
}

interface ParameterInputProps {
  parameters?: {
    path?: Parameter[];
    query?: Parameter[];
    header?: Parameter[];
    body?: any;
  };
  values?: Record<string, any>;
  onChange?: (values: Record<string, any>) => void;
  disabled?: boolean;
}

function ParameterInput({ 
  parameters = {}, 
  values = {}, 
  onChange, 
  disabled = false 
}: ParameterInputProps) {
  const [paramValues, setParamValues] = useState<Record<string, any>>(values);
  const [bodyContent, setBodyContent] = useState('{\n  \n}');
  const [bodyMode, setBodyMode] = useState<'form' | 'json' | 'raw'>('json');

  useEffect(() => {
    setParamValues(values);
  }, [values]);

  const handleValueChange = (key: string, value: any) => {
    const newValues = { ...paramValues, [key]: value };
    setParamValues(newValues);
    onChange?.(newValues);
  };

  const handleBodyChange = (content: string) => {
    setBodyContent(content);
    try {
      const parsed = JSON.parse(content);
      handleValueChange('body', parsed);
    } catch (error) {
      // 忽略 JSON 解析錯誤，用戶可能還在輸入
    }
  };

  const renderParameterInput = (param: Parameter, prefix: string) => {
    const key = `${prefix}.${param.name}`;
    const value = paramValues[key];

    const getInputComponent = () => {
      switch (param.type) {
        case 'string':
          if (param.enum) {
            return (
              <Select
                value={value}
                onChange={(val) => handleValueChange(key, val)}
                placeholder={`選擇 ${param.name}`}
                disabled={disabled}
                allowClear
              >
                {param.enum.map(option => (
                  <Select.Option key={option} value={option}>
                    {option}
                  </Select.Option>
                ))}
              </Select>
            );
          }
          return (
            <Input
              value={value}
              onChange={(e) => handleValueChange(key, e.target.value)}
              placeholder={param.example || `輸入 ${param.name}`}
              disabled={disabled}
            />
          );

        case 'integer':
        case 'number':
          return (
            <InputNumber
              value={value}
              onChange={(val) => handleValueChange(key, val)}
              min={param.minimum}
              max={param.maximum}
              placeholder={param.example || `輸入 ${param.name}`}
              disabled={disabled}
              style={{ width: '100%' }}
            />
          );

        case 'boolean':
          return (
            <Switch
              checked={value}
              onChange={(checked) => handleValueChange(key, checked)}
              disabled={disabled}
            />
          );

        case 'array':
          return (
            <Select
              mode="tags"
              value={value || []}
              onChange={(val) => handleValueChange(key, val)}
              placeholder={`輸入 ${param.name} (支援多個值)`}
              disabled={disabled}
            />
          );

        default:
          return (
            <Input
              value={value}
              onChange={(e) => handleValueChange(key, e.target.value)}
              placeholder={param.example || `輸入 ${param.name}`}
              disabled={disabled}
            />
          );
      }
    };

    return (
      <Form.Item
        key={key}
        label={
          <Space>
            <span>{param.name}</span>
            {param.required && <Text type="danger">*</Text>}
            <Tag color={param.type === 'string' ? 'blue' : param.type === 'number' ? 'green' : 'orange'}>
              {param.type}
            </Tag>
            {param.description && (
              <Tooltip title={param.description}>
                <InfoCircleOutlined style={{ color: '#999' }} />
              </Tooltip>
            )}
          </Space>
        }
        help={param.description}
        required={param.required}
      >
        {getInputComponent()}
      </Form.Item>
    );
  };

  const renderParameterSection = (title: string, params: Parameter[] = [], prefix: string) => {
    if (!params || params.length === 0) return null;

    return (
      <Panel
        header={
          <Space>
            <span>{title}</span>
            <Tag>{params.length}</Tag>
          </Space>
        }
        key={prefix}
      >
        <Form layout="vertical">
          {params.map(param => renderParameterInput(param, prefix))}
        </Form>
      </Panel>
    );
  };

  const renderBodyInput = () => {
    if (!parameters.body) return null;

    return (
      <Panel
        header={
          <Space>
            <FileTextOutlined />
            <span>請求體</span>
            <Select
              value={bodyMode}
              onChange={setBodyMode}
              size="small"
              style={{ width: '100px' }}
            >
              <Select.Option value="json">JSON</Select.Option>
              <Select.Option value="form">表單</Select.Option>
              <Select.Option value="raw">原始</Select.Option>
            </Select>
          </Space>
        }
        key="body"
        extra={
          <Space>
            <Button
              type="text"
              icon={<CopyOutlined />}
              size="small"
              onClick={() => {
                navigator.clipboard.writeText(bodyContent);
                message.success('已複製到剪貼板');
              }}
            >
              複製
            </Button>
            <Upload
              beforeUpload={(file) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                  const content = e.target?.result as string;
                  setBodyContent(content);
                  handleBodyChange(content);
                };
                reader.readAsText(file);
                return false;
              }}
              showUploadList={false}
            >
              <Button type="text" icon={<UploadOutlined />} size="small">
                導入
              </Button>
            </Upload>
          </Space>
        }
      >
        {bodyMode === 'json' && (
          <div>
            <CodeMirror
              value={bodyContent}
              onChange={handleBodyChange}
              extensions={[json()]}
              theme={oneDark}
              style={{
                fontSize: '14px',
                border: '1px solid #d9d9d9',
                borderRadius: '6px',
              }}
              basicSetup={{
                lineNumbers: true,
                foldGutter: true,
                dropCursor: false,
                allowMultipleSelections: false,
              }}
              editable={!disabled}
            />
            <Alert
              message="JSON 格式"
              description="請確保 JSON 格式正確，系統會自動驗證語法。"
              type="info"
              showIcon
              style={{ marginTop: '8px' }}
            />
          </div>
        )}

        {bodyMode === 'form' && (
          <div>
            <Alert
              message="表單模式"
              description="表單模式允許您以鍵值對的方式輸入參數。"
              type="info"
              showIcon
              style={{ marginBottom: '16px' }}
            />
            {/* 這裡可以添加動態表單字段 */}
            <Button type="dashed" icon={<PlusOutlined />} block>
              添加字段
            </Button>
          </div>
        )}

        {bodyMode === 'raw' && (
          <div>
            <TextArea
              value={bodyContent}
              onChange={(e) => handleBodyChange(e.target.value)}
              rows={10}
              placeholder="輸入原始請求體內容..."
              disabled={disabled}
            />
            <Alert
              message="原始模式"
              description="您可以輸入任何格式的請求體內容，系統不會進行格式驗證。"
              type="info"
              showIcon
              style={{ marginTop: '8px' }}
            />
          </div>
        )}
      </Panel>
    );
  };

  const hasParameters = 
    (parameters.path && parameters.path.length > 0) ||
    (parameters.query && parameters.query.length > 0) ||
    (parameters.header && parameters.header.length > 0) ||
    parameters.body;

  if (!hasParameters) {
    return (
      <Card
        title="參數配置"
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
          <FileTextOutlined style={{ fontSize: '48px', marginBottom: '16px' }} />
          <div>此 API 無需額外參數</div>
          <Text type="secondary">您可以直接發送請求</Text>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title={
        <Space>
          <FileTextOutlined />
          <span>參數配置</span>
          <Tooltip title="配置 API 請求所需的參數">
            <InfoCircleOutlined style={{ color: '#999' }} />
          </Tooltip>
        </Space>
      }
      style={{
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Collapse defaultActiveKey={['query', 'body']} ghost>
        {renderParameterSection('路徑參數', parameters.path, 'path')}
        {renderParameterSection('查詢參數', parameters.query, 'query')}
        {renderParameterSection('請求標頭', parameters.header, 'header')}
        {renderBodyInput()}
      </Collapse>
    </Card>
  );
}

export default ParameterInput;