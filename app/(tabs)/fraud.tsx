import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Stack, useRouter } from "expo-router";
import { AlertTriangle, Shield, ShieldAlert, TrendingDown } from "lucide-react-native";
import { GlassCard } from "@/components/GlassCard";
import { RiskBadge } from "@/components/RiskBadge";
import { KPICard } from "@/components/KPICard";
import { useTransactionStore } from "@/stores/useTransactionStore";
import colors from "@/constants/colors";

export default function FraudDetectionScreen() {
  const router = useRouter();
  const { transactions } = useTransactionStore();

  const flaggedTransactions = useMemo(
    () =>
      transactions
        .filter((tx) => tx.riskLevel === "critical" || tx.riskLevel === "high")
        .sort((a, b) => b.riskScore - a.riskScore)
        .slice(0, 20),
    [transactions]
  );

  const criticalCount = useMemo(
    () => transactions.filter((tx) => tx.riskLevel === "critical").length,
    [transactions]
  );

  const highRiskCount = useMemo(
    () => transactions.filter((tx) => tx.riskLevel === "high").length,
    [transactions]
  );

  const averageRiskScore = useMemo(() => {
    if (flaggedTransactions.length === 0) return 0;
    return (
      flaggedTransactions.reduce((sum, tx) => sum + tx.riskScore, 0) /
      flaggedTransactions.length
    );
  }, [flaggedTransactions]);

  const fraudRate = useMemo(() => {
    if (transactions.length === 0) return 0;
    return ((criticalCount + highRiskCount) / transactions.length) * 100;
  }, [transactions, criticalCount, highRiskCount]);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Fraud Detection",
          headerStyle: {
            backgroundColor: colors.background.primary,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "700",
          },
        }}
      />

      <ScrollView style={styles.scrollView}>
        <View style={styles.kpiSection}>
          <View style={styles.kpiRow}>
            <View style={styles.kpiItem}>
              <KPICard
                label="Critical Threats"
                value={criticalCount.toString()}
                change={15.2}
                changeType="decrease"
                icon={<ShieldAlert size={20} color={colors.status.danger} />}
              />
            </View>
            <View style={styles.kpiItem}>
              <KPICard
                label="High Risk"
                value={highRiskCount.toString()}
                change={8.5}
                changeType="decrease"
                icon={<AlertTriangle size={20} color={colors.status.warning} />}
              />
            </View>
          </View>

          <View style={styles.kpiRow}>
            <View style={styles.kpiItem}>
              <KPICard
                label="Avg Risk Score"
                value={averageRiskScore.toFixed(1)}
                change={3.2}
                changeType="decrease"
                icon={<TrendingDown size={20} color={colors.status.success} />}
              />
            </View>
            <View style={styles.kpiItem}>
              <KPICard
                label="Fraud Rate"
                value={`${fraudRate.toFixed(1)}%`}
                change={1.8}
                changeType="decrease"
                icon={<Shield size={20} color={colors.primary.main} />}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Flagged Transactions</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{flaggedTransactions.length}</Text>
            </View>
          </View>

          {flaggedTransactions.length === 0 ? (
            <GlassCard>
              <View style={styles.emptyState}>
                <Shield size={48} color={colors.status.success} />
                <Text style={styles.emptyTitle}>All Clear</Text>
                <Text style={styles.emptyMessage}>
                  No high-risk or critical transactions detected
                </Text>
              </View>
            </GlassCard>
          ) : (
            flaggedTransactions.map((tx) => (
              <TouchableOpacity
                key={tx.id}
                onPress={() => router.push(`/transactions/${tx.id}` as any)}
                activeOpacity={0.7}
              >
                <GlassCard
                  style={[
                    styles.fraudCard,
                    tx.riskLevel === "critical" && styles.fraudCardCritical,
                  ]}
                >
                  <View style={styles.fraudHeader}>
                    <View style={styles.fraudTitleRow}>
                      <Text style={styles.fraudType}>{tx.transactionType}</Text>
                      <RiskBadge level={tx.riskLevel} score={tx.riskScore} />
                    </View>
                    <Text style={styles.fraudTime}>{formatTime(tx.timestamp)}</Text>
                  </View>

                  <View style={styles.fraudDetails}>
                    <View style={styles.fraudRow}>
                      <Text style={styles.fraudLabel}>From</Text>
                      <Text style={styles.fraudValue}>{tx.sender}</Text>
                    </View>
                    <View style={styles.fraudRow}>
                      <Text style={styles.fraudLabel}>To</Text>
                      <Text style={styles.fraudValue}>{tx.receiver}</Text>
                    </View>
                    <View style={styles.fraudRow}>
                      <Text style={styles.fraudLabel}>Amount</Text>
                      <Text style={[styles.fraudValue, styles.fraudAmount]}>
                        Rp {formatCurrency(tx.amount)}
                      </Text>
                    </View>
                  </View>

                  {tx.riskLevel === "critical" && (
                    <View style={styles.warningBanner}>
                      <AlertTriangle size={16} color={colors.status.danger} />
                      <Text style={styles.warningText}>
                        Immediate review required
                      </Text>
                    </View>
                  )}
                </GlassCard>
              </TouchableOpacity>
            ))
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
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
  scrollView: {
    flex: 1,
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
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text.primary,
  },
  countBadge: {
    backgroundColor: colors.status.danger,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 32,
    alignItems: "center",
  },
  countBadgeText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text.primary,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.status.success,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: "center",
  },
  fraudCard: {
    marginBottom: 12,
  },
  fraudCardCritical: {
    borderLeftWidth: 4,
    borderLeftColor: colors.status.danger,
  },
  fraudHeader: {
    marginBottom: 12,
  },
  fraudTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  fraudType: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text.primary,
  },
  fraudTime: {
    fontSize: 12,
    color: colors.text.tertiary,
  },
  fraudDetails: {
    gap: 8,
  },
  fraudRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fraudLabel: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  fraudValue: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text.primary,
    maxWidth: "60%",
    textAlign: "right",
  },
  fraudAmount: {
    color: colors.accent.gold,
    fontSize: 15,
  },
  warningBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    padding: 10,
    backgroundColor: colors.status.danger + "22",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.status.danger + "44",
  },
  warningText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.status.danger,
  },
  bottomSpacer: {
    height: 32,
  },
});
