import React, { useState } from 'react';
import { 
  Upload, 
  Button, 
  message, 
  Card, 
  Typography, 
  Space, 
  Alert, 
  Progress,
  Tag,
  Descriptions,
  Modal,
  Collapse
} from 'antd';
import { 
  InboxOutlined, 
  UploadOutlined, 
  FileTextOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  EyeOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import type { UploadProps, UploadFile } from 'antd';

const { Dragger } = Upload;
const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

interface ParsedApiSpec {
  info: {
    title: string;
    version: string;
    description?: string;
  };
  servers?: Array<{
    url: string;
    description?: string;
  }>;
  paths: Record<string, any>;
  components?: {
    schemas?: Record<string, any>;
    securitySchemes?: Record<string, any>;
  };
  tags?: Array<{
    name: string;
    description?: string;
  }>;
}

interface DocumentUploaderProps {
  onFileUploaded?: (spec: ParsedApiSpec) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
}

function DocumentUploader({ onFileUploaded, onError, disabled = false }: DocumentUploaderProps) {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [parsedSpec, setParsedSpec] = useState<ParsedApiSpec | null>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  // 解析 YAML 內容 (簡單實現)
  const parseYaml = (content: string): any => {
    try {
      // 這裡應該使用專業的 YAML 解析庫，如 js-yaml
      // 為了簡化示例，這裡只是基本的 JSON 解析
      return JSON.parse(content);
    } catch (error) {
      throw new Error('YAML 解析失敗，請檢查文件格式');
    }
  };

  // 驗證 OpenAPI 規格
  const validateOpenApiSpec = (spec: any): ParsedApiSpec => {
    if (!spec.openapi && !spec.swagger) {
      throw new Error('不是有效的 OpenAPI/Swagger 規格文件');
    }

    if (!spec.info || !spec.info.title || !spec.info.version) {
      throw new Error('缺少必要的 info 字段 (title, version)');
    }

    if (!spec.paths || typeof spec.paths !== 'object') {
      throw new Error('缺少有效的 paths 字段');
    }

    return {
      info: {
        title: spec.info.title,
        version: spec.info.version,
        description: spec.info.description,
      },
      servers: spec.servers || [],
      paths: spec.paths,
      components: spec.components,
      tags: spec.tags || [],
    };
  };

  // 自動填充表單數據
  const generateFormData = (spec: ParsedApiSpec) => {
    const baseUrl = spec.servers && spec.servers.length > 0 
      ? spec.servers[0].url 
      : '';

    const tags = spec.tags?.map(tag => tag.name) || [];
    
    // 檢測認證方式
    let authType = 'none';
    if (spec.components?.securitySchemes) {
      const schemes = Object.values(spec.components.securitySchemes);
      if (schemes.some((scheme: any) => scheme.type === 'apiKey')) {
        authType = 'apikey';
      } else if (schemes.some((scheme: any) => scheme.type === 'oauth2')) {
        authType = 'oauth2';
      } else if (schemes.some((scheme: any) => scheme.type === 'http')) {
        authType = 'bearer';
      }
    }

    return {
      name: spec.info.title,
      version: spec.info.version,
      shortDescription: spec.info.description?.substring(0, 150) || '',
      fullDescription: spec.info.description || '',
      baseUrl,
      authType,
      tags,
      protocol: 'REST', // 根據 paths 分析
    };
  };

  // 處理文件上傳
  const handleUpload = async (file: File) => {
    setUploading(true);
    setParseError(null);

    try {
      const content = await readFileContent(file);
      let parsedContent: any;

      // 根據文件擴展名解析
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      
      if (fileExtension === 'json') {
        parsedContent = JSON.parse(content);
      } else if (['yaml', 'yml'].includes(fileExtension || '')) {
        parsedContent = parseYaml(content);
      } else {
        throw new Error('不支持的文件格式，請上傳 .json, .yaml 或 .yml 文件');
      }

      // 驗證和解析規格
      const validatedSpec = validateOpenApiSpec(parsedContent);
      setParsedSpec(validatedSpec);

      // 生成表單數據
      const formData = generateFormData(validatedSpec);
      onFileUploaded?.(validatedSpec);

      message.success('文件解析成功！表單已自動填充');
      
    } catch (error: any) {
      const errorMessage = error.message || '文件解析失敗';
      setParseError(errorMessage);
      onError?.(errorMessage);
      message.error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  // 讀取文件內容
  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        resolve(content);
      };
      reader.onerror = () => reject(new Error('文件讀取失敗'));
      reader.readAsText(file);
    });
  };

  // 上傳配置
  const uploadProps: UploadProps = {
    accept: '.json,.yaml,.yml',
    beforeUpload: (file) => {
      const isValidType = ['json', 'yaml', 'yml'].includes(
        file.name.split('.').pop()?.toLowerCase() || ''
      );
      
      if (!isValidType) {
        message.error('只支持 .json, .yaml, .yml 格式的文件');
        return false;
      }

      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        message.error('文件大小不能超過 10MB');
        return false;
      }

      setFileList([file]);
      handleUpload(file);
      return false; // 阻止自動上傳
    },
    fileList,
    onRemove: () => {
      setFileList([]);
      setParsedSpec(null);
      setParseError(null);
    },
    disabled,
  };

  // 渲染解析結果
  const renderParseResult = () => {
    if (parseError) {
      return (
        <Alert
          message="解析失敗"
          description={parseError}
          type="error"
          showIcon
          style={{ marginTop: '16px' }}
        />
      );
    }

    if (!parsedSpec) {
      return null;
    }

    const endpointCount = Object.keys(parsedSpec.paths).length;
    const methodCount = Object.values(parsedSpec.paths)
      .reduce((total, path: any) => total + Object.keys(path).length, 0);

    return (
      <Card
        title={
          <Space>
            <CheckCircleOutlined style={{ color: '#52c41a' }} />
            <span>解析成功</span>
          </Space>
        }
        extra={
          <Space>
            <Button 
              type="text" 
              icon={<EyeOutlined />}
              onClick={() => setPreviewVisible(true)}
            >
              預覽
            </Button>
            <Button 
              type="text" 
              icon={<DeleteOutlined />}
              onClick={() => {
                setFileList([]);
                setParsedSpec(null);
              }}
            >
              移除
            </Button>
          </Space>
        }
        style={{ marginTop: '16px' }}
        size="small"
      >
        <Descriptions column={2} size="small">
          <Descriptions.Item label="API 名稱">
            {parsedSpec.info.title}
          </Descriptions.Item>
          <Descriptions.Item label="版本">
            {parsedSpec.info.version}
          </Descriptions.Item>
          <Descriptions.Item label="端點數量">
            {endpointCount}
          </Descriptions.Item>
          <Descriptions.Item label="方法數量">
            {methodCount}
          </Descriptions.Item>
          <Descriptions.Item label="服務器" span={2}>
            {parsedSpec.servers?.map(server => server.url).join(', ') || '未指定'}
          </Descriptions.Item>
        </Descriptions>

        {parsedSpec.tags && parsedSpec.tags.length > 0 && (
          <div style={{ marginTop: '12px' }}>
            <Text strong>標籤：</Text>
            <div style={{ marginTop: '4px' }}>
              {parsedSpec.tags.map(tag => (
                <Tag key={tag.name} color="blue" style={{ marginBottom: '4px' }}>
                  {tag.name}
                </Tag>
              ))}
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div>
      <Card
        title={
          <Space>
            <FileTextOutlined />
            <span>上傳 API 規格文件</span>
          </Space>
        }
        style={{
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        <Alert
          message="支持的文件格式"
          description={
            <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
              <li>OpenAPI 3.x 規格文件 (.json, .yaml, .yml)</li>
              <li>Swagger 2.0 規格文件 (.json, .yaml, .yml)</li>
              <li>文件大小限制：10MB</li>
            </ul>
          }
          type="info"
          showIcon
          style={{ marginBottom: '16px' }}
        />

        <Dragger {...uploadProps}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
          </p>
          <p className="ant-upload-text" style={{ fontSize: '16px' }}>
            點擊或拖拽文件到此區域上傳
          </p>
          <p className="ant-upload-hint" style={{ color: '#999' }}>
            上傳後系統會自動解析並填充表單信息
          </p>
        </Dragger>

        {uploading && (
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <Progress type="circle" percent={75} size={80} />
            <div style={{ marginTop: '8px' }}>
              <Text>正在解析文件...</Text>
            </div>
          </div>
        )}

        {renderParseResult()}
      </Card>

      {/* 規格預覽模態框 */}
      <Modal
        title="API 規格預覽"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button key="close" onClick={() => setPreviewVisible(false)}>
            關閉
          </Button>
        ]}
        width={800}
      >
        {parsedSpec && (
          <Collapse defaultActiveKey={['info', 'paths']}>
            <Panel header="基本信息" key="info">
              <Descriptions column={1} bordered size="small">
                <Descriptions.Item label="標題">
                  {parsedSpec.info.title}
                </Descriptions.Item>
                <Descriptions.Item label="版本">
                  {parsedSpec.info.version}
                </Descriptions.Item>
                <Descriptions.Item label="描述">
                  {parsedSpec.info.description || '無'}
                </Descriptions.Item>
              </Descriptions>
            </Panel>
            
            <Panel header={`API 端點 (${Object.keys(parsedSpec.paths).length})`} key="paths">
              <div style={{ maxHeight: '300px', overflow: 'auto' }}>
                {Object.entries(parsedSpec.paths).map(([path, methods]: [string, any]) => (
                  <div key={path} style={{ marginBottom: '12px' }}>
                    <Text code style={{ fontSize: '12px' }}>{path}</Text>
                    <div style={{ marginTop: '4px' }}>
                      {Object.keys(methods).map(method => (
                        <Tag 
                          key={method} 
                          color={
                            method === 'get' ? 'blue' :
                            method === 'post' ? 'green' :
                            method === 'put' ? 'orange' :
                            method === 'delete' ? 'red' : 'default'
                          }
                          style={{ textTransform: 'uppercase' }}
                        >
                          {method}
                        </Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            {parsedSpec.components?.schemas && (
              <Panel header="數據模型" key="schemas">
                <div style={{ maxHeight: '200px', overflow: 'auto' }}>
                  {Object.keys(parsedSpec.components.schemas).map(schema => (
                    <Tag key={schema} style={{ marginBottom: '4px' }}>
                      {schema}
                    </Tag>
                  ))}
                </div>
              </Panel>
            )}
          </Collapse>
        )}
      </Modal>
    </div>
  );
}

export default DocumentUploader;