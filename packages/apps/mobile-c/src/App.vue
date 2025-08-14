<template>
  <div class="mobile-c-app">
    <header class="app-header">
      <h1>{{ tenantName }}保险理财平台</h1>
      <img data-logo alt="租户logo" class="tenant-logo" />
    </header>
    
    <main class="app-main">
      <section class="product-section">
        <h2>热门保险产品</h2>
        <div class="product-card">
          <h3>{{ insuranceProduct.name }}</h3>
          <p>保额: {{ formatCurrency(insuranceProduct.coverage) }}</p>
          <p>保费: {{ formatCurrency(insuranceProduct.premium) }}</p>
          <Button type="primary" @click="handleInsure">立即投保</Button>
        </div>
      </section>

      <section class="product-section">
        <h2>推荐理财产品</h2>
        <div class="product-card">
          <h3>{{ financialProduct.name }}</h3>
          <p>预期收益: {{ financialProduct.expectedReturn }}%</p>
          <p>风险等级: {{ getRiskLevelText(financialProduct.riskLevel) }}</p>
          <Button type="secondary" @click="handleInvest">了解详情</Button>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@insurance/mobile-ui';
import { formatCurrency, getRiskLevelText } from '@insurance/utils';
import type { InsuranceProduct, FinancialProduct } from '@insurance/types';

const tenantName = ref('平安');

const insuranceProduct = ref<InsuranceProduct>({
  id: '1',
  name: '平安福终身寿险',
  type: 'life',
  premium: 5000,
  coverage: 500000
});

const financialProduct = ref<FinancialProduct>({
  id: '1', 
  name: '平安盈聚宝',
  type: 'insurance',
  expectedReturn: 4.5,
  riskLevel: 2
});

const handleInsure = () => {
  alert('跳转到投保页面');
};

const handleInvest = () => {
  alert('跳转到理财详情页面');
};
</script>

<style scoped>
.mobile-c-app {
  max-width: 375px;
  margin: 0 auto;
  background: #f5f5f5;
  min-height: 100vh;
}

.app-header {
  background: var(--primary-color, #1890ff);
  color: white;
  padding: 20px;
  text-align: center;
}

.tenant-logo {
  width: 40px;
  height: 40px;
  margin-left: 10px;
}

.app-main {
  padding: 20px;
}

.product-section {
  margin-bottom: 30px;
}

.product-section h2 {
  margin-bottom: 15px;
  color: #333;
}

.product-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.product-card h3 {
  margin-bottom: 10px;
  color: var(--primary-color, #1890ff);
}

.product-card p {
  margin: 8px 0;
  color: #666;
}
</style>