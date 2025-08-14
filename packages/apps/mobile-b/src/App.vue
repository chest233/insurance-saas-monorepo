<template>
  <div class="mobile-b-app">
    <header class="app-header">
      <h1>代理人工作台</h1>
      <div class="agent-info">
        <span>{{ agentInfo.name }}</span>
        <span class="agent-level">{{ agentInfo.role === 'agent' ? '代理人' : '机构' }}</span>
      </div>
    </header>

    <main class="app-main">
      <section class="stats-section">
        <h2>今日业绩</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">{{ stats.todayInsurance }}</div>
            <div class="stat-label">保险成交</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ formatCurrency(stats.todayCommission) }}</div>
            <div class="stat-label">佣金收入</div>
          </div>
        </div>
      </section>

      <section class="action-section">
        <h2>快捷操作</h2>
        <div class="action-buttons">
          <Button type="primary" @click="handleNewCustomer">新增客户</Button>
          <Button type="secondary" @click="handleFollowUp">跟进客户</Button>
          <Button @click="handleViewReports">查看报表</Button>
        </div>
      </section>

      <section class="customer-section">
        <h2>今日待跟进客户</h2>
        <div class="customer-list">
          <div v-for="customer in pendingCustomers" :key="customer.id" class="customer-item">
            <div class="customer-info">
              <h4>{{ customer.name }}</h4>
              <p>{{ maskPhone(customer.phone) }}</p>
            </div>
            <Button size="small" @click="handleContactCustomer(customer)">联系</Button>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@insurance/mobile-ui';
import { formatCurrency, maskPhone } from '@insurance/utils';
import type { User } from '@insurance/types';

const agentInfo = ref<User>({
  id: '1',
  name: '张小明',
  email: 'zhang@example.com',
  role: 'agent'
});

const stats = ref({
  todayInsurance: 3,
  todayCommission: 15000
});

const pendingCustomers = ref([
  { id: '1', name: '李女士', phone: '13812345678' },
  { id: '2', name: '王先生', phone: '13987654321' }
]);

const handleNewCustomer = () => {
  alert('新增客户功能');
};

const handleFollowUp = () => {
  alert('客户跟进功能');
};

const handleViewReports = () => {
  alert('查看业绩报表');
};

const handleContactCustomer = (customer: any) => {
  alert(`联系客户: ${customer.name}`);
};
</script>

<style scoped>
.mobile-b-app {
  max-width: 375px;
  margin: 0 auto;
  background: #f5f5f5;
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(45deg, var(--primary-color, #1890ff), #40a9ff);
  color: white;
  padding: 20px;
}

.agent-info {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 14px;
}

.agent-level {
  background: rgba(255,255,255,0.2);
  padding: 4px 8px;
  border-radius: 4px;
}

.app-main {
  padding: 20px;
}

.stats-section,
.action-section,
.customer-section {
  margin-bottom: 30px;
}

.stats-section h2,
.action-section h2,
.customer-section h2 {
  margin-bottom: 15px;
  color: #333;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.stat-item {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-color, #1890ff);
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.action-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.customer-list {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.customer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.customer-item:last-child {
  border-bottom: none;
}

.customer-info h4 {
  margin: 0 0 5px 0;
  color: #333;
}

.customer-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
}
</style>