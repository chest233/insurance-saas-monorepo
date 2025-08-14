// 用户相关类型
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'agent' | 'admin';
}

// 保险产品类型
export interface InsuranceProduct {
  id: string;
  name: string;
  type: 'life' | 'health' | 'property' | 'auto';
  premium: number;
  coverage: number;
}

// 理财产品类型
export interface FinancialProduct {
  id: string;
  name: string;
  type: 'fund' | 'insurance' | 'bond';
  expectedReturn: number;
  riskLevel: 1 | 2 | 3 | 4 | 5;
}

// 租户配置类型
export interface TenantConfig {
  id: string;
  name: string;
  theme: {
    primaryColor: string;
    logoUrl: string;
    customCSS?: string;
  };
  features: {
    insurance: boolean;
    wealth: boolean;
    loans: boolean;
  };
}