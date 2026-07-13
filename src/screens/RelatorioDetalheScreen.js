import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card, Divider } from "../components/Layout";
import BarChart, { BarraHorizontal } from "../components/BarChart";
import { colors } from "../theme/colors";
import { typography, spacing } from "../theme/typography";
import { calcularRelatorioSemanal } from "../utils/relatorio";

export default function RelatorioDetalheScreen({ navigation, route }) {
  const id = route.params?.id || "130";
  const relatorio = calcularRelatorioSemanal(id);

  return (
    <Screen title={`Relatório · MÁQ. ${id}`} onBack={() => navigation.goBack()}>
      <View style={styles.avisoRow}>
        <MaterialCommunityIcons name="information-outline" size={14} color={colors.textMuted} />
        <Text style={styles.aviso}>Dados fictícios de demonstração — últimos 7 dias.</Text>
      </View>

      <Card>
        <Text style={styles.eyebrow}>EFICIÊNCIA DIÁRIA (%)</Text>
        <BarChart dados={relatorio.dias} valorKey="eficiencia" labelKey="dia" corBarra={colors.brand} />
        <Divider />
        <View style={styles.rowStats}>
          <StatMini label="Média da semana" value={`${relatorio.mediaEficiencia}%`} color={colors.brand} />
          <StatMini label="Melhor dia" value={`${relatorio.melhorDia.dia} · ${relatorio.melhorDia.eficiencia}%`} color={colors.live} />
          <StatMini label="Pior dia" value={`${relatorio.piorDia.dia} · ${relatorio.piorDia.eficiencia}%`} color={colors.alert} />
        </View>
      </Card>

      <Card>
        <Text style={styles.eyebrow}>PRODUÇÃO DIÁRIA (PEÇAS)</Text>
        <BarChart dados={relatorio.dias} valorKey="produzido" labelKey="dia" corBarra={colors.info} />
      </Card>

      <Card>
        <Text style={styles.eyebrow}>OEE — COMPOSIÇÃO DA EFICIÊNCIA</Text>
        <BarraHorizontal label="Disponibilidade" valor={relatorio.oee.disponibilidade} cor={colors.live} />
        <BarraHorizontal label="Performance" valor={relatorio.oee.performance} cor={colors.warn} />
        <BarraHorizontal label="Qualidade" valor={relatorio.oee.qualidade} cor={colors.info} />
      </Card>

      <Card>
        <Text style={styles.eyebrow}>RESUMO DO PERÍODO</Text>
        <Row label="Total produzido" value={`${relatorio.totalProduzido.toLocaleString("pt-BR")} pçs`} />
        <Row label="Tempo total parado" value={`${Math.round(relatorio.totalParadaMin / 60)}h ${relatorio.totalParadaMin % 60}min`} color={colors.alert} />
      </Card>
    </Screen>
  );
}

function StatMini({ label, value, color }) {
  return (
    <View style={styles.statMini}>
      <Text style={[styles.statMiniValue, { color }]}>{value}</Text>
      <Text style={styles.statMiniLabel}>{label}</Text>
    </View>
  );
}

function Row({ label, value, color = colors.textPrimary }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avisoRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: spacing.md },
  aviso: { ...typography.bodySmall, color: colors.textMuted },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.md },
  rowStats: { flexDirection: "row", justifyContent: "space-between" },
  statMini: { flex: 1, alignItems: "center" },
  statMiniValue: { ...typography.titleM },
  statMiniLabel: { ...typography.bodySmall, color: colors.textMuted, textAlign: "center", marginTop: 2 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 4 },
  rowLabel: { ...typography.bodySmall, color: colors.textSecondary },
  rowValue: { ...typography.titleM, fontWeight: "700" },
});
