import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card, Divider } from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import Timer, { formatHMS } from "../components/Timer";
import ProgressRoute from "../components/ProgressRoute";
import { BigButton, IconTile } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { useApp } from "../context/AppContext";
import { calcularMetricas } from "../utils/metrics";

export default function OperadorHomeScreen({ navigation }) {
  const { maquina, usuario, logout } = useApp();
  const totalParadas =
    (maquina.paradas.manutencao || 0) + (maquina.paradas.ajuste || 0) + (maquina.paradas.outros || 0);
  const metricas = calcularMetricas(maquina);

  return (
    <Screen
      title={`MÁQUINA ${maquina.id}`}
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
      <View style={styles.topRow}>
        <StatusBadge status={maquina.status} />
        <Text style={styles.setor}>{maquina.setor}</Text>
      </View>

      <Card>
        <Text style={styles.eyebrow}>TEMPO DE OPERAÇÃO</Text>
        <Timer seconds={maquina.tempoOperacaoSeg} color={colors.live} style={{ fontSize: 34 }} />
        <Divider />
        <Text style={styles.eyebrow}>TEMPO PARADO</Text>
        <View style={styles.paradaRow}>
          <ParadaItem label="Manutenção" seg={maquina.paradas.manutencao} color={colors.alert} />
          <ParadaItem label="Ajuste" seg={maquina.paradas.ajuste} color={colors.warn} />
          <ParadaItem label="Outros" seg={maquina.paradas.outros} color={colors.info} />
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL PARADAS</Text>
          <Text style={styles.totalValue}>{formatHMS(totalParadas)}</Text>
        </View>
      </Card>

      <Card style={styles.rowCard}>
        <View style={styles.operadorInfo}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={22} color={colors.textSecondary} />
          </View>
          <View>
            <Text style={styles.opMatricula}>{usuario?.matricula}</Text>
            <Text style={styles.opNome}>{usuario?.nome}</Text>
          </View>
        </View>
        <View style={styles.efiBox}>
          <Text style={styles.eyebrow}>EFICIÊNCIA</Text>
          <Text style={styles.efiValue}>{metricas.eficiencia}%</Text>
          <Text style={styles.efiSub}>{metricas.pecasPorHora} PÇS/H</Text>
        </View>
      </Card>

      <Card>
        <ProgressRoute
          label={`ROTA DO LOTE · ${maquina.lote.peca} · ${maquina.lote.bitola}`}
          produzido={maquina.lote.produzido}
          total={maquina.lote.volumeLote}
        />
      </Card>

      <View style={styles.actionsRow}>
        {maquina.status === "operando" ? (
          <IconTile label="Parar" icon="pause-circle" variant="alert" onPress={() => navigation.navigate("Parada")} />
        ) : (
          <IconTile label="Produzir" icon="play-circle" variant="live" onPress={() => navigation.navigate("Parada", { retomar: true })} />
        )}
        <IconTile label="Finalizar" icon="flag-checkered" variant="warn" onPress={() => navigation.navigate("FinalizarProducao")} />
        <IconTile label="Nova produção" icon="plus-box" variant="ghost" onPress={() => navigation.navigate("NovaProducao")} />
      </View>
      <View style={styles.actionsRow}>
        <IconTile label="Registrar produção" icon="clipboard-check" variant="ghost" onPress={() => navigation.navigate("RegistrarProducao")} />
        <IconTile label="Status processo" icon="chart-timeline-variant" variant="ghost" onPress={() => navigation.navigate("StatusProcesso")} />
      </View>

      <View style={{ height: spacing.md }} />
      <BigButton
        label="ORDEM DE SERVIÇO"
        icon="tools"
        variant="brand"
        onPress={() => navigation.navigate("OrdemServico")}
      />
    </Screen>
  );
}

function ParadaItem({ label, seg, color }) {
  return (
    <View style={styles.paradaItem}>
      <View style={[styles.paradaDot, { backgroundColor: color }]} />
      <Text style={styles.paradaLabel}>{label}</Text>
      <Text style={styles.paradaValue}>{formatHMS(seg)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  setor: { ...typography.bodySmall, color: colors.textMuted, fontWeight: "700" },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs },
  paradaRow: { gap: spacing.sm, marginTop: spacing.xs },
  paradaItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  paradaDot: { width: 8, height: 8, borderRadius: 4 },
  paradaLabel: { ...typography.bodySmall, color: colors.textSecondary, flex: 1 },
  paradaValue: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { ...typography.eyebrow, color: colors.textMuted },
  totalValue: { ...typography.titleM, color: colors.textPrimary },
  rowCard: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  operadorInfo: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.bgElevated2,
    alignItems: "center",
    justifyContent: "center",
  },
  opMatricula: { ...typography.bodySmall, color: colors.textMuted },
  opNome: { ...typography.titleM, color: colors.textPrimary },
  efiBox: { alignItems: "flex-end" },
  efiValue: { ...typography.displayM, color: colors.live },
  efiSub: { ...typography.bodySmall, color: colors.textSecondary },
  actionsRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.sm },
});
