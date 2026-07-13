import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";

// Gráfico de barras verticais construído só com Views — evita depender de
// bibliotecas nativas extras de gráficos, mantendo o app leve no Expo Go.
export default function BarChart({ dados, valorKey, labelKey, corBarra = colors.brand, sufixo = "" }) {
  const max = Math.max(...dados.map((d) => d[valorKey]), 1);
  return (
    <View style={styles.wrap}>
      <View style={styles.barsRow}>
        {dados.map((d, idx) => {
          const altura = Math.max(6, Math.round((d[valorKey] / max) * 100));
          return (
            <View key={idx} style={styles.barCol}>
              <Text style={styles.valorTopo}>{d[valorKey]}</Text>
              <View style={styles.trackVertical}>
                <View style={[styles.barra, { height: `${altura}%`, backgroundColor: corBarra }]} />
              </View>
              <Text style={styles.label}>{d[labelKey]}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export function BarraHorizontal({ label, valor, cor = colors.brand }) {
  return (
    <View style={styles.hRow}>
      <Text style={styles.hLabel}>{label}</Text>
      <View style={styles.hTrack}>
        <View style={[styles.hFill, { width: `${Math.min(100, valor)}%`, backgroundColor: cor }]} />
      </View>
      <Text style={[styles.hValor, { color: cor }]}>{valor}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%" },
  barsRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", height: 140 },
  barCol: { flex: 1, alignItems: "center", height: "100%", justifyContent: "flex-end" },
  valorTopo: { ...typography.bodySmall, color: colors.textSecondary, fontSize: 10, marginBottom: 4 },
  trackVertical: {
    width: 16,
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: colors.bgElevated2,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  barra: { width: "100%", borderRadius: radius.sm },
  label: { ...typography.bodySmall, color: colors.textMuted, marginTop: 6, fontSize: 11 },
  hRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm },
  hLabel: { ...typography.bodySmall, color: colors.textSecondary, width: 100 },
  hTrack: { flex: 1, height: 10, borderRadius: radius.pill, backgroundColor: colors.bgElevated2, overflow: "hidden" },
  hFill: { height: "100%", borderRadius: radius.pill },
  hValor: { ...typography.bodySmall, fontWeight: "800", width: 40, textAlign: "right" },
});
