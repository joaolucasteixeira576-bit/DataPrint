import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen, Card } from "../components/Layout";
import Timer from "../components/Timer";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { MOTIVOS_PARADA } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function ParadaScreen({ navigation, route }) {
  const retomarMode = route.params?.retomar;
  const { pararMaquina, retomarMaquina, maquina } = useApp();
  const [motivo, setMotivo] = useState(null);
  const [localSeg, setLocalSeg] = useState(0);

  useEffect(() => {
    if (retomarMode) return;
    const t = setInterval(() => setLocalSeg((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [retomarMode]);

  if (retomarMode) {
    return (
      <Screen title="Retomar produção" onBack={() => navigation.goBack()}>
        <Card style={{ alignItems: "center", paddingVertical: spacing.xxl }}>
          <MaterialCommunityIcons name="play-circle" size={56} color={colors.live} />
          <Text style={styles.retomarTitle}>Pronto para produzir?</Text>
          <Text style={styles.retomarSub}>
            A máquina {maquina.id} voltará ao status "Em operação" e o cronômetro de produção será
            retomado.
          </Text>
        </Card>
        <BigButton
          label="INICIAR PRODUÇÃO"
          icon="play"
          variant="live"
          onPress={() => {
            retomarMaquina();
            navigation.replace("Confirmacao", {
              title: "Produção retomada!",
              icon: "play-circle",
              nextRoute: "OperadorHome",
            });
          }}
        />
      </Screen>
    );
  }

  return (
    <Screen title="Registrar parada" onBack={() => navigation.goBack()}>
      <Card style={{ alignItems: "center" }}>
        <Text style={styles.eyebrow}>TEMPO PARADO NESTE EVENTO</Text>
        <Timer seconds={localSeg} color={colors.alert} style={{ fontSize: 34 }} />
      </Card>

      <Text style={styles.eyebrow}>MOTIVO DA PARADA</Text>
      <View style={{ gap: spacing.sm, marginBottom: spacing.lg }}>
        {MOTIVOS_PARADA.map((m) => {
          const active = motivo === m.key;
          return (
            <Pressable
              key={m.key}
              onPress={() => setMotivo(m.key)}
              style={[styles.motivoRow, active && styles.motivoRowActive]}
            >
              <View style={[styles.motivoDot, { backgroundColor: colors[m.color] }]} />
              <Text style={styles.motivoLabel}>{m.label}</Text>
              {active && (
                <MaterialCommunityIcons name="check-circle" size={18} color={colors.brand} />
              )}
            </Pressable>
          );
        })}
      </View>

      <BigButton
        label="CONFIRMAR PARADA"
        icon="pause"
        variant="alert"
        disabled={!motivo}
        onPress={() => {
          pararMaquina(motivo);
          navigation.replace("Confirmacao", {
            title: "Produção parada!",
            message: `Motivo: ${MOTIVOS_PARADA.find((m) => m.key === motivo)?.label}`,
            icon: "pause-circle",
            nextRoute: "OperadorHome",
          });
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  motivoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  motivoRowActive: { borderColor: colors.brand, backgroundColor: colors.brandSoft },
  motivoDot: { width: 10, height: 10, borderRadius: 5 },
  motivoLabel: { ...typography.body, color: colors.textPrimary, flex: 1, fontWeight: "700" },
  retomarTitle: { ...typography.titleL, color: colors.textPrimary, marginTop: spacing.md },
  retomarSub: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.xs,
  },
});
