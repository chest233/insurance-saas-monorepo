import { createApp } from 'vue';
import { createPinia } from 'pinia';
import MobileUI from '@insurance/mobile-ui';
import { ThemeManager } from '@insurance/theme';
import type { TenantConfig } from '@insurance/types';
import App from './App.vue';

const app = createApp(App);

app.use(createPinia());
app.use(MobileUI);

// B端专用主题配置
const themeManager = new ThemeManager();
const mockTenantConfig: TenantConfig = {
  id: 'tenant-b-001',
  name: '太平洋保险',
  theme: {
    primaryColor: '#52c41a',
    logoUrl: '/logo-taiping.png'
  },
  features: {
    insurance: true,
    wealth: true,
    loans: true
  }
};

themeManager.setTheme(mockTenantConfig);

app.mount('#app');