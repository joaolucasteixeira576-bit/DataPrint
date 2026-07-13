import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card } from "../components/Layout";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { HISTORICO_OS_POR_MAQUINA } from "../data/mockData";

const TIPO_ICON = { mecanica: "wrench", eletrica: "flash" };
const TIPO_COLOR = { mecanica: colors.brand, eletrica: colors.info };

export default function HistoricoOSMaquinaScreen({ navigation, route }) {
  const id = route.params?.id;
  const registros = HISTORICO_OS_POR_MAQUINA[id] || [];

  return (
    <Screen title={`Histórico · MÁQ. ${id}`} onBack={() => navigation.goBack()}>
      {registros.length === 0 ? (
        <Card style={{ alignItems: "center" }}>
          <MaterialCommunityIcons name="check-decagram" size={22} color={colors.live} />
          <Text style={styles.vazio}>Nenhuma manutenção registrada para esta máquina.</Text>
        </Card>
      ) : (
        registros.map((r) => (
          <Card key={r.id}>
            <View style={styles.topRow}>
              <View style={styles.tipoRow}>
                <MaterialCommunityIcons name={TIPO_ICON[r.tipo]} size={16} color={TIPO_COLOR[r.tipo]} />
                <Text style={styles.tipoTexto}>{r.tipo === "mecanica" ? "Mecânica" : "Elétrica"}</Text>
              </View>
              <View
                style={[
                  styles.statusTag,
                  { backgroundColor: r.status === "Concluída" ? colors.liveSoft : colors.warnSoft },
                ]}
              >
                <Text
                  style={[
                    styles.statusTexto,
                    { color: r.status === "Concluída" ? colors.live : colors.warn },
                  ]}
                >
                  {r.status.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text style={styles.descricao}>{r.descricao}</Text>

            <View style={styles.metaGrid}>
              <Meta label="O.S. Nº" value={r.id} />
              <Meta label="Data" value={r.data} />
              <Meta label="Técnico" value={r.tecnico} />
              <Meta label="Duração" value={r.duracaoMin > 0 ? `${r.duracaoMin} min` : "—"} />
              <Meta label="Peças substituídas" value={r.pecasSubstituidas} full />
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

function Meta({ label, value, full }) {
  return (
    <View style={[styles.metaItem, full && { width: "100%" }]}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  vazio: { ...typography.bodySmall, color: colors.textMuted, marginTop: 4 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  tipoRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  tipoTexto: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
  statusTag: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  statusTexto: { ...typography.eyebrow, fontSize: 10 },
  descricao: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.md, lineHeight: 20 },
  metaGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  metaItem: { width: "45%" },
  metaLabel: { ...typography.eyebrow, color: colors.textMuted, marginBottom: 2 },
  metaValue: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
});
