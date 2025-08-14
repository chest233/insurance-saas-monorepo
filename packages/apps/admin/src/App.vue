<template>
  <div id="app">
    <el-container class="admin-layout">
      <!-- 侧边栏 -->
      <el-aside width="200px">
        <el-menu
          default-active="1"
          class="el-menu-vertical-demo"
          background-color="#545c64"
          text-color="#fff"
          active-text-color="#ffd04b"
        >
          <div class="logo">
            <h3>保险理财后台</h3>
          </div>
          <el-menu-item index="1">
            <i class="el-icon-s-data"></i>
            <span>数据概览</span>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-user"></i>
            <span>用户管理</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-s-goods"></i>
            <span>产品管理</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-setting"></i>
            <span>租户管理</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主内容 -->
      <el-container>
        <el-header class="admin-header">
          <span class="breadcrumb">数据概览</span>
          <div class="user-info">
            <el-dropdown>
              <span class="el-dropdown-link">
                管理员<i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>个人中心</el-dropdown-item>
                <el-dropdown-item>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </el-header>

        <el-main class="admin-main">
          <!-- 统计卡片 -->
          <el-row :gutter="20" class="stats-row">
            <el-col :span="6" v-for="stat in stats" :key="stat.title">
              <el-card class="stat-card">
                <div class="stat-content">
                  <div class="stat-value">{{ stat.value }}</div>
                  <div class="stat-title">{{ stat.title }}</div>
                </div>
                <i :class="stat.icon" class="stat-icon"></i>
              </el-card>
            </el-col>
          </el-row>

          <!-- 产品列表 -->
          <el-card class="table-card" header="保险产品管理">
            <el-button type="primary" size="small" @click="handleAddProduct">
              <i class="el-icon-plus"></i> 新增产品
            </el-button>
            
            <el-table :data="products" style="width: 100%; margin-top: 20px;">
              <el-table-column prop="name" label="产品名称" width="200"></el-table-column>
              <el-table-column prop="type" label="产品类型" width="120">
                <template slot-scope="scope">
                  <el-tag :type="getProductTypeTag(scope.row.type)">
                    {{ getProductTypeText(scope.row.type) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="premium" label="保费" width="120">
                <template slot-scope="scope">
                  {{ $formatCurrency(scope.row.premium) }}
                </template>
              </el-table-column>
              <el-table-column prop="coverage" label="保额" width="150">
                <template slot-scope="scope">
                  {{ $formatCurrency(scope.row.coverage) }}
                </template>
              </el-table-column>
              <el-table-column label="操作">
                <template slot-scope="scope">
                  <el-button size="mini" @click="handleEdit(scope.row)">编辑</el-button>
                  <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      stats: [
        { title: '总用户数', value: '12,456', icon: 'el-icon-user' },
        { title: '今日新增', value: '234', icon: 'el-icon-plus' },
        { title: '保费收入', value: '¥1,234,567', icon: 'el-icon-money' },
        { title: '理财规模', value: '¥56,789,012', icon: 'el-icon-s-data' }
      ],
      products: [
        {
          id: '1',
          name: '平安福终身寿险',
          type: 'life',
          premium: 5000,
          coverage: 500000
        },
        {
          id: '2', 
          name: '太平洋健康保险',
          type: 'health',
          premium: 3000,
          coverage: 300000
        },
        {
          id: '3',
          name: '人保车险',
          type: 'auto', 
          premium: 2500,
          coverage: 200000
        }
      ]
    };
  },
  methods: {
    getProductTypeText(type) {
      const typeMap = {
        life: '寿险',
        health: '健康险',
        property: '财产险',
        auto: '车险'
      };
      return typeMap[type] || '未知';
    },
    
    getProductTypeTag(type) {
      const tagMap = {
        life: 'success',
        health: 'info', 
        property: 'warning',
        auto: 'danger'
      };
      return tagMap[type] || '';
    },

    handleAddProduct() {
      this.$message.success('新增产品功能');
    },

    handleEdit(row) {
      this.$message.info(`编辑产品: ${row.name}`);
    },

    handleDelete(row) {
      this.$confirm('确认删除该产品?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('删除成功!');
      });
    }
  }
};
</script>

<style>
#app {
  height: 100vh;
}

.admin-layout {
  height: 100%;
}

.logo {
  padding: 20px;
  text-align: center;
  color: white;
  border-bottom: 1px solid #434a50;
}

.logo h3 {
  margin: 0;
  font-size: 16px;
}

.admin-header {
  background: white;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.breadcrumb {
  font-size: 16px;
  color: #303133;
}

.user-info {
  color: #606266;
}

.admin-main {
  background: #f0f2f5;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  position: relative;
  overflow: hidden;
}

.stat-content {
  padding-right: 50px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-title {
  font-size: 14px;
  color: #909399;
}

.stat-icon {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 40px;
  color: #409eff;
  opacity: 0.3;
}

.table-card {
  margin-top: 20px;
}
</style>