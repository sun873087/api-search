import React from 'react';
import { Layout, Space, Typography, Row, Col, Divider } from 'antd';
import { 
  GithubOutlined, 
  TwitterOutlined, 
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';

const { Footer: AntFooter } = Layout;

interface FooterProps {
  className?: string;
  style?: React.CSSProperties;
}

function Footer({ className, style }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <AntFooter 
      className={className}
      style={{ 
        background: '#f8f9fa',
        color: '#666',
        padding: '40px 24px 24px',
        borderTop: '1px solid #e8e8e8',
        ...style,
      }}
    >
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* 版權資訊 */}
      <div style={{ 
        textAlign: 'center',
        padding: '16px 0'
      }}>
        <Typography.Text 
          style={{ 
            color: '#999',
            fontSize: '14px'
          }}
        >
          &copy; {currentYear} API Hub. 版權所有. | 
          <span style={{ margin: '0 8px' }}>•</span>
          建立更好的 API 生態系統
          <span style={{ margin: '0 8px' }}>•</span>
          讓開發變得更簡單
        </Typography.Text>
      </div>
    </div>
    </AntFooter>
  );
}

export default Footer;