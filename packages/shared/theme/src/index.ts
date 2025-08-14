import type { TenantConfig } from '@insurance/types';

// 默认主题配置
export const defaultThemes = {
  blue: {
    primaryColor: '#1890ff',
    secondaryColor: '#69c0ff',
    successColor: '#52c41a',
    warningColor: '#faad14',
    errorColor: '#f5222d'
  },
  green: {
    primaryColor: '#52c41a',
    secondaryColor: '#95de64',
    successColor: '#1890ff',
    warningColor: '#faad14', 
    errorColor: '#f5222d'
  }
};

// 主题管理器
export class ThemeManager {
  private currentTheme: TenantConfig | null = null;

  setTheme(config: TenantConfig): void {
    this.currentTheme = config;
    this.applyTheme(config);
  }

  private applyTheme(config: TenantConfig): void {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', config.theme.primaryColor);
    
    // 应用自定义CSS
    if (config.theme.customCSS) {
      let styleElement = document.getElementById('tenant-theme-style');
      if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = 'tenant-theme-style';
        document.head.appendChild(styleElement);
      }
      styleElement.textContent = config.theme.customCSS;
    }

    // 更新logo
    const logoElements = document.querySelectorAll('[data-logo]');
    logoElements.forEach(el => {
      (el as HTMLImageElement).src = config.theme.logoUrl;
    });
  }

  getCurrentTheme(): TenantConfig | null {
    return this.currentTheme;
  }
}