import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { BackButton } from "./Buttons";

export function Screen({ children, scroll = true, onBack, title, right }) {
  const Wrapper = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <StatusBar style="light" />
      {(onBack || title) && (
        <View style={styles.headerRow}>
          {onBack ? <BackButton onPress={onBack} /> : <View style={{ width: 38 }} />}
          {title ? <Text style={styles.headerTitle}>{title}</Text> : <View />}
          <View style={{ width: 38 }}>{right}</View>
        </View>
      )}
      <Wrapper
        style={{ flex: 1 }}
        contentContainerStyle={scroll ? styles.scrollContent : { flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Wrapper>
    </SafeAreaView>
  );
}

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scrollContent: { padding: spacing.lg, paddingBottom: spacing.xxl },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  headerTitle: { ...typography.titleL, color: colors.textPrimary },
  card: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
});
