import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Card, 
  Form, 
  Typography, 
  Space, 
  Switch, 
  Select, 
  Button, 
  Divider,
  message,
  Row,
  Col,
  Avatar,
  Upload,
  Input,
  Radio
} from 'antd';
import { 
  UserOutlined, 
  GlobalOutlined, 
  BellOutlined,
  LockOutlined,
  EyeOutlined,
  BgColorsOutlined,
  SaveOutlined,
  CameraOutlined
} from '@ant-design/icons';
import { PageWrapper, LanguageSwitcher } from '@/components';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

function SettingsPage() {
  const { t, i18n } = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 設定狀態
  const [settings, setSettings] = useState({
    // 個人設定
    profile: {
      username: 'developer123',
      email: 'developer@example.com',
      bio: '全端開發者，專注於 API 設計和微服務架構',
      avatar: '',
    },
    // 語言和地區
    localization: {
      language: i18n.language,
      timezone: 'Asia/Taipei',
      dateFormat: 'YYYY-MM-DD',
      numberFormat: 'en-US',
    },
    // 外觀設定
    appearance: {
      colorScheme: 'blue',
      compactMode: false,
      showAnimations: true,
    },
    // 通知設定
    notifications: {
      emailNotifications: true,
      pushNotifications: false,
      apiUpdates: true,
      securityAlerts: true,
      marketing: false,
    },
    // 隱私設定
    privacy: {
      profileVisibility: 'public', // public, private, friends
      showActivity: true,
      allowAnalytics: true,
      shareUsageData: false,
    },
    // API 偏好設定
    apiPreferences: {
      defaultFormat: 'json',
      autoSave: true,
      showCodeExamples: true,
      preferredLanguages: ['javascript', 'python'],
    }
  });

  const handleSave = async () => {
    try {
      setLoading(true);
      // 模擬保存
      await new Promise(resolve => setTimeout(resolve, 1000));
      message.success(t('common.success') + '！設定已保存');
    } catch (error) {
      message.error('保存失敗，請重試');
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    setSettings(prev => ({
      ...prev,
      localization: { ...prev.localization, language }
    }));
  };

  const handleAvatarChange = (info: any) => {
    if (info.file.status === 'done') {
      message.success('頭像上傳成功');
    }
  };

  return (
    <PageWrapper>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <Title level={2}>{t('header.settings')}</Title>
          <Paragraph type="secondary">
            {t('settings.subtitle')}
          </Paragraph>
        </div>

        <Row gutter={[24, 24]}>
          {/* 個人資料設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <UserOutlined />
                  <span>{t('settings.profile')}</span>
                </Space>
              }
              style={{ height: '100%' }}
            >
              <Form layout="vertical">
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <Upload
                    name="avatar"
                    listType="picture-card"
                    className="avatar-uploader"
                    showUploadList={false}
                    onChange={handleAvatarChange}
                  >
                    <Avatar size={80} icon={<UserOutlined />} />
                    <div style={{ marginTop: '8px' }}>
                      <CameraOutlined /> {t('profile.change_avatar') || '更換頭像'}
                    </div>
                  </Upload>
                </div>

                <Form.Item label={t('profile.username') || '用戶名'}>
                  <Input
                    value={settings.profile.username}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      profile: { ...prev.profile, username: e.target.value }
                    }))}
                  />
                </Form.Item>

                <Form.Item label={t('profile.email') || '電子郵件'}>
                  <Input
                    value={settings.profile.email}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value }
                    }))}
                  />
                </Form.Item>

                <Form.Item label={t('profile.bio') || '個人簡介'}>
                  <Input.TextArea
                    rows={3}
                    value={settings.profile.bio}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      profile: { ...prev.profile, bio: e.target.value }
                    }))}
                  />
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 語言和地區設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <GlobalOutlined />
                  <span>{t('settings.localization')}</span>
                </Space>
              }
              style={{ height: '100%' }}
            >
              <Form layout="vertical">
                <Form.Item label={t('header.language')}>
                  <LanguageSwitcher 
                    style={{ width: '100%' }}
                    onChange={handleLanguageChange}
                  />
                </Form.Item>

                <Form.Item label={t('profile.timezone') || '時區'}>
                  <Select 
                    value={settings.localization.timezone}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      localization: { ...prev.localization, timezone: value }
                    }))}
                    style={{ width: '100%' }}
                  >
                    <Option value="Asia/Taipei">{t('timezone.taipei') || '台北 (GMT+8)'}</Option>
                    <Option value="Asia/Shanghai">{t('timezone.shanghai') || '上海 (GMT+8)'}</Option>
                    <Option value="Asia/Tokyo">{t('timezone.tokyo') || '東京 (GMT+9)'}</Option>
                    <Option value="America/New_York">{t('timezone.new_york') || '紐約 (GMT-5)'}</Option>
                    <Option value="Europe/London">倫敦 (GMT+0)</Option>
                  </Select>
                </Form.Item>

                <Form.Item label={t('profile.date_format') || '日期格式'}>
                  <Select 
                    value={settings.localization.dateFormat}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      localization: { ...prev.localization, dateFormat: value }
                    }))}
                    style={{ width: '100%' }}
                  >
                    <Option value="YYYY-MM-DD">2024-01-01</Option>
                    <Option value="DD/MM/YYYY">01/01/2024</Option>
                    <Option value="MM/DD/YYYY">01/01/2024</Option>
                    <Option value="DD-MM-YYYY">01-01-2024</Option>
                  </Select>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 外觀設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <BgColorsOutlined />
                  <span>{t('settings.appearance')}</span>
                </Space>
              }
            >
              <Form layout="vertical">
                <Form.Item label="主色調">
                  <Select 
                    value={settings.appearance.colorScheme}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      appearance: { ...prev.appearance, colorScheme: value }
                    }))}
                    style={{ width: '100%' }}
                  >
                    <Option value="blue">藍色</Option>
                    <Option value="green">綠色</Option>
                    <Option value="purple">紫色</Option>
                    <Option value="red">紅色</Option>
                  </Select>
                </Form.Item>

                <Form.Item>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>緊湊模式</span>
                      <Switch 
                        checked={settings.appearance.compactMode}
                        onChange={(checked) => setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, compactMode: checked }
                        }))}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>顯示動畫效果</span>
                      <Switch 
                        checked={settings.appearance.showAnimations}
                        onChange={(checked) => setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, showAnimations: checked }
                        }))}
                      />
                    </div>
                  </Space>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* 通知設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <BellOutlined />
                  <span>{t('settings.notifications')}</span>
                </Space>
              }
            >
              <Space direction="vertical" style={{ width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div>電子郵件通知</div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      接收重要更新和通知
                    </Text>
                  </div>
                  <Switch 
                    checked={settings.notifications.emailNotifications}
                    onChange={(checked) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, emailNotifications: checked }
                    }))}
                  />
                </div>

                <Divider style={{ margin: '12px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div>推送通知</div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      瀏覽器推送通知
                    </Text>
                  </div>
                  <Switch 
                    checked={settings.notifications.pushNotifications}
                    onChange={(checked) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, pushNotifications: checked }
                    }))}
                  />
                </div>

                <Divider style={{ margin: '12px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div>API 更新通知</div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      收藏的 API 更新時通知
                    </Text>
                  </div>
                  <Switch 
                    checked={settings.notifications.apiUpdates}
                    onChange={(checked) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, apiUpdates: checked }
                    }))}
                  />
                </div>

                <Divider style={{ margin: '12px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div>安全警報</div>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      帳戶安全相關通知
                    </Text>
                  </div>
                  <Switch 
                    checked={settings.notifications.securityAlerts}
                    onChange={(checked) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, securityAlerts: checked }
                    }))}
                  />
                </div>
              </Space>
            </Card>
          </Col>

          {/* 隱私設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <LockOutlined />
                  <span>{t('settings.privacy')}</span>
                </Space>
              }
            >
              <Form layout="vertical">
                <Form.Item label="個人資料可見性">
                  <Select 
                    value={settings.privacy.profileVisibility}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      privacy: { ...prev.privacy, profileVisibility: value }
                    }))}
                    style={{ width: '100%' }}
                  >
                    <Option value="public">公開</Option>
                    <Option value="private">私人</Option>
                    <Option value="friends">僅好友</Option>
                  </Select>
                </Form.Item>

                <Space direction="vertical" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>顯示活動狀態</span>
                    <Switch 
                      checked={settings.privacy.showActivity}
                      onChange={(checked) => setSettings(prev => ({
                        ...prev,
                        privacy: { ...prev.privacy, showActivity: checked }
                      }))}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>允許數據分析</span>
                    <Switch 
                      checked={settings.privacy.allowAnalytics}
                      onChange={(checked) => setSettings(prev => ({
                        ...prev,
                        privacy: { ...prev.privacy, allowAnalytics: checked }
                      }))}
                    />
                  </div>
                </Space>
              </Form>
            </Card>
          </Col>

          {/* API 偏好設定 */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <EyeOutlined />
                  <span>{t('settings.api_preferences')}</span>
                </Space>
              }
            >
              <Form layout="vertical">
                <Form.Item label="預設響應格式">
                  <Select 
                    value={settings.apiPreferences.defaultFormat}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      apiPreferences: { ...prev.apiPreferences, defaultFormat: value }
                    }))}
                    style={{ width: '100%' }}
                  >
                    <Option value="json">JSON</Option>
                    <Option value="xml">XML</Option>
                    <Option value="yaml">YAML</Option>
                  </Select>
                </Form.Item>

                <Form.Item label="偏好的程式語言">
                  <Select
                    mode="multiple"
                    value={settings.apiPreferences.preferredLanguages}
                    onChange={(value) => setSettings(prev => ({
                      ...prev,
                      apiPreferences: { ...prev.apiPreferences, preferredLanguages: value }
                    }))}
                    style={{ width: '100%' }}
                    placeholder="選擇偏好的程式語言"
                  >
                    <Option value="javascript">JavaScript</Option>
                    <Option value="python">Python</Option>
                    <Option value="java">Java</Option>
                    <Option value="php">PHP</Option>
                    <Option value="go">Go</Option>
                    <Option value="rust">Rust</Option>
                  </Select>
                </Form.Item>

                <Space direction="vertical" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>自動保存請求</span>
                    <Switch 
                      checked={settings.apiPreferences.autoSave}
                      onChange={(checked) => setSettings(prev => ({
                        ...prev,
                        apiPreferences: { ...prev.apiPreferences, autoSave: checked }
                      }))}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>顯示代碼範例</span>
                    <Switch 
                      checked={settings.apiPreferences.showCodeExamples}
                      onChange={(checked) => setSettings(prev => ({
                        ...prev,
                        apiPreferences: { ...prev.apiPreferences, showCodeExamples: checked }
                      }))}
                    />
                  </div>
                </Space>
              </Form>
            </Card>
          </Col>
        </Row>

        {/* 保存按鈕 */}
        <div style={{ marginTop: '32px', textAlign: 'center' }}>
          <Button
            type="primary"
            size="large"
            icon={<SaveOutlined />}
            loading={loading}
            onClick={handleSave}
            style={{
              borderRadius: '8px',
              padding: '8px 32px',
              height: 'auto'
            }}
          >
            {t('common.save')}{t('header.settings')}
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
}

export default SettingsPage;