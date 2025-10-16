export type TransactionStatus = "pending" | "completed" | "flagged" | "failed";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type TimePeriod = "24h" | "7d" | "30d" | "90d";

export interface Transaction {
  id: string;
  amount: number;
  sender: string;
  receiver: string;
  timestamp: Date;
  status: TransactionStatus;
  riskScore: number;
  riskLevel: RiskLevel;
  transactionType: string;
  currency: string;
}

export interface KPI {
  label: string;
  value: number | string;
  change: number;
  changeType: "increase" | "decrease";
  icon: string;
  format: "currency" | "number" | "percentage";
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: "info" | "warning" | "critical";
  timestamp: Date;
  read: boolean;
}

export interface ChartDataPoint {
  timestamp: string;
  value: number;
  label?: string;
}

export interface AnalyticsData {
  transactionVolume: ChartDataPoint[];
  fraudDetection: ChartDataPoint[];
  riskDistribution: { level: RiskLevel; count: number; percentage: number }[];
}

export interface UserPreferences {
  notifications: boolean;
  hapticFeedback: boolean;
  biometricAuth: boolean;
  dataRefreshInterval: number;
}
