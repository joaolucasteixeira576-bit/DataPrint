import React from "react";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { MAQUINAS_LISTA } from "../data/mockData";

export default function MonitoramentoMaquinasScreen({ navigation }) {
  return (
    <Screen title="Monitoramento" onBack={() => navigation.goBack()} scroll={false}>
      <FlatList
        style={{ paddingHorizontal: spacing.lg }}
        data={MAQUINAS_LISTA}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.sm }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.xl }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate("MaquinaDetalheAdm", { id: item.id })}
          >
            <View style={styles.cardTop}>
              <Text style={styles.maquinaId}>MÁQ. {item.id}</Text>
              <MaterialCommunityIcons name="chevron-right" size={16} color={colors.textMuted} />
            </View>
            <Text style={styles.setor}>{item.setor}</Text>
            <StatusBadge status={item.status} size="sm" />
            <ProducaoResumo item={item} />
          </Pressable>
        )}
      />
    </Screen>
  );
}

function ProducaoResumo({ item }) {
  const p = item.producao;
  if (!p) return null;

  if (p.peca) {
    const pct = Math.min(100, Math.round((p.produzido / Math.max(p.volumeLote, 1)) * 100));
    return (
      <View style={styles.producaoBox}>
        <Text style={styles.producaoPeca} numberOfLines={1}>
          {p.peca} · {p.bitola}
        </Text>
        <View style={styles.trackMini}>
          <View style={[styles.fillMini, { width: `${pct}%` }]} />
        </View>
        <Text style={styles.producaoPct}>{pct}% do lote</Text>
      </View>
    );
  }

  if (p.motivoParada) {
    return (
      <View style={styles.producaoBox}>
        <Text style={[styles.producaoAlerta, { color: colors.alert }]} numberOfLines={2}>
          Parada: {p.motivoParada}
        </Text>
      </View>
    );
  }

  if (p.tecnico) {
    return (
      <View style={styles.producaoBox}>
        <Text style={[styles.producaoAlerta, { color: colors.warn }]} numberOfLines={2}>
          {p.tecnico} · O.S. {p.chamado}
        </Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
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
  producaoBox: { marginTop: 4, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
  producaoPeca: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
  trackMini: {
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated2,
    overflow: "hidden",
    marginTop: 6,
  },
  fillMini: { height: "100%", backgroundColor: colors.brand },
  producaoPct: { ...typography.bodySmall, color: colors.textMuted, marginTop: 4, fontSize: 11 },
  producaoAlerta: { ...typography.bodySmall, fontWeight: "700" },
});
