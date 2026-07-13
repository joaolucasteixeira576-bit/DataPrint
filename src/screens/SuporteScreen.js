import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Screen, Card } from "../components/Layout";
import { BigButton } from "../components/Buttons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";

export default function SuporteScreen({ navigation }) {
  const [matricula, setMatricula] = useState("");
  const [email, setEmail] = useState("");
  const [motivo, setMotivo] = useState("");

  return (
    <Screen title="Acionar suporte" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.label}>MATRÍCULA</Text>
        <TextInput
          value={matricula}
          onChangeText={setMatricula}
          style={styles.input}
          placeholder="Sua matrícula"
          placeholderTextColor={colors.textMuted}
        />
        <Text style={styles.label}>E-MAIL</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholder="seu@email.com"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
        />
        <Text style={styles.label}>MOTIVO DO SUPORTE</Text>
        <TextInput
          value={motivo}
          onChangeText={setMotivo}
          style={[styles.input, { height: 110, textAlignVertical: "top" }]}
          placeholder="Descreva o problema..."
          placeholderTextColor={colors.textMuted}
          multiline
        />
      </Card>
      <BigButton
        label="ENVIAR"
        icon="send"
        onPress={() =>
          navigation.replace("Confirmacao", {
            title: "Suporte solicitado!",
            message: "Em 48 horas você receberá um retorno via e-mail.",
            nextRoute: navigation.getState().routes[navigation.getState().index - 1]?.name || "Login",
          })
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs, marginTop: spacing.md },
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
});
