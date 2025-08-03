import React, { useState, useEffect } from 'react';
import { 
  Steps, 
  Card, 
  Form, 
  Input, 
  Select, 
  Button, 
  Typography, 
  Space, 
  Alert,
  Upload,
  Tag,
  Divider,
  Progress,
  message,
  Row,
  Col
} from 'antd';
import { 
  InfoCircleOutlined,
  FileTextOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  UploadOutlined,
  PlusOutlined,
  InboxOutlined,
  RocketOutlined
} from '@ant-design/icons';
import { PageWrapper } from '@/components';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;
const { Dragger } = Upload;

interface RegistrationData {
  // 步驟 1: 基本信息
  basicInfo: {
    name: string;
    version: string;
    shortDescription: string;
    fullDescription: string;
    category: string;
    tags: string[];
  };
  
  // 步驟 2: 技術規格
  technical: {
    protocol: string;
    baseUrl: string;
    authType: string;
    rateLimit?: number;
    documentation?: any;
  };
  
  // 步驟 3: 提供者信息
  provider: {
    companyName: string;
    contactEmail: string;
    supportUrl?: string;
    termsUrl?: string;
    privacyUrl?: string;
  };
  
  // 步驟 4: 定價和發布
  pricing: {
    model: string;
    freeQuota?: number;
    paidPlans?: any[];
    isPublic: boolean;
  };
}

function RegisterPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    basicInfo: {
      name: '',
      version: '1.0.0',
      shortDescription: '',
      fullDescription: '',
      category: '',
      tags: [],
    },
    technical: {
      protocol: 'REST',
      baseUrl: '',
      authType: 'apikey',
    },
    provider: {
      companyName: '',
      contactEmail: '',
    },
    pricing: {
      model: 'free',
      isPublic: true,
    },
  });
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 從本地存儲加載數據
  useEffect(() => {
    const savedData = localStorage.getItem('api-registration-draft');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setRegistrationData(parsed);
        form.setFieldsValue(parsed[getStepKey(currentStep)]);
      } catch (error) {
        console.error('Failed to load registration draft:', error);
      }
    }
  }, []);

  // 保存到本地存儲
  const saveDraft = (data: RegistrationData) => {
    localStorage.setItem('api-registration-draft', JSON.stringify(data));
  };

  // 獲取當前步驟的數據鍵
  const getStepKey = (step: number): keyof RegistrationData => {
    const keys: (keyof RegistrationData)[] = ['basicInfo', 'technical', 'provider', 'pricing'];
    return keys[step];
  };

  // 步驟配置
  const steps = [
    {
      title: '基本信息',
      icon: <InfoCircleOutlined />,
      description: 'API 的基本描述信息',
    },
    {
      title: '技術規格',
      icon: <SettingOutlined />,
      description: 'API 的技術參數配置',
    },
    {
      title: '提供者信息',
      icon: <FileTextOutlined />,
      description: '公司和聯絡資訊',
    },
    {
      title: '發布設置',
      icon: <CheckCircleOutlined />,
      description: '定價和發布選項',
    },
  ];

  // 處理表單提交
  const handleNext = async () => {
    try {
      const values = await form.validateFields();
      const stepKey = getStepKey(currentStep);
      const newData = {
        ...registrationData,
        [stepKey]: { ...registrationData[stepKey], ...values },
      };
      
      setRegistrationData(newData);
      saveDraft(newData);

      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
        form.setFieldsValue(newData[getStepKey(currentStep + 1)]);
      } else {
        // 最後一步，提交註冊
        await handleSubmit(newData);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 處理返回
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      form.setFieldsValue(registrationData[getStepKey(currentStep - 1)]);
    }
  };

  // 提交註冊
  const handleSubmit = async (data: RegistrationData) => {
    setLoading(true);
    try {
      // 模擬 API 調用
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      message.success('API 註冊成功！');
      localStorage.removeItem('api-registration-draft');
      navigate('/');
    } catch (error) {
      message.error('註冊失敗，請重試');
    } finally {
      setLoading(false);
    }
  };

  // 渲染步驟 1: 基本信息
  const renderBasicInfoStep = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item
        name="name"
        label="API 名稱"
        rules={[{ required: true, message: '請輸入 API 名稱' }]}
      >
        <Input placeholder="例如: User Management API" />
      </Form.Item>

      <Form.Item
        name="version"
        label="版本"
        rules={[{ required: true, message: '請輸入版本號' }]}
      >
        <Input placeholder="例如: 1.0.0" />
      </Form.Item>

      <Form.Item
        name="category"
        label="分類"
        rules={[{ required: true, message: '請選擇分類' }]}
      >
        <Select placeholder="選擇 API 分類">
          <Select.Option value="authentication">認證授權</Select.Option>
          <Select.Option value="data-management">數據管理</Select.Option>
          <Select.Option value="ai-ml">人工智能/機器學習</Select.Option>
          <Select.Option value="payment">支付處理</Select.Option>
          <Select.Option value="social-media">社交媒體</Select.Option>
          <Select.Option value="communication">通訊服務</Select.Option>
          <Select.Option value="utilities">實用工具</Select.Option>
          <Select.Option value="other">其他</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="shortDescription"
        label="簡短描述"
        rules={[{ required: true, message: '請輸入簡短描述' }]}
      >
        <Input.TextArea 
          rows={2} 
          placeholder="用一句話描述您的 API 功能"
          showCount
          maxLength={150}
        />
      </Form.Item>

      <Form.Item
        name="fullDescription"
        label="詳細描述"
        rules={[{ required: true, message: '請輸入詳細描述' }]}
      >
        <TextArea 
          rows={6} 
          placeholder="詳細描述 API 的功能、用途和特色"
          showCount
          maxLength={1000}
        />
      </Form.Item>

      <Form.Item
        name="tags"
        label="標籤"
        help="添加相關標籤幫助用戶發現您的 API"
      >
        <Select
          mode="tags"
          placeholder="輸入標籤，按 Enter 添加"
          style={{ width: '100%' }}
        />
      </Form.Item>
    </Space>
  );

  // 渲染步驟 2-4 的其他函數...
  const renderTechnicalStep = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item
        name="protocol"
        label="協議類型"
        rules={[{ required: true, message: '請選擇協議類型' }]}
      >
        <Select>
          <Select.Option value="REST">REST API</Select.Option>
          <Select.Option value="GraphQL">GraphQL</Select.Option>
          <Select.Option value="SOAP">SOAP</Select.Option>
          <Select.Option value="WebSocket">WebSocket</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="baseUrl"
        label="基礎 URL"
        rules={[
          { required: true, message: '請輸入基礎 URL' },
          { type: 'url', message: '請輸入有效的 URL' }
        ]}
      >
        <Input placeholder="https://api.example.com/v1" />
      </Form.Item>

      <Form.Item
        name="authType"
        label="認證方式"
        rules={[{ required: true, message: '請選擇認證方式' }]}
      >
        <Select>
          <Select.Option value="none">無需認證</Select.Option>
          <Select.Option value="apikey">API Key</Select.Option>
          <Select.Option value="bearer">Bearer Token</Select.Option>
          <Select.Option value="oauth2">OAuth 2.0</Select.Option>
          <Select.Option value="basic">Basic Auth</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="rateLimit"
        label="速率限制 (每小時)"
        help="設置 API 的請求頻率限制"
      >
        <Input type="number" placeholder="例如: 1000" suffix="請求/小時" />
      </Form.Item>

      <Form.Item
        name="documentation"
        label="API 文檔"
        help="上傳 OpenAPI/Swagger 規格文件或提供文檔 URL"
      >
        <Dragger
          accept=".json,.yaml,.yml"
          beforeUpload={() => false}
          multiple={false}
        >
          <p className="ant-upload-drag-icon">
            <UploadOutlined />
          </p>
          <p className="ant-upload-text">
            點擊或拖拽 OpenAPI/Swagger 文件到此區域
          </p>
          <p className="ant-upload-hint">
            支持 .json, .yaml, .yml 格式
          </p>
        </Dragger>
      </Form.Item>
    </Space>
  );

  const renderProviderStep = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item
        name="companyName"
        label="公司名稱"
        rules={[{ required: true, message: '請輸入公司名稱' }]}
      >
        <Input placeholder="您的公司或組織名稱" />
      </Form.Item>

      <Form.Item
        name="contactEmail"
        label="聯絡郵箱"
        rules={[
          { required: true, message: '請輸入聯絡郵箱' },
          { type: 'email', message: '請輸入有效的郵箱地址' }
        ]}
      >
        <Input placeholder="support@example.com" />
      </Form.Item>

      <Form.Item
        name="supportUrl"
        label="技術支援 URL"
        rules={[{ type: 'url', message: '請輸入有效的 URL' }]}
      >
        <Input placeholder="https://support.example.com" />
      </Form.Item>

      <Form.Item
        name="termsUrl"
        label="服務條款 URL"
        rules={[{ type: 'url', message: '請輸入有效的 URL' }]}
      >
        <Input placeholder="https://example.com/terms" />
      </Form.Item>

      <Form.Item
        name="privacyUrl"
        label="隱私政策 URL"
        rules={[{ type: 'url', message: '請輸入有效的 URL' }]}
      >
        <Input placeholder="https://example.com/privacy" />
      </Form.Item>
    </Space>
  );

  const renderPricingStep = () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Form.Item
        name="model"
        label="定價模式"
        rules={[{ required: true, message: '請選擇定價模式' }]}
      >
        <Select>
          <Select.Option value="free">完全免費</Select.Option>
          <Select.Option value="freemium">免費增值</Select.Option>
          <Select.Option value="subscription">訂閱制</Select.Option>
          <Select.Option value="usage">按使用量計費</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="freeQuota"
        label="免費額度"
        help="每月免費請求次數"
      >
        <Input type="number" placeholder="例如: 1000" suffix="請求/月" />
      </Form.Item>

      <Form.Item
        name="isPublic"
        label="發布設置"
        rules={[{ required: true, message: '請選擇發布設置' }]}
      >
        <Select>
          <Select.Option value={true}>公開發布</Select.Option>
          <Select.Option value={false}>私有 API</Select.Option>
        </Select>
      </Form.Item>

      <Alert
        message="註冊須知"
        description={
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>API 註冊後需要經過審核才能正式發布</li>
            <li>請確保提供的信息準確無誤</li>
            <li>註冊成功後您將收到確認郵件</li>
            <li>如有問題請聯絡我們的技術支援團隊</li>
          </ul>
        }
        type="info"
        showIcon
      />
    </Space>
  );

  // 獲取當前步驟內容
  const getCurrentStepContent = () => {
    switch (currentStep) {
      case 0: return renderBasicInfoStep();
      case 1: return renderTechnicalStep();
      case 2: return renderProviderStep();
      case 3: return renderPricingStep();
      default: return null;
    }
  };

  return (
    <PageWrapper>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Title level={2}>註冊您的 API</Title>
          <Paragraph style={{ fontSize: '16px', color: '#666' }}>
            將您的 API 添加到我們的平台，讓更多開發者發現和使用
          </Paragraph>
        </div>

        {/* 進度指示器 */}
        <Card style={{ marginBottom: '24px' }}>
          <Steps
            current={currentStep}
            items={steps}
            size="small"
          />
          <div style={{ marginTop: '16px' }}>
            <Progress
              percent={((currentStep + 1) / steps.length) * 100}
              showInfo={false}
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
          </div>
        </Card>

        {/* 表單內容 */}
        <Card
          title={
            <Space>
              {steps[currentStep].icon}
              <span>{steps[currentStep].title}</span>
            </Space>
          }
          extra={
            <Text type="secondary">
              步驟 {currentStep + 1} / {steps.length}
            </Text>
          }
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={registrationData[getStepKey(currentStep)]}
          >
            {getCurrentStepContent()}
          </Form>
        </Card>

        {/* 操作按鈕 */}
        <div style={{ 
          marginTop: '24px', 
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            size="large"
          >
            上一步
          </Button>
          
          <Space>
            <Button onClick={() => navigate('/')}>
              取消
            </Button>
            <Button
              type="primary"
              onClick={handleNext}
              loading={loading && currentStep === steps.length - 1}
              size="large"
            >
              {currentStep === steps.length - 1 ? '提交註冊' : '下一步'}
            </Button>
          </Space>
        </div>
      </div>
    </PageWrapper>
  );
}

export default RegisterPage;