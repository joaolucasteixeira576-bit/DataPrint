import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card, Divider } from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing } from "../theme/typography";
import { useApp } from "../context/AppContext";

export default function ChamadoDetalheScreen({ navigation, route }) {
  const { id } = route.params;
  const { chamados, atualizarStatusChamado } = useApp();
  const chamado = chamados.find((c) => c.id === id);

  if (!chamado) return null;

  function proximaAcao() {
    if (chamado.status === "aceitar") {
      atualizarStatusChamado(id, "em_manutencao");
    } else if (chamado.status === "em_manutencao") {
      atualizarStatusChamado(id, "finalizado");
      navigation.replace("Confirmacao", {
        title: "Manutenção finalizada!",
        message: `Ordem de serviço nº ${id} concluída e liberada para produção.`,
        icon: "check-decagram",
        nextRoute: "ManutencaoHome",
      });
    }
  }

  const labelBtn = chamado.status === "aceitar" ? "ACEITAR CHAMADO" : "FINALIZAR MANUTENÇÃO";
  const iconBtn = chamado.status === "aceitar" ? "check" : "flag-checkered";
  const variantBtn = chamado.status === "aceitar" ? "live" : "warn";

  return (
    <Screen title={`O.S. nº ${chamado.id}`} onBack={() => navigation.goBack()}>
      <View style={{ marginBottom: spacing.lg }}>
        <StatusBadge status={chamado.status} />
      </View>

      <Card>
        <View style={styles.row}>
          <InfoBlock label="DEPTO EMINENTE" value={chamado.setor} />
          <InfoBlock label="MÁQUINA" value={chamado.maquina} color={colors.live} />
        </View>
        <Divider />
        <Text style={styles.eyebrow}>SOLICITAÇÃO DE MANUTENÇÃO</Text>
        <View style={styles.tipoRow}>
          <MaterialCommunityIcons
            name={chamado.tipo === "mecanica" ? "wrench" : "flash"}
            size={16}
            color={colors.brand}
          />
          <Text style={styles.tipoLabel}>{chamado.tipo === "mecanica" ? "Mecânica" : "Elétrica"}</Text>
        </View>
        <Divider />
        <Text style={styles.eyebrow}>DESCRIÇÃO DO SERVIÇO A SER EXECUTADO</Text>
        <Text style={styles.descricao}>{chamado.descricao}</Text>
        <Divider />
        <View style={styles.row}>
          <InfoBlock
            label="PRODUÇÃO PARADA?"
            value={chamado.producaoParada ? "Sim" : "Não"}
            color={chamado.producaoParada ? colors.alert : colors.live}
          />
          <InfoBlock
            label="EQUIPAMENTO PARADO?"
            value={chamado.equipamentoParado ? "Sim" : "Não"}
            color={chamado.equipamentoParado ? colors.alert : colors.live}
          />
        </View>
        <Divider />
        <View style={styles.row}>
          <InfoBlock label="ABERTURA" value={`${chamado.dataAbertura} · ${chamado.horaAbertura}`} />
        </View>
      </Card>

      {chamado.status !== "finalizado" && (
        <BigButton label={labelBtn} icon={iconBtn} variant={variantBtn} onPress={proximaAcao} />
      )}
    </Screen>
  );
}

function InfoBlock({ label, value, color = colors.textPrimary }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.eyebrow}>{label}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: spacing.md },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs },
  value: { ...typography.titleM, color: colors.textPrimary },
  tipoRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  tipoLabel: { ...typography.body, color: colors.textPrimary, fontWeight: "700" },
  descricao: { ...typography.body, color: colors.textSecondary, lineHeight: 20 },
});
