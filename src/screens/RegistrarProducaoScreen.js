import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Screen, Card } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { useApp } from "../context/AppContext";

export default function RegistrarProducaoScreen({ navigation }) {
  const { registrarProducao } = useApp();
  const [volume, setVolume] = useState("");
  const [sucata, setSucata] = useState("");

  function enviar() {
    registrarProducao(volume);
    navigation.replace("Confirmacao", {
      title: "Produção registrada com sucesso!",
      message: `${volume || 0} peças adicionadas ao lote.`,
      nextRoute: "OperadorHome",
    });
  }

  return (
    <Screen title="Registrar produção" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.label}>VOLUME DE PRODUÇÃO / LOTE</Text>
        <TextInput
          value={volume}
          onChangeText={setVolume}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.live, fontWeight: "800", fontSize: 20 }]}
        />
        <Text style={[styles.label, { marginTop: spacing.lg }]}>SUCATA</Text>
        <TextInput
          value={sucata}
          onChangeText={setSucata}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.alert, fontWeight: "800", fontSize: 20 }]}
        />
      </Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <BigButton label="Descartar" variant="outline" onPress={() => navigation.goBack()} />
        </View>
        <View style={{ flex: 1 }}>
          <BigButton label="Enviar" variant="live" onPress={enviar} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs },
  input: {
    backgroundColor: colors.bgElevated2,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: "row", gap: spacing.md },
});
