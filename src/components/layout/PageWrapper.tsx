import React from 'react';
import { Breadcrumb, Space, Typography, Spin } from 'antd';
import { BreadcrumbItem } from '@/types';
import Container from './Container';

const { Title } = Typography;

interface PageWrapperProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  loading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  headerActions?: React.ReactNode;
  showHeader?: boolean;
  containerProps?: {
    maxWidth?: number | string;
    padding?: string | number;
    fluid?: boolean;
  };
}

function PageWrapper({
  children,
  title,
  subtitle,
  breadcrumbs,
  loading = false,
  className,
  style,
  headerActions,
  showHeader = true,
  containerProps,
}: PageWrapperProps) {
  const breadcrumbItems = breadcrumbs?.map((item) => ({
    title: item.icon ? (
      <Space>
        {item.icon}
        {item.title}
      </Space>
    ) : item.title,
    href: item.path,
  }));

  return (
    <div className={className} style={style}>
      <Container {...containerProps}>
        {/* 頁面標題區域 */}
        {showHeader && (title || breadcrumbs || headerActions) && (
          <div style={{ marginBottom: '24px' }}>
            {/* 麵包屑導航 */}
            {breadcrumbs && breadcrumbs.length > 0 && (
              <Breadcrumb 
                items={breadcrumbItems}
                style={{ marginBottom: '16px' }}
              />
            )}

            {/* 頁面標題和操作區域 */}
            {(title || headerActions) && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: subtitle ? '8px' : 0,
                  flexWrap: 'wrap',
                  gap: '16px',
                }}
              >
                {title && (
                  <Title 
                    level={1} 
                    style={{ 
                      margin: 0,
                      fontSize: '28px',
                      fontWeight: 600,
                    }}
                  >
                    {title}
                  </Title>
                )}
                {headerActions && (
                  <div style={{ flexShrink: 0 }}>
                    {headerActions}
                  </div>
                )}
              </div>
            )}

            {/* 副標題 */}
            {subtitle && (
              <Typography.Paragraph 
                style={{ 
                  margin: 0,
                  fontSize: '16px',
                  color: '#666',
                }}
              >
                {subtitle}
              </Typography.Paragraph>
            )}
          </div>
        )}

        {/* 頁面內容 */}
        <Spin spinning={loading} size="large">
          <div style={{ minHeight: loading ? '200px' : 'auto' }}>
            {children}
          </div>
        </Spin>
      </Container>
    </div>
  );
}

export default PageWrapper;