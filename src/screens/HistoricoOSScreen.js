import React from "react";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "../components/Layout";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { MAQUINAS_LISTA, HISTORICO_OS_POR_MAQUINA } from "../data/mockData";

export default function HistoricoOSScreen({ navigation }) {
  return (
    <Screen title="Histórico de O.S." onBack={() => navigation.goBack()} scroll={false}>
      <Text style={styles.sub}>Selecione uma máquina para ver o histórico de manutenções.</Text>
      <FlatList
        style={{ paddingHorizontal: spacing.lg }}
        data={MAQUINAS_LISTA}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.sm }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.xl }}
        renderItem={({ item }) => {
          const registros = HISTORICO_OS_POR_MAQUINA[item.id] || [];
          const emAndamento = registros.some((r) => r.status === "Em andamento");
          return (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate("HistoricoOSMaquina", { id: item.id })}
            >
              <View style={styles.cardTop}>
                <Text style={styles.maquinaId}>MÁQ. {item.id}</Text>
                <MaterialCommunityIcons name="chevron-right" size={16} color={colors.textMuted} />
              </View>
              <Text style={styles.setor}>{item.setor}</Text>
              <View style={styles.footerRow}>
                <MaterialCommunityIcons name="file-document-outline" size={14} color={colors.textMuted} />
                <Text style={styles.qtd}>
                  {registros.length} O.S. registrada{registros.length !== 1 ? "s" : ""}
                </Text>
              </View>
              {emAndamento && (
                <View style={styles.tagAndamento}>
                  <Text style={styles.tagAndamentoTexto}>EM ANDAMENTO</Text>
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { ...typography.bodySmall, color: colors.textSecondary, paddingHorizontal: spacing.lg, marginBottom: spacing.md },
  card: {
    flex: 1,
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: 6,
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  maquinaId: { ...typography.titleM, color: colors.textPrimary },
  setor: { ...typography.bodySmall, color: colors.textMuted },
  footerRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  qtd: { ...typography.bodySmall, color: colors.textMuted, fontSize: 11 },
  tagAndamento: {
    alignSelf: "flex-start",
    backgroundColor: colors.warnSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  tagAndamentoTexto: { ...typography.eyebrow, color: colors.warn, fontSize: 9.5 },
});
