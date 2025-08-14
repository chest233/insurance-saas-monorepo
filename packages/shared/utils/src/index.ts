import type { TenantConfig } from '@insurance/types';

// 金额格式化
export const formatCurrency = (amount: number, currency = '¥'): string => {
  return `${currency}${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}`;
};

// 手机号脱敏
export const maskPhone = (phone: string): string => {
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
};

// 身份证脱敏
export const maskIdCard = (idCard: string): string => {
  return idCard.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2');
};

// 风险等级转换
export const getRiskLevelText = (level: number): string => {
  const riskMap: Record<number, string> = {
    1: '低风险',
    2: '中低风险', 
    3: '中风险',
    4: '中高风险',
    5: '高风险'
  };
  return riskMap[level] || '未知风险';
};

// 租户主题应用
export const applyTenantTheme = (config: TenantConfig): void => {
  document.documentElement.style.setProperty('--primary-color', config.theme.primaryColor);
  if (config.theme.customCSS) {
    const style = document.createElement('style');
    style.textContent = config.theme.customCSS;
    document.head.appendChild(style);
  }
};