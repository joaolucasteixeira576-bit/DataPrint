import React from "react";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "../components/Layout";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { MAQUINAS_LISTA } from "../data/mockData";
import { calcularRelatorioSemanal } from "../utils/relatorio";

export default function RelatorioMaquinasScreen({ navigation }) {
  return (
    <Screen title="Relatório individual" onBack={() => navigation.goBack()} scroll={false}>
      <Text style={styles.sub}>Toque em uma máquina para ver o relatório de eficiência da semana.</Text>
      <FlatList
        style={{ paddingHorizontal: spacing.lg }}
        data={MAQUINAS_LISTA}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.sm }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.xl }}
        renderItem={({ item }) => {
          const relatorio = calcularRelatorioSemanal(item.id);
          return (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate("RelatorioDetalhe", { id: item.id })}
            >
              <View style={styles.cardTop}>
                <Text style={styles.maquinaId}>MÁQ. {item.id}</Text>
                <MaterialCommunityIcons name="chevron-right" size={16} color={colors.textMuted} />
              </View>
              <Text style={styles.setor}>{item.setor}</Text>
              <Text style={[styles.mediaValue, { color: corEficiencia(relatorio.mediaEficiencia) }]}>
                {relatorio.mediaEficiencia}% média
              </Text>
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}

function corEficiencia(valor) {
  if (valor >= 75) return colors.live;
  if (valor >= 50) return colors.warn;
  return colors.alert;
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
  mediaValue: { ...typography.bodySmall, fontWeight: "800", marginTop: 4 },
});
