import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { FlashList } from "@shopify/flash-list";
import { Search, Filter } from "lucide-react-native";
import { GlassCard } from "@/components/GlassCard";
import { RiskBadge } from "@/components/RiskBadge";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { generateTransaction } from "@/mocks/transactionGenerator";
import { Transaction } from "@/types";
import colors from "@/constants/colors";

export default function TransactionsScreen() {
  const router = useRouter();
  const { transactions, addTransaction } = useTransactionStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filteredTransactions = transactions.filter((tx) => {
    const query = searchQuery.toLowerCase();
    return (
      tx.id.toLowerCase().includes(query) ||
      tx.sender.toLowerCase().includes(query) ||
      tx.receiver.toLowerCase().includes(query) ||
      tx.transactionType.toLowerCase().includes(query)
    );
  });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const newTransactions = Array.from({ length: 10 }, () => generateTransaction());
    newTransactions.forEach((tx) => addTransaction(tx));
    setRefreshing(false);
  }, [addTransaction]);

  const renderItem = useCallback(
    ({ item }: { item: Transaction }) => (
      <TouchableOpacity
        onPress={() => router.push(`/transactions/${item.id}` as any)}
        activeOpacity={0.7}
        style={styles.itemContainer}
      >
        <GlassCard>
          <View style={styles.transactionRow}>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionType}>{item.transactionType}</Text>
              <Text style={styles.transactionDetail}>
                {item.sender} → {item.receiver}
              </Text>
              <Text style={styles.transactionTime}>
                {item.timestamp.toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </View>
            <View style={styles.transactionRight}>
              <Text style={styles.transactionAmount}>
                Rp {formatCurrency(item.amount)}
              </Text>
              <RiskBadge level={item.riskLevel} score={item.riskScore} size="small" />
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>
    ),
    [router]
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Transactions",
          headerStyle: {
            backgroundColor: colors.background.primary,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "700",
          },
        }}
      />

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.tertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search transactions..."
            placeholderTextColor={colors.text.tertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.primary.main} />
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        <FlashList
          data={filteredTransactions}
          renderItem={renderItem}
          estimatedItemSize={120}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary.main}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No transactions found</Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat("id-ID").format(amount);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  searchContainer: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
    backgroundColor: colors.background.primary,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text.primary,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  itemContainer: {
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: colors.text.tertiary,
  },
});
