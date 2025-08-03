import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { useTranslation } from 'react-i18next';
import zhTW from 'antd/locale/zh_TW';
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';
import jaJP from 'antd/locale/ja_JP';
import { router } from '@/router';
import { theme } from '@/theme';

const localeMap = {
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  'en': enUS,
  'ja': jaJP,
};

function App() {
  const { i18n } = useTranslation();
  const locale = localeMap[i18n.language as keyof typeof localeMap] || zhTW;

  return (
    <ConfigProvider locale={locale} theme={theme}>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
}

export default App;