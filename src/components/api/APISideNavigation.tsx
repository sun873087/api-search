import React, { useState, useEffect } from 'react';
import { Menu, Input, Typography, Card } from 'antd';
import { 
  FileTextOutlined, 
  SearchOutlined, 
  BookOutlined,
  SettingOutlined,
  CodeOutlined,
  DatabaseOutlined,
  SafetyOutlined 
} from '@ant-design/icons';

const { Search } = Input;
const { Text } = Typography;

interface APISideNavigationProps {
  activeKey?: string;
  onMenuClick?: (key: string) => void;
  onSearch?: (value: string) => void;
}

function APISideNavigation({ 
  activeKey = 'overview', 
  onMenuClick,
  onSearch 
}: APISideNavigationProps) {
  const [searchText, setSearchText] = useState('');
  const [filteredItems, setFilteredItems] = useState<any[]>([]);

  // 導航項目定義
  const navigationItems = [
    {
      key: 'overview',
      label: 'API 概覽',
      icon: <BookOutlined />,
      children: [
        { key: 'overview-basic', label: '基本資訊' },
        { key: 'overview-features', label: '功能特色' },
        { key: 'overview-pricing', label: '價格方案' },
      ]
    },
    {
      key: 'endpoints',
      label: 'API 端點',
      icon: <CodeOutlined />,
      children: [
        { key: 'endpoints-users', label: '用戶管理' },
        { key: 'endpoints-auth', label: '認證授權' },
        { key: 'endpoints-data', label: '數據操作' },
        { key: 'endpoints-files', label: '文件處理' },
      ]
    },
    {
      key: 'models',
      label: '數據模型',
      icon: <DatabaseOutlined />,
      children: [
        { key: 'models-user', label: 'User' },
        { key: 'models-auth', label: 'Auth' },
        { key: 'models-response', label: 'Response' },
        { key: 'models-error', label: 'Error' },
      ]
    },
    {
      key: 'authentication',
      label: '認證方式',
      icon: <SafetyOutlined />,
      children: [
        { key: 'auth-apikey', label: 'API Key' },
        { key: 'auth-oauth', label: 'OAuth 2.0' },
        { key: 'auth-jwt', label: 'JWT Token' },
      ]
    },
    {
      key: 'examples',
      label: '代碼範例',
      icon: <FileTextOutlined />,
      children: [
        { key: 'examples-js', label: 'JavaScript' },
        { key: 'examples-python', label: 'Python' },
        { key: 'examples-php', label: 'PHP' },
        { key: 'examples-curl', label: 'cURL' },
      ]
    },
    {
      key: 'guides',
      label: '使用指南',
      icon: <BookOutlined />,
      children: [
        { key: 'guides-quickstart', label: '快速開始' },
        { key: 'guides-best-practices', label: '最佳實踐' },
        { key: 'guides-troubleshooting', label: '問題排查' },
      ]
    },
    {
      key: 'settings',
      label: '設置選項',
      icon: <SettingOutlined />,
      children: [
        { key: 'settings-general', label: '一般設置' },
        { key: 'settings-security', label: '安全設置' },
        { key: 'settings-notifications', label: '通知設置' },
      ]
    }
  ];

  // 搜尋功能
  useEffect(() => {
    if (!searchText) {
      setFilteredItems(navigationItems);
      return;
    }

    const filtered = navigationItems.filter(item => {
      const itemMatch = item.label.toLowerCase().includes(searchText.toLowerCase());
      const childrenMatch = item.children?.some(child => 
        child.label.toLowerCase().includes(searchText.toLowerCase())
      );
      return itemMatch || childrenMatch;
    }).map(item => ({
      ...item,
      children: item.children?.filter(child =>
        child.label.toLowerCase().includes(searchText.toLowerCase()) ||
        item.label.toLowerCase().includes(searchText.toLowerCase())
      )
    }));

    setFilteredItems(filtered);
  }, [searchText]);

  const handleSearch = (value: string) => {
    setSearchText(value);
    onSearch?.(value);
  };

  const handleMenuClick = ({ key }: { key: string }) => {
    onMenuClick?.(key);
  };

  // 轉換為 Ant Design Menu 格式
  const menuItems = filteredItems.map(item => ({
    key: item.key,
    icon: item.icon,
    label: item.label,
    children: item.children?.map(child => ({
      key: child.key,
      label: child.label,
    }))
  }));

  return (
    <Card
      style={{
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        height: '100%',
      }}
      bodyStyle={{ padding: '16px' }}
    >
      {/* 搜尋區域 */}
      <div style={{ marginBottom: '16px' }}>
        <Search
          placeholder="搜尋文檔內容..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onSearch={handleSearch}
          size="small"
          allowClear
        />
      </div>

      {/* 導航選單 */}
      <Menu
        mode="inline"
        selectedKeys={[activeKey]}
        defaultOpenKeys={['overview', 'endpoints']}
        items={menuItems}
        onClick={handleMenuClick}
        style={{
          border: 'none',
          height: 'calc(100vh - 200px)',
          overflowY: 'auto',
        }}
      />

      {/* 搜尋結果提示 */}
      {searchText && filteredItems.length === 0 && (
        <div style={{
          textAlign: 'center',
          color: '#999',
          marginTop: '24px',
          padding: '16px'
        }}>
          <SearchOutlined style={{ fontSize: '24px', marginBottom: '8px' }} />
          <div>未找到相關內容</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            嘗試使用其他關鍵字
          </Text>
        </div>
      )}
    </Card>
  );
}

export default APISideNavigation;