import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { RiskLevel } from "@/types";
import colors from "@/constants/colors";

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  size?: "small" | "medium" | "large";
}

export function RiskBadge({ level, score, size = "medium" }: RiskBadgeProps) {
  const badgeColor = colors.risk[level];
  const badgeSize = size === "small" ? 6 : size === "large" ? 10 : 8;
  const fontSize = size === "small" ? 11 : size === "large" ? 14 : 12;

  return (
    <View style={[styles.container, { backgroundColor: `${badgeColor}15` }]}>
      <View style={[styles.dot, { backgroundColor: badgeColor, width: badgeSize, height: badgeSize }]} />
      <Text style={[styles.text, { color: badgeColor, fontSize }]}>
        {level.toUpperCase()}
        {score !== undefined && ` (${score.toFixed(1)})`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 6,
  },
  dot: {
    borderRadius: 999,
  },
  text: {
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
