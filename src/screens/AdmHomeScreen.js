import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing } from "../theme/typography";
import { MAQUINAS_LISTA } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function AdmHomeScreen({ navigation }) {
  const { usuario, logout } = useApp();
  const operando = MAQUINAS_LISTA.filter((m) => m.status === "operando").length;
  const paradas = MAQUINAS_LISTA.filter((m) => m.status === "parado").length;
  const manut = MAQUINAS_LISTA.filter((m) => m.status === "manutencao").length;

  return (
    <Screen
      title="Painel do gestor"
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
      <Text style={styles.hello}>Olá, gestor {usuario?.nome?.split(" ")[0]}!</Text>
      <Text style={styles.sub}>Visão geral da planta em tempo real</Text>

      <View style={styles.statsRow}>
        <StatBox label="Operando" value={operando} color={colors.live} />
        <StatBox label="Paradas" value={paradas} color={colors.alert} />
        <StatBox label="Manutenção" value={manut} color={colors.warn} />
      </View>

      <View style={{ gap: spacing.sm }}>
        <BigButton
          label="MONITORAMENTO DA MÁQUINA"
          icon="monitor-dashboard"
          onPress={() => navigation.navigate("MonitoramentoMaquinas")}
        />
        <BigButton
          label="RELATÓRIO INDIVIDUAL / GERAL"
          icon="chart-bar"
          variant="ghost"
          onPress={() => navigation.navigate("RelatorioMaquinas")}
        />
        <BigButton label="CADASTRO" icon="account-cog" variant="ghost" onPress={() => {}} />
      </View>
    </Screen>
  );
}

function StatBox({ label, value, color }) {
  return (
    <Card style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  hello: { ...typography.displayM, color: colors.textPrimary },
  sub: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  statsRow: { flexDirection: "row", gap: spacing.sm },
  statBox: { flex: 1, alignItems: "center", paddingVertical: spacing.md, marginBottom: spacing.lg },
  statValue: { ...typography.displayL },
  statLabel: { ...typography.bodySmall, color: colors.textSecondary },
});
