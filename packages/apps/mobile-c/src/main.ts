import { createApp } from 'vue';
import { createPinia } from 'pinia';
import MobileUI from '@insurance/mobile-ui';
import { ThemeManager } from '@insurance/theme';
import type { TenantConfig } from '@insurance/types';
import App from './App.vue';

const app = createApp(App);

// 安装插件
app.use(createPinia());
app.use(MobileUI);

// 初始化租户主题 (示例)
const themeManager = new ThemeManager();
const mockTenantConfig: TenantConfig = {
  id: 'tenant-001',
  name: '平安保险',
  theme: {
    primaryColor: '#1890ff',
    logoUrl: '/logo-pingan.png'
  },
  features: {
    insurance: true,
    wealth: true,
    loans: false
  }
};

themeManager.setTheme(mockTenantConfig);

app.mount('#app');