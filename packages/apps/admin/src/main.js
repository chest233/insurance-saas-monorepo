import Vue from 'vue';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import { formatCurrency, getRiskLevelText } from '@insurance/utils';
import App from './App.vue';

Vue.use(ElementUI);

// 全局工具函数
Vue.prototype.$formatCurrency = formatCurrency;
Vue.prototype.$getRiskLevelText = getRiskLevelText;

Vue.config.productionTip = false;

new Vue({
  render: h => h(App),
}).$mount('#app');