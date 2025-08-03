import React from 'react';
import { Outlet } from 'react-router-dom';
import { Layout as AntLayout } from 'antd';
import Header from './Header';
import Footer from './Footer';

const { Content } = AntLayout;

interface LayoutProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  showHeader?: boolean;
  showFooter?: boolean;
  contentStyle?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
  maxWidth?: number | string;
}

function Layout({ 
  children,
  className,
  style,
  showHeader = true,
  showFooter = true,
  contentStyle,
  containerStyle,
  maxWidth = '1400px',
}: LayoutProps) {
  return (
    <AntLayout 
      className={className}
      style={{ 
        minHeight: '100vh',
        ...style,
      }}
    >
      {showHeader && <Header />}

      <Content 
        style={{ 
          background: '#f8fafc',
          ...contentStyle,
        }}
      >
        <div
          style={{
            maxWidth,
            margin: '0 auto',
            padding: '24px',
            minHeight: '400px',
            ...containerStyle,
          }}
        >
          {children || <Outlet />}
        </div>
      </Content>

      {showFooter && <Footer />}
    </AntLayout>
  );
}

export default Layout;