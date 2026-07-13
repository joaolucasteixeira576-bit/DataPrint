import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { typography, radius, spacing } from "../theme/typography";

const VARIANTS = {
  brand: { bg: colors.brand, text: colors.textOnBrand },
  live: { bg: colors.live, text: colors.textOnBrand },
  alert: { bg: colors.alert, text: colors.white },
  warn: { bg: colors.warn, text: colors.textOnBrand },
  outline: { bg: "transparent", text: colors.textPrimary, border: colors.border },
  ghost: { bg: colors.bgElevated2, text: colors.textPrimary },
};

export function BigButton({ label, icon, variant = "brand", onPress, disabled, full = true }) {
  const v = VARIANTS[variant] || VARIANTS.brand;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: v.bg },
        v.border && { borderWidth: 1.5, borderColor: v.border },
        full && { width: "100%" },
        disabled && { opacity: 0.4 },
        pressed && !disabled && { transform: [{ scale: 0.98 }], opacity: 0.9 },
      ]}
    >
      {icon ? (
        <MaterialCommunityIcons name={icon} size={19} color={v.text} style={{ marginRight: 8 }} />
      ) : null}
      <Text style={[styles.label, { color: v.text }]}>{label}</Text>
    </Pressable>
  );
}

export function IconTile({ label, icon, variant = "ghost", onPress, disabled }) {
  const v = VARIANTS[variant] || VARIANTS.ghost;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: v.bg },
        disabled && { opacity: 0.4 },
        pressed && !disabled && { opacity: 0.85 },
      ]}
    >
      <MaterialCommunityIcons name={icon} size={22} color={v.text} />
      <Text style={[styles.tileLabel, { color: v.text }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

export function BackButton({ onPress }) {
  return (
    <Pressable onPress={onPress} hitSlop={12} style={styles.backBtn}>
      <MaterialCommunityIcons name="arrow-left" size={22} color={colors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderRadius: radius.md,
  },
  label: { ...typography.titleM },
  tile: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: radius.md,
    gap: 6,
  },
  tileLabel: { ...typography.bodySmall, fontWeight: "700" },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bgElevated2,
  },
});
