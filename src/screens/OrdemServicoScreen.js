import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card, Divider } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { useApp } from "../context/AppContext";

export default function OrdemServicoScreen({ navigation }) {
  const { maquina, abrirChamado } = useApp();
  const [tipo, setTipo] = useState("eletrica");
  const [descricao, setDescricao] = useState("");
  const [producaoParada, setProducaoParada] = useState(true);
  const [equipamentoParado, setEquipamentoParado] = useState(true);

  function solicitar() {
    const chamado = abrirChamado({
      tipo,
      descricao,
      producaoParada,
      equipamentoParado,
    });
    navigation.replace("Confirmacao", {
      title: "Solicitação enviada!",
      message: `Ordem de serviço nº ${chamado.id} registrada para a máquina ${maquina.id}.`,
      icon: "tools",
      nextRoute: "OperadorHome",
    });
  }

  return (
    <Screen title="Ordem de Serviço · Manutenção" onBack={() => navigation.goBack()}>
      <Card>
        <View style={styles.row}>
          <View>
            <Text style={styles.eyebrow}>DEPTO EMINENTE</Text>
            <Text style={styles.value}>{maquina.setor}</Text>
          </View>
          <View>
            <Text style={styles.eyebrow}>MÁQUINA</Text>
            <Text style={[styles.value, { color: colors.live }]}>{maquina.id}</Text>
          </View>
        </View>
      </Card>

      <Card>
        <Text style={styles.eyebrow}>SOLICITAÇÃO DE MANUTENÇÃO</Text>
        <View style={styles.optionsRow}>
          <ToggleChip label="Mecânica" active={tipo === "mecanica"} onPress={() => setTipo("mecanica")} />
          <ToggleChip label="Elétrica" active={tipo === "eletrica"} onPress={() => setTipo("eletrica")} />
        </View>

        <Divider />

        <Text style={styles.eyebrow}>DESCRIÇÃO DO SERVIÇO A SER EXECUTADO</Text>
        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Descreva a falha observada..."
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
        />

        <Divider />

        <Text style={styles.eyebrow}>PRODUÇÃO ESTÁ PARADA?</Text>
        <View style={styles.optionsRow}>
          <ToggleChip label="Sim" active={producaoParada} onPress={() => setProducaoParada(true)} color="live" />
          <ToggleChip label="Não" active={!producaoParada} onPress={() => setProducaoParada(false)} color="alert" />
        </View>

        <Text style={[styles.eyebrow, { marginTop: spacing.md }]}>O EQUIPAMENTO ESTÁ PARADO?</Text>
        <View style={styles.optionsRow}>
          <ToggleChip label="Sim" active={equipamentoParado} onPress={() => setEquipamentoParado(true)} color="live" />
          <ToggleChip label="Não" active={!equipamentoParado} onPress={() => setEquipamentoParado(false)} color="alert" />
        </View>
      </Card>

      <View style={styles.rowBtns}>
        <View style={{ flex: 1 }}>
          <BigButton label="Descartar" variant="outline" onPress={() => navigation.goBack()} />
        </View>
        <View style={{ flex: 1 }}>
          <BigButton label="Solicitar" variant="live" icon="send" onPress={solicitar} />
        </View>
      </View>
    </Screen>
  );
}

function ToggleChip({ label, active, onPress, color = "brand" }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        active && { backgroundColor: colors[color], borderColor: colors[color] },
      ]}
    >
      <Text style={[styles.chipLabel, active && { color: colors.textOnBrand }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between" },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  value: { ...typography.titleL, color: colors.textPrimary },
  optionsRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md },
  chip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipLabel: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: "700" },
  input: {
    backgroundColor: colors.bgElevated2,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    ...typography.body,
    marginBottom: spacing.md,
  },
  rowBtns: { flexDirection: "row", gap: spacing.md },
});
