
export interface KPI {
  label: string;
  value: string | number;
  trend: number;
  suffix?: string;
  prefix?: string;
  subtext?: string;
}

export interface ChartData {
  name: string;
  value: number;
  comparison?: number;
}

export interface SalesRecord {
  date: string;
  amount: number;
  party: string;
  voucherNo: string;
}

export interface DataModelTable {
  name: string;
  type: 'Fact' | 'Dimension';
  columns: string[];
  description: string;
}

export enum ViewMode {
  EXECUTIVE = 'EXECUTIVE',
  DASHBOARD = 'DASHBOARD',
  PREDICTIVE_SALES = 'PREDICTIVE_SALES',
  SALES_TRACKER = 'SALES_TRACKER',
  INVENTORY = 'INVENTORY',
  SUPPLIERS = 'SUPPLIERS',
  LOGISTICS = 'LOGISTICS',
  GST = 'GST',
  DATA_MODEL = 'DATA_MODEL',
  SETUP_GUIDE = 'SETUP_GUIDE',
  DJANGO_BRIDGE = 'DJANGO_BRIDGE'
}
