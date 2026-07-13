import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { typography, spacing, radius } from "../theme/typography";
import { BigButton } from "../components/Buttons";

export default function ConfirmacaoScreen({ route, navigation }) {
  const { title = "Concluído!", message = "", nextRoute = "Login", icon = "check-circle" } =
    route.params || {};

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.center}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons name={icon} size={56} color={colors.live} />
        </View>
        <Text style={styles.title}>{title}</Text>
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
      <View style={styles.footer}>
        <BigButton
          label="OK"
          variant="live"
          onPress={() =>
            navigation.reset({ index: 0, routes: [{ name: nextRoute }] })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, justifyContent: "space-between" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xxl },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.liveSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  title: { ...typography.displayM, color: colors.textPrimary, textAlign: "center", marginBottom: spacing.sm },
  message: { ...typography.body, color: colors.textSecondary, textAlign: "center" },
  footer: { padding: spacing.xl },
});
