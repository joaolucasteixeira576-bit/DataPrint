import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Screen, Card, Divider } from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import Timer, { formatHMS } from "../components/Timer";
import { colors } from "../theme/colors";
import { typography, spacing } from "../theme/typography";
import { useApp } from "../context/AppContext";
import { calcularMetricas } from "../utils/metrics";
import { MAQUINAS_LISTA } from "../data/mockData";

export default function MaquinaDetalheAdmScreen({ navigation, route }) {
  const { maquina } = useApp();
  const idSolicitado = route.params?.id || maquina.id;
  const ehMaquinaConectada = idSolicitado === maquina.id;

  // Neste protótipo só existe telemetria ao vivo (cronômetro, paradas, produção
  // segundo a segundo) para a máquina conectada ao computador de bordo. As
  // demais aparecem com o instantâneo de produção visto no monitoramento.
  if (!ehMaquinaConectada) {
    const info = MAQUINAS_LISTA.find((m) => m.id === idSolicitado);
    return (
      <Screen title={`MÁQ. ${idSolicitado}`} onBack={() => navigation.goBack()}>
        <View style={{ marginBottom: spacing.lg }}>
          <StatusBadge status={info?.status || "operando"} />
        </View>
        <Card>
          <Text style={styles.eyebrow}>STATUS DE PRODUÇÃO</Text>
          {info?.producao?.peca && (
            <>
              <Text style={styles.entregaValue}>
                {info.producao.peca} · {info.producao.bitola}
              </Text>
              <Text style={styles.hint}>
                {info.producao.produzido.toLocaleString("pt-BR")} / {info.producao.volumeLote.toLocaleString("pt-BR")} pçs
              </Text>
            </>
          )}
          {info?.producao?.motivoParada && (
            <Text style={styles.entregaValue}>Parada: {info.producao.motivoParada}</Text>
          )}
          {info?.producao?.tecnico && (
            <Text style={styles.entregaValue}>
              Em manutenção com {info.producao.tecnico} · O.S. nº {info.producao.chamado}
            </Text>
          )}
        </Card>
        <Card>
          <Text style={styles.hint}>
            Telemetria detalhada (cronômetro, paradas, eficiência ao vivo) só está disponível para a máquina
            conectada ao computador de bordo neste protótipo. Para ver um relatório de eficiência desta máquina,
            use "Relatório individual / geral" no menu do gestor.
          </Text>
        </Card>
      </Screen>
    );
  }

  const totalParadas =
    (maquina.paradas.manutencao || 0) + (maquina.paradas.ajuste || 0) + (maquina.paradas.outros || 0);
  const metricas = calcularMetricas(maquina);

  return (
    <Screen title={`MÁQ. ${maquina.id}`} onBack={() => navigation.goBack()}>
      <View style={{ marginBottom: spacing.lg }}>
        <StatusBadge status={maquina.status} />
      </View>

      <Card style={styles.rowCard}>
        <View>
          <Text style={styles.eyebrow}>TEMPO DE OPERAÇÃO</Text>
          <Timer seconds={maquina.tempoOperacaoSeg} color={colors.textPrimary} style={{ fontSize: 22 }} />
        </View>
        <View>
          <Text style={styles.eyebrow}>TOTAL PARADAS</Text>
          <Timer seconds={totalParadas} color={colors.alert} style={{ fontSize: 22 }} />
        </View>
      </Card>

      <Card style={styles.rowCard}>
        <View style={styles.efiBlock}>
          <Text style={styles.eyebrow}>EFICIÊNCIA REAL DA OPERAÇÃO</Text>
          <Text style={styles.efiValue}>{metricas.eficiencia}%</Text>
          <Text style={styles.hint}>
            Disponibilidade {metricas.disponibilidade}% × Qualidade {metricas.qualidade}%
          </Text>
        </View>
        <View style={styles.efiBlock}>
          <Text style={styles.eyebrow}>PRODUÇÃO DO OPERADOR</Text>
          <Text style={[styles.efiValue, { color: colors.brand }]}>{metricas.pecasPorHora} PÇS/H</Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.eyebrow}>ENTREGUE / SUCATA</Text>
        <View style={styles.rowCard}>
          <Text style={styles.entregaValue}>{maquina.pecasEntregues.toLocaleString("pt-BR")} pçs entregue</Text>
          <Text style={[styles.entregaValue, { color: colors.alert }]}>{maquina.sucata} sucata</Text>
        </View>
        <Divider />
        <Text style={styles.eyebrow}>DETALHAMENTO DE PARADAS</Text>
        <ParadaLine label="Manutenção" seg={maquina.paradas.manutencao} color={colors.alert} />
        <ParadaLine label="Ajuste de máquina" seg={maquina.paradas.ajuste} color={colors.warn} />
        <ParadaLine label="Outros" seg={maquina.paradas.outros} color={colors.info} />
      </Card>
    </Screen>
  );
}

function ParadaLine({ label, seg, color }) {
  return (
    <View style={styles.paradaLine}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.paradaLabel}>{label}</Text>
      <Text style={styles.paradaValue}>{formatHMS(seg)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs },
  rowCard: { flexDirection: "row", justifyContent: "space-between" },
  efiBlock: { flex: 1 },
  efiValue: { ...typography.displayL, color: colors.live },
  entregaValue: { ...typography.titleM, color: colors.textPrimary },
  paradaLine: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4 },
  paradaLabel: { ...typography.bodySmall, color: colors.textSecondary, flex: 1 },
  paradaValue: { ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" },
  hint: { ...typography.bodySmall, color: colors.textMuted, marginTop: 4 },
});
