import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { ArrowUp, ArrowDown } from "lucide-react-native";
import { GlassCard } from "./GlassCard";
import colors from "@/constants/colors";

interface KPICardProps {
  label: string;
  value: string;
  change: number;
  changeType: "increase" | "decrease";
  icon?: React.ReactNode;
}

export function KPICard({ label, value, change, changeType, icon }: KPICardProps) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const changeColor = changeType === "increase" ? colors.status.success : colors.status.danger;
  const ChangeIcon = changeType === "increase" ? ArrowUp : ArrowDown;

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
      }}
    >
      <GlassCard style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.label}>{label}</Text>
          {icon && icon}
        </View>
        <Text style={styles.value}>{value}</Text>
        <View style={styles.changeContainer}>
          <ChangeIcon size={16} color={changeColor} />
          <Text style={[styles.change, { color: changeColor }]}>
            {Math.abs(change).toFixed(2)}%
          </Text>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 120,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    color: colors.text.secondary,
    fontWeight: "500",
  },
  iconContainer: {
    opacity: 0.8,
  },
  value: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: 8,
  },
  changeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  change: {
    fontSize: 14,
    fontWeight: "600",
  },
});
