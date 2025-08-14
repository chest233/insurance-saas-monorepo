# 保险理财 SAAS Monorepo 项目

一个基于 pnpm workspace 的保险理财 SAAS 平台，支持多租户、Vue2/Vue3 共存的企业级前端架构。

## 🏗️ 项目架构

```
packages/
├── shared/              # 共享包层
│   ├── types/          # TypeScript类型定义
│   ├── utils/          # 通用工具函数
│   └── theme/          # 多租户主题系统
├── ui/                 # UI组件库层
│   └── mobile-ui/      # Vue3移动端组件库
└── apps/               # 应用层
    ├── mobile-c/       # C端移动应用(Vue3)
    ├── mobile-b/       # B端移动应用(Vue3)
    └── admin/          # 管理后台(Vue2 + ElementUI)
```

## ✨ 核心特性

- 🏢 **多租户支持** - 动态品牌定制（颜色、logo、CSS）
- 🔄 **Vue2/Vue3共存** - 渐进式技术栈升级
- 📱 **移动端优先** - 响应式设计，移动端体验优化
- 🎨 **统一设计系统** - 跨应用的组件库和主题系统
- 🛠️ **开发者友好** - TypeScript支持，热重载，增量构建

## 🚀 快速开始

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
# C端移动应用 (http://localhost:3002)
pnpm dev:mobile-c

# B端移动应用 (http://localhost:3003)  
pnpm dev:mobile-b

# 管理后台 (http://localhost:3004)
pnpm dev:admin
```

### 构建项目
```bash
# 构建所有包
pnpm build

# 构建特定包
pnpm --filter @insurance/mobile-ui build
```

## 📦 包管理

### 核心包列表

| 包名 | 描述 | 版本 |
|------|------|------|
| `@insurance/types` | 共享TypeScript类型定义 | 1.0.0 |
| `@insurance/utils` | 通用工具函数库 | 1.0.0 |
| `@insurance/theme` | 多租户主题系统 | 1.0.0 |
| `@insurance/mobile-ui` | Vue3移动端组件库 | 1.0.0 |

### 应用列表

| 应用名 | 技术栈 | 端口 | 描述 |
|--------|--------|------|------|
| `@insurance/mobile-c` | Vue3 + Vite | 3002 | C端客户移动应用 |
| `@insurance/mobile-b` | Vue3 + Vite | 3003 | B端代理人移动应用 |
| `@insurance/admin` | Vue2 + ElementUI | 3004 | 管理后台系统 |

## 🎯 多租户系统

### 主题配置
```typescript
const tenantConfig: TenantConfig = {
  id: 'tenant-001',
  name: '平安保险',
  theme: {
    primaryColor: '#1890ff',
    logoUrl: '/logo-pingan.png',
    customCSS: '...' // 可选的自定义样式
  },
  features: {
    insurance: true,
    wealth: true,
    loans: false
  }
};
```

### 使用主题管理器
```typescript
import { ThemeManager } from '@insurance/theme';

const themeManager = new ThemeManager();
themeManager.setTheme(tenantConfig);
```

## 🔧 开发指南

### 添加新的共享工具函数
1. 在 `packages/shared/utils/src/` 中添加函数
2. 在 `index.ts` 中导出
3. 运行 `pnpm --filter @insurance/utils build`

### 添加新的UI组件
1. 在 `packages/ui/mobile-ui/src/components/` 中创建组件
2. 在 `index.ts` 中注册组件
3. 运行 `pnpm --filter @insurance/mobile-ui build`

### 添加新的应用
1. 在 `packages/apps/` 中创建应用目录
2. 配置 `package.json` 和相关构建文件
3. 在根目录 `package.json` 中添加启动脚本

## 📋 脚本命令

```bash
# 开发
pnpm dev:mobile-c     # 启动C端应用
pnpm dev:mobile-b     # 启动B端应用  
pnpm dev:admin        # 启动管理后台

# 构建
pnpm build           # 构建所有包
pnpm -r build        # 递归构建所有包

# 类型检查
pnpm type-check      # 检查所有包的类型
pnpm -r type-check   # 递归类型检查

# 代码检查
pnpm lint           # 检查所有包的代码质量
pnpm -r lint        # 递归代码检查
```

## 🏛️ 技术栈

- **包管理**: pnpm workspace
- **构建工具**: Vite
- **前端框架**: Vue 2.7 / Vue 3.3
- **类型系统**: TypeScript 5.0
- **UI框架**: ElementUI (管理后台) / 自研组件库 (移动端)
- **状态管理**: Vuex (Vue2) / Pinia (Vue3)
- **路由**: Vue Router 3/4

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙋‍♂️ 联系我们

如有问题或建议，欢迎创建 Issue 或联系项目维护者。