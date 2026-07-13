import React from "react";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { useApp } from "../context/AppContext";

const TIPO_ICON = { mecanica: "wrench", eletrica: "flash" };
const TIPO_COLOR = { mecanica: colors.brand, eletrica: colors.info };

export default function ManutencaoHomeScreen({ navigation }) {
  const { chamados, usuario, logout } = useApp();

  return (
    <Screen
      title="Manutenção"
      scroll={false}
      right={
        <MaterialCommunityIcons
          name="phone-hangup"
          size={20}
          color={colors.alert}
          onPress={() => {
            logout();
            navigation.reset({ index: 0, routes: [{ name: "Login" }] });
          }}
        />
      }
    >
      <View style={styles.wrap}>
        <Text style={styles.hello}>Olá, {usuario?.nome?.split(" ")[0]}!</Text>
        <Text style={styles.sub}>{chamados.length} chamados ativos na planta</Text>

        <FlatList
          data={chamados}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: spacing.xl }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate("ChamadoDetalhe", { id: item.id })}
            >
              <View style={styles.cardTop}>
                <View style={styles.maquinaTag}>
                  <MaterialCommunityIcons
                    name={TIPO_ICON[item.tipo]}
                    size={16}
                    color={TIPO_COLOR[item.tipo]}
                  />
                  <Text style={styles.maquinaTexto}>
                    MÁQUINA {item.maquina} · {item.setor}
                  </Text>
                </View>
                <View style={styles.tempoWrap}>
                  <MaterialCommunityIcons name="clock-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.tempoTexto}>{item.tempoEsperaMin} min</Text>
                </View>
              </View>
              <StatusBadge status={item.status} size="sm" />
            </Pressable>
          )}
          ListFooterComponent={
            <Pressable
              style={styles.historicoBtn}
              onPress={() => navigation.navigate("HistoricoOS")}
            >
              <MaterialCommunityIcons name="history" size={18} color={colors.textSecondary} />
              <Text style={styles.historicoLabel}>Ver histórico de O.S.</Text>
            </Pressable>
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: spacing.lg },
  hello: { ...typography.displayM, color: colors.textPrimary },
  sub: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  card: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  maquinaTag: { flexDirection: "row", alignItems: "center", gap: 6 },
  maquinaTexto: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
  tempoWrap: { flexDirection: "row", alignItems: "center", gap: 4 },
  tempoTexto: { ...typography.bodySmall, color: colors.textMuted },
  historicoBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: spacing.md,
  },
  historicoLabel: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: "700" },
});
