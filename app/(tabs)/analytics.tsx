import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Stack } from "expo-router";

import { BarChart3, TrendingUp, PieChart as PieChartIcon } from "lucide-react-native";
import { GlassCard } from "@/components/GlassCard";
import { useAnalyticsStore } from "@/stores/useAnalyticsStore";
import { generateAnalyticsData } from "@/mocks/analyticsGenerator";
import { TimePeriod } from "@/types";
import colors from "@/constants/colors";



export default function AnalyticsScreen() {
  const { data, timePeriod, setData, setTimePeriod } = useAnalyticsStore();
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>(timePeriod);

  useEffect(() => {
    const analyticsData = generateAnalyticsData(selectedPeriod);
    setData(analyticsData);
  }, [selectedPeriod]);

  const periods: TimePeriod[] = ["24h", "7d", "30d", "90d"];

  const handlePeriodChange = (period: TimePeriod) => {
    setSelectedPeriod(period);
    setTimePeriod(period);
  };

  if (!data) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading analytics...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Analytics",
          headerStyle: {
            backgroundColor: colors.background.primary,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "700",
          },
        }}
      />

      <View style={styles.periodSelector}>
        {periods.map((period) => (
          <TouchableOpacity
            key={period}
            onPress={() => handlePeriodChange(period)}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.periodButtonActive,
            ]}
          >
            <Text
              style={[
                styles.periodText,
                selectedPeriod === period && styles.periodTextActive,
              ]}
            >
              {period.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scrollView}>
        <GlassCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View style={styles.chartTitleContainer}>
              <TrendingUp size={20} color={colors.primary.main} />
              <Text style={styles.chartTitle}>Transaction Volume</Text>
            </View>
            <Text style={styles.chartSubtitle}>IDR (Millions)</Text>
          </View>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartPlaceholderText}>Transaction Volume Chart</Text>
            <Text style={styles.chartMetric}>
              Peak: Rp {(Math.max(...data.transactionVolume.map(p => p.value)) / 1000000).toFixed(1)}M
            </Text>
            <Text style={styles.chartMetric}>
              Avg: Rp {(data.transactionVolume.reduce((sum, p) => sum + p.value, 0) / data.transactionVolume.length / 1000000).toFixed(1)}M
            </Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View style={styles.chartTitleContainer}>
              <BarChart3 size={20} color={colors.status.danger} />
              <Text style={styles.chartTitle}>Fraud Detection Rate</Text>
            </View>
            <Text style={styles.chartSubtitle}>Percentage</Text>
          </View>
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartPlaceholderText}>Fraud Detection Rate</Text>
            <Text style={styles.chartMetric}>
              Avg Rate: {(data.fraudDetection.reduce((sum, p) => sum + p.value, 0) / data.fraudDetection.length).toFixed(1)}%
            </Text>
            <Text style={styles.chartMetric}>
              Peak: {Math.max(...data.fraudDetection.map(p => p.value)).toFixed(1)}%
            </Text>
          </View>
        </GlassCard>

        <GlassCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View style={styles.chartTitleContainer}>
              <PieChartIcon size={20} color={colors.accent.gold} />
              <Text style={styles.chartTitle}>Risk Distribution</Text>
            </View>
          </View>
          <View style={styles.riskGrid}>
            {data.riskDistribution.map((risk) => (
              <View key={risk.level} style={styles.riskCard}>
                <View
                  style={[
                    styles.riskIndicator,
                    { backgroundColor: colors.risk[risk.level] },
                  ]}
                />
                <Text style={styles.riskLevel}>{risk.level.toUpperCase()}</Text>
                <Text style={styles.riskCount}>{risk.count}</Text>
                <Text style={styles.riskPercentage}>{risk.percentage}%</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  loadingText: {
    color: colors.text.secondary,
    textAlign: "center",
    marginTop: 100,
  },
  periodSelector: {
    flexDirection: "row",
    padding: 16,
    gap: 8,
    backgroundColor: colors.background.primary,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.primary,
    alignItems: "center",
  },
  periodButtonActive: {
    backgroundColor: colors.primary.main + "22",
    borderColor: colors.primary.main,
  },
  periodText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text.secondary,
  },
  periodTextActive: {
    color: colors.primary.main,
  },
  scrollView: {
    flex: 1,
  },
  chartCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  chartHeader: {
    marginBottom: 16,
  },
  chartTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text.primary,
  },
  chartSubtitle: {
    fontSize: 12,
    color: colors.text.tertiary,
  },
  riskGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 12,
  },
  riskCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: colors.background.secondary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  riskIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 12,
  },
  riskLevel: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text.secondary,
    marginBottom: 4,
  },
  riskCount: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: 2,
  },
  riskPercentage: {
    fontSize: 13,
    color: colors.text.tertiary,
  },
  bottomSpacer: {
    height: 32,
  },
  chartPlaceholder: {
    backgroundColor: colors.background.secondary,
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    minHeight: 180,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  chartPlaceholderText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: 16,
  },
  chartMetric: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 8,
  },
});
