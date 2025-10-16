import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  Activity,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  ArrowRight,
  Zap,
} from "lucide-react-native";
import { KPICard } from "@/components/KPICard";
import { GlassCard } from "@/components/GlassCard";
import { RiskBadge } from "@/components/RiskBadge";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useAlertStore } from "@/stores/useAlertStore";
import { generateTransaction } from "@/mocks/transactionGenerator";
import { Alert } from "@/types";
import colors from "@/constants/colors";

export default function DashboardScreen() {
  const router = useRouter();
  const { transactions, addTransaction, setTransactions } = useTransactionStore();
  const { alerts, addAlert, unreadCount } = useAlertStore();
  const [refreshing, setRefreshing] = useState(false);
  const [totalVolume, setTotalVolume] = useState(0);
  const [activeTransactions, setActiveTransactions] = useState(0);
  const [avgRiskScore, setAvgRiskScore] = useState(0);

  useEffect(() => {
    const initialTransactions = Array.from({ length: 20 }, () => generateTransaction());
    setTransactions(initialTransactions);

    const criticalTx = initialTransactions.filter((tx) => tx.riskLevel === "critical");
    if (criticalTx.length > 0) {
      criticalTx.forEach((tx) => {
        const alert: Alert = {
          id: `alert-${tx.id}`,
          title: "Critical Risk Detected",
          message: `Transaction ${tx.id.slice(0, 12)} flagged with ${tx.riskScore} risk score`,
          severity: "critical",
          timestamp: new Date(),
          read: false,
        };
        addAlert(alert);
      });
    }

    const interval = setInterval(() => {
      const newTx = generateTransaction();
      addTransaction(newTx);

      if (newTx.riskLevel === "critical" || newTx.riskLevel === "high") {
        const alert: Alert = {
          id: `alert-${newTx.id}`,
          title: newTx.riskLevel === "critical" ? "Critical Risk Detected" : "High Risk Alert",
          message: `${newTx.transactionType} from ${newTx.sender}: IDR ${formatCurrency(newTx.amount)}`,
          severity: newTx.riskLevel === "critical" ? "critical" : "warning",
          timestamp: new Date(),
          read: false,
        };
        addAlert(alert);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (transactions.length > 0) {
      const volume = transactions.reduce((sum, tx) => sum + tx.amount, 0);
      const active = transactions.filter((tx) => tx.status === "pending" || tx.status === "completed").length;
      const avgRisk = transactions.reduce((sum, tx) => sum + tx.riskScore, 0) / transactions.length;

      setTotalVolume(volume);
      setActiveTransactions(active);
      setAvgRiskScore(avgRisk);
    }
  }, [transactions]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      const newTransactions = Array.from({ length: 5 }, () => generateTransaction());
      newTransactions.forEach((tx) => addTransaction(tx));
      setRefreshing(false);
    }, 1000);
  };

  const recentTransactions = transactions.slice(0, 5);
  const criticalAlerts = alerts.filter((a) => a.severity === "critical").slice(0, 3);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "RupiahSense AI",
          headerStyle: {
            backgroundColor: colors.background.primary,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "700",
            fontSize: 20,
          },
          headerRight: () => (
            <View style={styles.headerRight}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            </View>
          ),
        }}
      />

      <LinearGradient
        colors={[colors.background.primary, colors.background.secondary]}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary.main}
            />
          }
        >
          <View style={styles.kpiSection}>
            <View style={styles.kpiRow}>
              <View style={styles.kpiItem}>
                <KPICard
                  label="Total Volume"
                  value={`Rp ${formatCurrency(totalVolume)}`}
                  change={12.5}
                  changeType="increase"
                  icon={<DollarSign size={20} color={colors.accent.gold} />}
                />
              </View>
              <View style={styles.kpiItem}>
                <KPICard
                  label="Active Txns"
                  value={activeTransactions.toString()}
                  change={8.3}
                  changeType="increase"
                  icon={<Activity size={20} color={colors.primary.main} />}
                />
              </View>
            </View>

            <View style={styles.kpiRow}>
              <View style={styles.kpiItem}>
                <KPICard
                  label="Avg Risk Score"
                  value={avgRiskScore.toFixed(1)}
                  change={2.1}
                  changeType="decrease"
                  icon={<AlertTriangle size={20} color={colors.status.warning} />}
                />
              </View>
              <View style={styles.kpiItem}>
                <KPICard
                  label="Fraud Rate"
                  value="2.4%"
                  change={0.5}
                  changeType="decrease"
                  icon={<TrendingUp size={20} color={colors.status.success} />}
                />
              </View>
            </View>
          </View>

          {criticalAlerts.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleContainer}>
                  <Zap size={18} color={colors.status.danger} />
                  <Text style={styles.sectionTitle}>Critical Alerts</Text>
                </View>
              </View>
              {criticalAlerts.map((alert) => (
                <GlassCard key={alert.id} style={styles.alertCard}>
                  <View style={styles.alertHeader}>
                    <Text style={styles.alertTitle}>{alert.title}</Text>
                    <Text style={styles.alertTime}>
                      {formatTime(alert.timestamp)}
                    </Text>
                  </View>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                </GlassCard>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Transactions</Text>
              <TouchableOpacity
                onPress={() => router.push("/transactions/" as any)}
                style={styles.viewAllButton}
              >
                <Text style={styles.viewAllText}>View All</Text>
                <ArrowRight size={16} color={colors.primary.main} />
              </TouchableOpacity>
            </View>

            {recentTransactions.map((tx) => (
              <TouchableOpacity
                key={tx.id}
                onPress={() => router.push(`/transactions/${tx.id}` as any)}
                activeOpacity={0.7}
              >
                <GlassCard style={styles.transactionCard}>
                  <View style={styles.transactionRow}>
                    <View style={styles.transactionInfo}>
                      <Text style={styles.transactionType}>{tx.transactionType}</Text>
                      <Text style={styles.transactionDetail}>
                        {tx.sender} → {tx.receiver}
                      </Text>
                      <Text style={styles.transactionTime}>
                        {formatTime(tx.timestamp)}
                      </Text>
                    </View>
                    <View style={styles.transactionRight}>
                      <Text style={styles.transactionAmount}>
                        Rp {formatCurrency(tx.amount)}
                      </Text>
                      <RiskBadge level={tx.riskLevel} score={tx.riskScore} size="small" />
                    </View>
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat("id-ID").format(amount);
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  headerRight: {
    marginRight: 16,
    position: "relative",
  },
  badge: {
    backgroundColor: colors.status.danger,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  badgeText: {
    color: colors.text.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  kpiSection: {
    padding: 16,
    gap: 12,
  },
  kpiRow: {
    flexDirection: "row",
    gap: 12,
  },
  kpiItem: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text.primary,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.primary.main,
    fontWeight: "600",
  },
  alertCard: {
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.status.danger,
  },
  alertHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.status.danger,
  },
  alertTime: {
    fontSize: 12,
    color: colors.text.tertiary,
  },
  alertMessage: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  transactionCard: {
    marginBottom: 12,
  },
  transactionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionInfo: {
    flex: 1,
    gap: 4,
  },
  transactionType: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text.primary,
  },
  transactionDetail: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  transactionTime: {
    fontSize: 12,
    color: colors.text.tertiary,
  },
  transactionRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent.gold,
  },
  bottomSpacer: {
    height: 32,
  },
});
