import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout, Menu, Button, Space, Typography, Badge, Avatar, Dropdown, Drawer, List, Empty, Divider } from 'antd';
import { 
  SearchOutlined, 
  PlusOutlined, 
  ApiOutlined, 
  UserOutlined, 
  SettingOutlined,
  LogoutOutlined,
  HeartOutlined,
  BellOutlined,
  MenuOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  DeleteOutlined
} from '@ant-design/icons';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

interface HeaderProps {
  className?: string;
  style?: React.CSSProperties;
}

function Header({ className, style }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [isMobile, setIsMobile] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'success',
      title: 'API 註冊成功',
      message: '您的新 API "Payment Gateway" 已成功註冊並通過審核',
      time: '2分鐘前',
      read: false,
    },
    {
      id: '2', 
      type: 'info',
      title: 'API 更新通知',
      message: 'Weather API v2.1 已發布新版本，包含更多城市數據',
      time: '1小時前',
      read: false,
    },
    {
      id: '3',
      type: 'warning',
      title: '使用量警告',
      message: '您本月的 API 調用次數已達到 80%',
      time: '3小時前',
      read: true,
    },
  ]);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const menuItems = [
    {
      key: '/',
      icon: <SearchOutlined />,
      label: t('header.search_placeholder'),
    },
    {
      key: '/categories',
      label: t('filters.category'),
    },
    {
      key: '/docs',
      label: t('detail.documentation'),
    },
    {
      key: '/register',
      icon: <PlusOutlined />,
      label: t('header.register_api'),
      style: { 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '20px',
        color: 'white',
        fontWeight: 'bold'
      }
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: t('header.profile'),
    },
    {
      key: 'favorites',
      icon: <HeartOutlined />,
      label: t('header.favorites'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: t('header.settings'),
    },
    { 
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t('header.logout'),
      danger: true,
    },
  ];

  const handleMenuClick = (key: string) => {
    navigate(key);
    setDrawerVisible(false);
  };

  const handleUserMenuClick = ({ key }: { key: string }) => {
    switch (key) {
      case 'profile':
        navigate('/profile');
        break;
      case 'favorites':
        navigate('/favorites');
        break;
      case 'settings':
        navigate('/settings');
        break;
      case 'logout':
        // 處理登出邏輯
        console.log('logout');
        break;
      default:
        break;
    }
  };

  const handleNotificationClick = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'warning':
        return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
      case 'info':
        return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
      default:
        return <BellOutlined style={{ color: '#666' }} />;
    }
  };

  const notificationDropdown = (
    <div style={{ 
      width: '360px', 
      maxHeight: '400px', 
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
      border: '1px solid #f0f0f0'
    }}>
      <div style={{ 
        padding: '16px 20px', 
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Typography.Title level={5} style={{ margin: 0 }}>
          通知中心
        </Typography.Title>
        {notifications.length > 0 && (
          <Button 
            type="text" 
            size="small"
            icon={<DeleteOutlined />}
            onClick={handleClearAllNotifications}
            style={{ color: '#666' }}
          >
            清除全部
          </Button>
        )}
      </div>
      
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {notifications.length === 0 ? (
          <Empty 
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="暫無通知"
            style={{ padding: '40px 20px' }}
          />
        ) : (
          <List
            dataSource={notifications}
            renderItem={(item) => (
              <List.Item
                style={{ 
                  padding: '12px 20px',
                  cursor: 'pointer',
                  backgroundColor: item.read ? '#fff' : '#f6ffed',
                  borderLeft: item.read ? '3px solid transparent' : '3px solid #52c41a'
                }}
                onClick={() => handleNotificationClick(item.id)}
              >
                <List.Item.Meta
                  avatar={getNotificationIcon(item.type)}
                  title={
                    <div style={{ 
                      fontSize: '14px', 
                      fontWeight: item.read ? 'normal' : '600',
                      color: '#262626'
                    }}>
                      {item.title}
                    </div>
                  }
                  description={
                    <div>
                      <div style={{ 
                        fontSize: '13px', 
                        color: '#666', 
                        marginBottom: '4px',
                        lineHeight: '1.4'
                      }}>
                        {item.message}
                      </div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#999' 
                      }}>
                        {item.time}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </div>
      
      {notifications.length > 0 && (
        <>
          <Divider style={{ margin: 0 }} />
          <div style={{ 
            padding: '12px 20px', 
            textAlign: 'center',
            backgroundColor: '#fafafa'
          }}>
            <Button 
              type="link" 
              size="small"
              onClick={() => {
                navigate('/notifications');
              }}
            >
              查看全部通知
            </Button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <AntHeader
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        '@media (min-width: 768px)': {
          padding: '0 40px',
        },
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        ...style,
      }}
    >
      {/* Logo 區域 */}
      <Space
        style={{ cursor: 'pointer' }}
        onClick={() => navigate('/')}
        size="middle"
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ApiOutlined style={{ fontSize: '20px', color: 'white' }} />
        </div>
        <Title 
          level={3} 
          style={{ 
            margin: 0, 
            color: '#1f1f1f', 
            fontWeight: 'bold',
            fontSize: '18px',
            whiteSpace: 'nowrap'
          }}
        >
          {t('header.title')}
        </Title>
      </Space>

      {/* 中間導航選單 - 電腦版 */}
      {!isMobile && (
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => handleMenuClick(key)}
          style={{
            border: 'none',
            background: 'transparent',
            flex: 1,
            justifyContent: 'center',
            minWidth: 0,
            overflow: 'hidden'
          }}
        />
      )}

      {/* 右側功能區 */}
      <Space size={isMobile ? "small" : "middle"}>
        {/* 手機版菜單按鈕 */}
        {isMobile && (
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerVisible(true)}
            style={{ 
              color: '#000',
              borderRadius: '50%' 
            }}
          />
        )}
        
        {/* 通知 */}
        {!isMobile && (
          <Dropdown
            dropdownRender={() => notificationDropdown}
            trigger={['click']}
            placement="bottomRight"
            arrow={false}
          >
            <Badge count={unreadCount} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                style={{ 
                  borderRadius: '50%',
                  color: '#000'
                }}
              />
            </Badge>
          </Dropdown>
        )}

        {/* 用戶選單 */}
        <Dropdown
          menu={{ 
            items: userMenuItems,
            onClick: handleUserMenuClick,
          }}
          trigger={['click']}
          placement="bottomRight"
        >
          <Space style={{ 
            cursor: 'pointer', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            background: '#f5f5f5' 
          }}>
            <Avatar size="small" icon={<UserOutlined />} />
          </Space>
        </Dropdown>
      </Space>

      {/* 手機版抽屜菜單 */}
      <Drawer
        title={
          <Space>
            <div
              style={{
                width: '32px',
                height: '32px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ApiOutlined style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span>{t('header.title')}</span>
          </Space>
        }
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={280}
      >
        <Menu
          mode="vertical"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => handleMenuClick(key)}
          style={{
            border: 'none',
            background: 'transparent'
          }}
        />
        
        <div style={{ marginTop: '24px', padding: '16px 0', borderTop: '1px solid #f0f0f0' }}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button
              block
              type="text"
              icon={<BellOutlined />}
              onClick={() => {
                // 在手機版可以導航到通知頁面
                navigate('/notifications');
                setDrawerVisible(false);
              }}
            >
              {t('header.notifications')} ({unreadCount})
            </Button>
            
            <Button
              block
              type="text"
              icon={<UserOutlined />}
              onClick={() => {
                navigate('/profile');
                setDrawerVisible(false);
              }}
            >
              {t('header.profile')}
            </Button>
            
            <Button
              block
              type="text"
              icon={<HeartOutlined />}
              onClick={() => {
                navigate('/favorites');
                setDrawerVisible(false);
              }}
            >
              {t('header.favorites')}
            </Button>
            
            <Button
              block
              type="text"
              icon={<SettingOutlined />}
              onClick={() => {
                navigate('/settings');
                setDrawerVisible(false);
              }}
            >
              {t('header.settings')}
            </Button>
          </Space>
        </div>
      </Drawer>
    </AntHeader>
  );
}

export default Header;