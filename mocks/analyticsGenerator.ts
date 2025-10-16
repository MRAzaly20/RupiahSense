import { AnalyticsData, ChartDataPoint, TimePeriod } from "@/types";

export function generateAnalyticsData(period: TimePeriod): AnalyticsData {
  const dataPoints = getDataPointCount(period);
  const now = Date.now();
  const interval = getInterval(period);
  
  const transactionVolume: ChartDataPoint[] = [];
  const fraudDetection: ChartDataPoint[] = [];
  
  for (let i = dataPoints - 1; i >= 0; i--) {
    const timestamp = new Date(now - i * interval);
    const timeLabel = formatTimestamp(timestamp, period);
    
    const baseVolume = 50000000 + Math.random() * 30000000;
    const volumeVariation = Math.sin(i / 5) * 10000000;
    
    transactionVolume.push({
      timestamp: timeLabel,
      value: Math.round(baseVolume + volumeVariation),
      label: timeLabel,
    });
    
    const baseFraud = 5 + Math.random() * 10;
    fraudDetection.push({
      timestamp: timeLabel,
      value: Math.round(baseFraud * 10) / 10,
      label: timeLabel,
    });
  }
  
  const riskDistribution = [
    { level: "low" as const, count: 1245, percentage: 71.5 },
    { level: "medium" as const, count: 352, percentage: 20.2 },
    { level: "high" as const, count: 98, percentage: 5.6 },
    { level: "critical" as const, count: 47, percentage: 2.7 },
  ];
  
  return {
    transactionVolume,
    fraudDetection,
    riskDistribution,
  };
}

function getDataPointCount(period: TimePeriod): number {
  switch (period) {
    case "24h": return 24;
    case "7d": return 7;
    case "30d": return 30;
    case "90d": return 30;
    default: return 24;
  }
}

function getInterval(period: TimePeriod): number {
  switch (period) {
    case "24h": return 60 * 60 * 1000;
    case "7d": return 24 * 60 * 60 * 1000;
    case "30d": return 24 * 60 * 60 * 1000;
    case "90d": return 3 * 24 * 60 * 60 * 1000;
    default: return 60 * 60 * 1000;
  }
}

function formatTimestamp(date: Date, period: TimePeriod): string {
  if (period === "24h") {
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
