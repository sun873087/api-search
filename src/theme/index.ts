import type { ThemeConfig } from 'antd';

// Ant Design 主題配置
export const theme: ThemeConfig = {
  token: {
    // 主色調
    colorPrimary: '#1890ff',
    
    // 字體設置
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontSize: 14,
    
    // 邊框設置
    borderRadius: 6,
    
    // 間距設置 (8px 基準)
    padding: 16,
    margin: 16,
    
    // 色彩設置
    colorBgBase: '#ffffff',
    colorTextBase: '#000000d9',
    colorBorder: '#d9d9d9',
    
    // 陰影設置
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02)',
    
    // 成功、警告、錯誤色彩
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1890ff',
    
    // 連結色彩
    colorLink: '#1890ff',
    colorLinkHover: '#40a9ff',
    colorLinkActive: '#096dd9',
  },
  components: {
    // 按鈕組件定制
    Button: {
      borderRadius: 6,
      controlHeight: 40,
      paddingContentHorizontal: 16,
    },
    
    // 輸入框組件定制
    Input: {
      borderRadius: 6,
      controlHeight: 40,
      paddingInline: 12,
    },
    
    // 卡片組件定制
    Card: {
      borderRadius: 8,
      paddingLG: 24,
    },
    
    // 標籤組件定制
    Tag: {
      borderRadius: 4,
    },
    
    // 導航組件定制
    Menu: {
      borderRadius: 6,
      itemHeight: 40,
    },
    
    // 表格組件定制
    Table: {
      borderRadius: 6,
      headerBg: '#fafafa',
    },
    
    // 分頁組件定制
    Pagination: {
      itemSize: 32,
      borderRadius: 6,
    },
    
    // 模態框組件定制
    Modal: {
      borderRadius: 8,
    },
    
    // 抽屜組件定制
    Drawer: {
      borderRadius: 0,
    },
    
    // 下拉選單組件定制
    Dropdown: {
      borderRadius: 6,
    },
    
    // 工具提示組件定制
    Tooltip: {
      borderRadius: 6,
    },
  },
};

export default theme;