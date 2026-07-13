import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Screen, Card } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { useApp } from "../context/AppContext";

export default function NovaProducaoScreen({ navigation }) {
  const { iniciarNovaProducao, maquina } = useApp();
  const [peca, setPeca] = useState(maquina.lote.peca);
  const [bitola, setBitola] = useState(maquina.lote.bitola);
  const [volumeLote, setVolumeLote] = useState(String(maquina.lote.volumeLote));

  function confirmar() {
    iniciarNovaProducao({ peca, bitola, volumeLote, entregaLote: maquina.lote.entregaLote });
    navigation.replace("Confirmacao", {
      title: "Produção iniciada!",
      message: `Lote ${peca} · ${volumeLote} peças programadas.`,
      icon: "play-circle",
      nextRoute: "OperadorHome",
    });
  }

  return (
    <Screen title="Nova produção" onBack={() => navigation.goBack()}>
      <Card>
        <Field label="PEÇA" value={peca} onChangeText={setPeca} />
        <Field label="BITOLA" value={bitola} onChangeText={setBitola} />
        <Field
          label="VOL. LOTE (PÇS)"
          value={volumeLote}
          onChangeText={setVolumeLote}
          keyboardType="number-pad"
        />
      </Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <BigButton label="Descartar" variant="outline" onPress={() => navigation.goBack()} />
        </View>
        <View style={{ flex: 1 }}>
          <BigButton label="Confirmar" variant="live" onPress={confirmar} />
        </View>
      </View>
    </Screen>
  );
}

function Field({ label, ...props }) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        style={styles.input}
        placeholderTextColor={colors.textMuted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.bgElevated2,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    ...typography.body,
  },
  row: { flexDirection: "row", gap: spacing.md },
});
