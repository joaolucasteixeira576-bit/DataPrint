import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { typography, radius, spacing } from "../theme/typography";

// Barra de progresso estilo "rota percorrida": a peça caminha pela linha de
// produção como um veículo caminha por uma rota no mapa.
export default function ProgressRoute({ produzido = 0, total = 1, label }) {
  const pct = Math.min(100, Math.round((produzido / Math.max(total, 1)) * 100));
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
        <View style={[styles.marker, { left: `${pct}%` }]}>
          <MaterialCommunityIcons name="cog" size={14} color={colors.textOnBrand} />
        </View>
      </View>
      <View style={styles.rowBetween}>
        <Text style={styles.value}>{produzido.toLocaleString("pt-BR")} pçs</Text>
        <Text style={styles.pct}>{pct}%</Text>
        <Text style={styles.value}>{total.toLocaleString("pt-BR")} pçs</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%" },
  label: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated2,
    overflow: "visible",
    justifyContent: "center",
  },
  fill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.brand,
    borderRadius: radius.pill,
  },
  marker: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.brand,
    marginLeft: -11,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.bg,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.md,
  },
  value: { ...typography.bodySmall, color: colors.textSecondary },
  pct: { ...typography.bodySmall, color: colors.brand, fontWeight: "800" },
});
