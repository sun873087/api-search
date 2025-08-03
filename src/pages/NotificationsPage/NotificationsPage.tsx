import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Card, 
  Typography, 
  List, 
  Button, 
  Space, 
  Badge, 
  Empty,
  Tabs,
  Row,
  Col,
  Statistic
} from 'antd';
import { 
  BellOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  DeleteOutlined,
  EyeOutlined,
  ClearOutlined,
  FilterOutlined
} from '@ant-design/icons';
import { PageWrapper } from '@/components';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

function NotificationsPage() {
  const { t } = useTranslation();
  
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'success',
      title: 'API 註冊成功',
      message: '您的新 API "Payment Gateway" 已成功註冊並通過審核。現在可以開始使用此 API 進行金流處理。',
      time: '2024-01-15 14:30',
      read: false,
      category: 'system'
    },
    {
      id: '2', 
      type: 'info',
      title: 'API 更新通知',
      message: 'Weather API v2.1 已發布新版本，包含更多城市數據和更準確的預報功能。建議更新到最新版本。',
      time: '2024-01-15 13:15',
      read: false,
      category: 'update'
    },
    {
      id: '3',
      type: 'warning',
      title: '使用量警告',
      message: '您本月的 API 調用次數已達到 80%。為避免服務中斷，請考慮升級方案或優化使用頻率。',
      time: '2024-01-15 11:45',
      read: true,
      category: 'billing'
    },
    {
      id: '4',
      type: 'info',
      title: '新功能發布',
      message: 'API Hub 新增了實時監控功能，您可以在控制台中查看 API 的即時使用狀況和性能指標。',
      time: '2024-01-14 16:20',
      read: true,
      category: 'feature'
    },
    {
      id: '5',
      type: 'success',
      title: '支付成功',
      message: '您的月付費方案已成功續費，服務將繼續正常運行。感謝您的支持！',
      time: '2024-01-14 09:30',
      read: true,
      category: 'billing'
    }
  ]);

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDeleteNotification = (notificationId: string) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />;
      case 'warning':
        return <ExclamationCircleOutlined style={{ color: '#faad14', fontSize: '16px' }} />;
      case 'info':
        return <InfoCircleOutlined style={{ color: '#1890ff', fontSize: '16px' }} />;
      default:
        return <BellOutlined style={{ color: '#666', fontSize: '16px' }} />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const totalCount = notifications.length;

  const filterNotifications = (category?: string) => {
    if (!category) return notifications;
    return notifications.filter(n => n.category === category);
  };

  const renderNotificationList = (data: typeof notifications) => (
    <List
      dataSource={data}
      renderItem={(item) => (
        <List.Item
          style={{
            padding: '16px 0',
            backgroundColor: item.read ? '#fff' : '#f6ffed',
            borderLeft: item.read ? '4px solid transparent' : '4px solid #52c41a',
            paddingLeft: '20px',
            marginBottom: '8px',
            borderRadius: '8px',
            border: '1px solid #f0f0f0'
          }}
          actions={[
            !item.read && (
              <Button
                type="text"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => handleMarkAsRead(item.id)}
                title="標記為已讀"
              />
            ),
            <Button
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteNotification(item.id)}
              title="刪除通知"
              danger
            />
          ].filter(Boolean)}
        >
          <List.Item.Meta
            avatar={getNotificationIcon(item.type)}
            title={
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: '16px',
                  fontWeight: item.read ? 'normal' : '600',
                  color: '#262626'
                }}>
                  {item.title}
                </span>
                {!item.read && (
                  <Badge 
                    status="processing" 
                    text="未讀" 
                    style={{ fontSize: '12px', color: '#52c41a' }}
                  />
                )}
              </div>
            }
            description={
              <div>
                <div style={{
                  fontSize: '14px',
                  color: '#666',
                  marginBottom: '8px',
                  lineHeight: '1.5'
                }}>
                  {item.message}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#999',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>{item.time}</span>
                  <span style={{
                    padding: '2px 8px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}>
                    {item.category === 'system' && '系統'}
                    {item.category === 'update' && '更新'}
                    {item.category === 'billing' && '帳務'}
                    {item.category === 'feature' && '功能'}
                  </span>
                </div>
              </div>
            }
          />
        </List.Item>
      )}
    />
  );

  return (
    <PageWrapper>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px' }}>
        {/* 頁面標題和統計 */}
        <div style={{ marginBottom: '32px' }}>
          <Title level={2} style={{ marginBottom: '16px' }}>
            <BellOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
            通知中心
          </Title>
          
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="總通知數"
                  value={totalCount}
                  prefix={<BellOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="未讀通知"
                  value={unreadCount}
                  prefix={<ExclamationCircleOutlined />}
                  valueStyle={{ color: '#cf1322' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card>
                <Statistic
                  title="已讀通知"
                  value={totalCount - unreadCount}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#3f8600' }}
                />
              </Card>
            </Col>
          </Row>
        </div>

        {/* 操作按鈕 */}
        <div style={{ marginBottom: '24px' }}>
          <Space>
            <Button
              type="primary"
              icon={<EyeOutlined />}
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
            >
              全部標記為已讀
            </Button>
            <Button
              icon={<ClearOutlined />}
              onClick={handleClearAll}
              disabled={totalCount === 0}
              danger
            >
              清除全部通知
            </Button>
          </Space>
        </div>

        {/* 通知列表 */}
        <Card>
          {notifications.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span>
                  暫無通知
                  <br />
                  <Text type="secondary">當有新的 API 更新或重要訊息時，會在這裡顯示</Text>
                </span>
              }
              style={{ padding: '60px 0' }}
            />
          ) : (
            <Tabs defaultActiveKey="all" size="large">
              <TabPane 
                tab={`全部 (${totalCount})`} 
                key="all"
              >
                {renderNotificationList(notifications)}
              </TabPane>
              <TabPane 
                tab={`未讀 (${unreadCount})`} 
                key="unread"
              >
                {renderNotificationList(notifications.filter(n => !n.read))}
              </TabPane>
              <TabPane 
                tab="系統通知" 
                key="system"
              >
                {renderNotificationList(filterNotifications('system'))}
              </TabPane>
              <TabPane 
                tab="更新通知" 
                key="update"
              >
                {renderNotificationList(filterNotifications('update'))}
              </TabPane>
              <TabPane 
                tab="帳務通知" 
                key="billing"
              >
                {renderNotificationList(filterNotifications('billing'))}
              </TabPane>
            </Tabs>
          )}
        </Card>
      </div>
    </PageWrapper>
  );
}

export default NotificationsPage;