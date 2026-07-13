import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Screen, Card } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";

export default function FinalizarProducaoScreen({ navigation }) {
  const [senha, setSenha] = useState("");

  return (
    <Screen title="Finalizar produção" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.label}>CONFIRME SUA SENHA PARA ENCERRAR O LOTE</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          placeholder="••••••••"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <BigButton label="Descartar" variant="outline" onPress={() => navigation.goBack()} />
        </View>
        <View style={{ flex: 1 }}>
          <BigButton
            label="Finalizar"
            variant="warn"
            onPress={() =>
              navigation.replace("Confirmacao", {
                title: "Produção finalizada com sucesso!",
                icon: "flag-checkered",
                nextRoute: "OperadorHome",
              })
            }
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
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
