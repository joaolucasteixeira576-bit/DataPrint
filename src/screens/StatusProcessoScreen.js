import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card, Divider } from "../components/Layout";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { PROCESSO_ROTA } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function StatusProcessoScreen({ navigation }) {
  const { usuario, maquina } = useApp();

  return (
    <Screen title="Status do processo" onBack={() => navigation.goBack()}>
      <Card>
        <Row label="OPERADOR" value={`${usuario?.nome} · ${usuario?.matricula}`} />
        <Divider />
        <Row label="PEÇA" value={`${maquina.lote.peca} · ${maquina.lote.bitola}`} />
        <Divider />
        <Row label="VOLUME DO LOTE" value={`${maquina.lote.volumeLote.toLocaleString("pt-BR")} pçs`} />
        <Divider />
        <Row label="ENTREGA DO LOTE" value={maquina.lote.entregaLote} />
      </Card>

      <Text style={styles.eyebrow}>ROTA DO PRODUTO NA LINHA</Text>
      <View>
        {PROCESSO_ROTA.map((etapa, idx) => (
          <View key={idx} style={styles.etapaRow}>
            <View style={styles.etapaLeft}>
              <View
                style={[
                  styles.etapaDot,
                  etapa.atual && { backgroundColor: colors.live },
                  etapa.proximo && { backgroundColor: colors.warn },
                ]}
              />
              {idx < PROCESSO_ROTA.length - 1 && <View style={styles.etapaLine} />}
            </View>
            <View style={styles.etapaCard}>
              <Text style={styles.etapaMaquina}>MÁQ. {etapa.maquina}</Text>
              <Text style={styles.etapaNome}>{etapa.etapa}</Text>
              {etapa.atual && <Text style={styles.etapaTagAtual}>PROCESSO ATUAL</Text>}
              {etapa.proximo && <Text style={styles.etapaTagProximo}>PRÓXIMO PROCESSO</Text>}
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowLabel: { ...typography.eyebrow, color: colors.textMuted },
  rowValue: { ...typography.titleM, color: colors.textPrimary },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.md },
  etapaRow: { flexDirection: "row" },
  etapaLeft: { alignItems: "center", width: 24 },
  etapaDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.border },
  etapaLine: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 2 },
  etapaCard: { flex: 1, paddingBottom: spacing.lg, paddingLeft: spacing.sm },
  etapaMaquina: { ...typography.eyebrow, color: colors.textMuted },
  etapaNome: { ...typography.body, color: colors.textPrimary, fontWeight: "700" },
  etapaTagAtual: {
    ...typography.bodySmall,
    color: colors.live,
    fontWeight: "800",
    marginTop: 2,
  },
  etapaTagProximo: {
    ...typography.bodySmall,
    color: colors.warn,
    fontWeight: "800",
    marginTop: 2,
  },
});
