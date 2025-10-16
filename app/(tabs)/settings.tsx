import React from "react";
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from "react-native";
import { Stack } from "expo-router";
import { User, Bell, Vibrate, Lock, RefreshCw, Info } from "lucide-react-native";
import { GlassCard } from "@/components/GlassCard";
import colors from "@/constants/colors";

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [hapticEnabled, setHapticEnabled] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Settings",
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
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <GlassCard>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary.main + "22" }]}>
                  <User size={20} color={colors.primary.main} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>User Profile</Text>
                  <Text style={styles.settingDescription}>admin@rupiahsense.com</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <GlassCard style={styles.cardSpacing}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.status.info + "22" }]}>
                  <Bell size={20} color={colors.status.info} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>Receive alerts for critical events</Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border.primary, true: colors.primary.main + "66" }}
                thumbColor={notificationsEnabled ? colors.primary.main : colors.text.tertiary}
              />
            </View>
          </GlassCard>

          <GlassCard style={styles.cardSpacing}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent.purple + "22" }]}>
                  <Vibrate size={20} color={colors.accent.purple} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Haptic Feedback</Text>
                  <Text style={styles.settingDescription}>Vibrate on interactions</Text>
                </View>
              </View>
              <Switch
                value={hapticEnabled}
                onValueChange={setHapticEnabled}
                trackColor={{ false: colors.border.primary, true: colors.primary.main + "66" }}
                thumbColor={hapticEnabled ? colors.primary.main : colors.text.tertiary}
              />
            </View>
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          <GlassCard style={styles.cardSpacing}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.status.warning + "22" }]}>
                  <Lock size={20} color={colors.status.warning} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Biometric Authentication</Text>
                  <Text style={styles.settingDescription}>Use fingerprint or Face ID</Text>
                </View>
              </View>
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: colors.border.primary, true: colors.primary.main + "66" }}
                thumbColor={biometricEnabled ? colors.primary.main : colors.text.tertiary}
              />
            </View>
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <GlassCard style={styles.cardSpacing}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.iconContainer, { backgroundColor: colors.status.success + "22" }]}>
                    <RefreshCw size={20} color={colors.status.success} />
                  </View>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingLabel}>Refresh Interval</Text>
                    <Text style={styles.settingDescription}>3 seconds (real-time)</Text>
                  </View>
                </View>
              </View>
            </GlassCard>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <GlassCard>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent.gold + "22" }]}>
                  <Info size={20} color={colors.accent.gold} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>App Version</Text>
                  <Text style={styles.settingDescription}>RupiahSense AI v1.0.0</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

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
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  cardSpacing: {
    marginTop: 12,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  bottomSpacer: {
    height: 40,
  },
});
