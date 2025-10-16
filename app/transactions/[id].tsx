import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { GlassCard } from "@/components/GlassCard";
import { RiskBadge } from "@/components/RiskBadge";
import { useTransactionStore } from "@/stores/useTransactionStore";
import colors from "@/constants/colors";

export default function TransactionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTransactionById } = useTransactionStore();
  const transaction = getTransactionById(id);

  if (!transaction) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: "Transaction Details" }} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Transaction not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Transaction Details",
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
        <GlassCard style={styles.card}>
          <Text style={styles.sectionTitle}>Transaction Info</Text>
          <View style={styles.row}>
            <Text style={styles.label}>ID</Text>
            <Text style={styles.value}>{transaction.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Type</Text>
            <Text style={styles.value}>{transaction.transactionType}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Amount</Text>
            <Text style={[styles.value, styles.amount]}>
              Rp {formatCurrency(transaction.amount)}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(transaction.status) }]}>
              <Text style={styles.statusText}>{transaction.status.toUpperCase()}</Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.sectionTitle}>Parties</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Sender</Text>
            <Text style={styles.value}>{transaction.sender}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Receiver</Text>
            <Text style={styles.value}>{transaction.receiver}</Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.sectionTitle}>Risk Analysis</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Risk Level</Text>
            <RiskBadge level={transaction.riskLevel} score={transaction.riskScore} />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Risk Score</Text>
            <Text style={styles.value}>{transaction.riskScore.toFixed(1)}</Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.sectionTitle}>Timestamp</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>
              {transaction.timestamp.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Time</Text>
            <Text style={styles.value}>
              {transaction.timestamp.toLocaleTimeString("en-US")}
            </Text>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(amount);
}

function getStatusColor(status: string): string {
  switch (status) {
    case "completed":
      return colors.status.success + "33";
    case "pending":
      return colors.status.warning + "33";
    case "flagged":
      return colors.status.danger + "33";
    case "failed":
      return colors.text.tertiary + "33";
    default:
      return colors.background.tertiary;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: "500",
  },
  value: {
    fontSize: 14,
    color: colors.text.primary,
    fontWeight: "600",
    maxWidth: "60%",
    textAlign: "right",
  },
  amount: {
    color: colors.accent.gold,
    fontSize: 16,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.text.primary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: colors.text.tertiary,
  },
});
