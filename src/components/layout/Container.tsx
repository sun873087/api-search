import React from 'react';
import { ConfigProvider } from 'antd';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxWidth?: number | string;
  padding?: string | number;
  fluid?: boolean;
  centered?: boolean;
}

function Container({
  children,
  className,
  style,
  maxWidth = '1400px',
  padding = '24px',
  fluid = false,
  centered = true,
}: ContainerProps) {
  const { theme } = React.useContext(ConfigProvider.ConfigContext) || {};
  const token = theme?.token;

  const containerStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: fluid ? '100%' : maxWidth,
    margin: centered ? '0 auto' : undefined,
    padding: typeof padding === 'number' ? `${padding}px` : padding,
    ...style,
  };

  // 響應式斷點
  const responsiveStyle: React.CSSProperties = {
    [`@media (max-width: ${token?.screenXS || 480}px)`]: {
      padding: '16px',
    },
    [`@media (max-width: ${token?.screenSM || 576}px)`]: {
      padding: '20px',
    },
  };

  return (
    <div 
      className={className}
      style={{
        ...containerStyle,
        ...responsiveStyle,
      }}
    >
      {children}
    </div>
  );
}

export default Container;