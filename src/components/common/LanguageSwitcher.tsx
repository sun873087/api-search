import React from 'react';
import { Select, Space } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Option } = Select;

interface LanguageSwitcherProps {
  size?: 'small' | 'middle' | 'large';
  showIcon?: boolean;
  style?: React.CSSProperties;
  onChange?: (language: string) => void;
}

const languages = [
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

function LanguageSwitcher({ 
  size = 'middle', 
  showIcon = true, 
  style,
  onChange 
}: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    onChange?.(languageCode);
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  return (
    <Select
      value={i18n.language}
      onChange={handleLanguageChange}
      size={size}
      style={{ minWidth: '120px', ...style }}
      suffixIcon={showIcon ? <GlobalOutlined /> : undefined}
    >
      {languages.map((language) => (
        <Option key={language.code} value={language.code}>
          <Space>
            <span>{language.flag}</span>
            <span>{language.name}</span>
          </Space>
        </Option>
      ))}
    </Select>
  );
}

export default LanguageSwitcher;