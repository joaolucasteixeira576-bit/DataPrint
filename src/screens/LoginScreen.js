import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { BigButton } from "../components/Buttons";
import { PERFIS } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function LoginScreen({ navigation }) {
  const { login } = useApp();
  const [perfilKey, setPerfilKey] = useState("producao");
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");

  function entrar() {
    login(perfilKey);
    if (perfilKey === "producao") navigation.replace("OperadorHome");
    if (perfilKey === "manutencao") navigation.replace("ManutencaoHome");
    if (perfilKey === "adm") navigation.replace("AdmHome");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.logoRow}>
          <View>
            <Text style={styles.logoTitle}>DATAPRINT</Text>
            <Text style={styles.logoTitle}>AUTOMATE</Text>
          </View>
          <View style={styles.logoDots}>
            <View style={[styles.dot, { backgroundColor: colors.brand }]} />
            <View style={[styles.dot, { backgroundColor: colors.brandDark, marginTop: 4 }]} />
          </View>
        </View>

        <Text style={styles.eyebrow}>ENTRAR COMO</Text>
        <View style={styles.perfilRow}>
          {PERFIS.map((p) => {
            const active = p.key === perfilKey;
            return (
              <Pressable
                key={p.key}
                onPress={() => setPerfilKey(p.key)}
                style={[styles.perfilChip, active && styles.perfilChipActive]}
              >
                <MaterialCommunityIcons
                  name={p.icon}
                  size={18}
                  color={active ? colors.textOnBrand : colors.textSecondary}
                />
                <Text style={[styles.perfilLabel, active && { color: colors.textOnBrand }]}>
                  {p.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.fieldLabel}>MATRÍCULA</Text>
        <TextInput
          value={matricula}
          onChangeText={setMatricula}
          placeholder="Digite sua matrícula"
          placeholderTextColor={colors.textMuted}
          keyboardType="number-pad"
          style={styles.input}
        />

        <Text style={styles.fieldLabel}>SENHA</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          placeholder="••••••••"
          placeholderTextColor={colors.textMuted}
          secureTextEntry
          style={styles.input}
        />

        <View style={{ height: spacing.lg }} />
        <BigButton label="ENTRAR" icon="login" onPress={entrar} />

        <Pressable style={styles.suporteBtn} onPress={() => navigation.navigate("Suporte")}>
          <MaterialCommunityIcons name="phone-alert" size={16} color={colors.textSecondary} />
          <Text style={styles.suporteText}>Acionar suporte</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>Computador de bordo · v1.0 (protótipo)</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, justifyContent: "space-between" },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.xxl },
  logoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.xxl,
  },
  logoTitle: { ...typography.displayM, color: colors.brand, letterSpacing: 1 },
  logoDots: { justifyContent: "center" },
  dot: { width: 10, height: 10, borderRadius: 5 },
  eyebrow: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.sm },
  perfilRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.xl },
  perfilChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.bgElevated2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  perfilChipActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  perfilLabel: { ...typography.bodySmall, color: colors.textSecondary, fontWeight: "700" },
  fieldLabel: { ...typography.eyebrow, color: colors.textMuted, marginBottom: spacing.xs, marginTop: spacing.md },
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
  suporteBtn: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    gap: 6,
    marginTop: spacing.xl,
  },
  suporteText: { ...typography.bodySmall, color: colors.textSecondary },
  footer: {
    ...typography.bodySmall,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
});
