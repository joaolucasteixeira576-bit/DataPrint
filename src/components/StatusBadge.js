import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { colors } from "../theme/colors";
import { typography, radius, spacing } from "../theme/typography";

const STATUS_MAP = {
  operando: { label: "EM OPERAÇÃO", color: colors.live, soft: colors.liveSoft },
  parado: { label: "PARADO", color: colors.alert, soft: colors.alertSoft },
  manutencao: { label: "EM MANUTENÇÃO", color: colors.warn, soft: colors.warnSoft },
  aceitar: { label: "AGUARDANDO", color: colors.warn, soft: colors.warnSoft },
  em_manutencao: { label: "EM MANUTENÇÃO", color: colors.info, soft: colors.infoSoft },
  parada: { label: "PARADA", color: colors.alert, soft: colors.alertSoft },
};

// Ponto pulsante ao vivo — mesma linguagem do indicador de localização do Waze.
export function LivePulse({ color }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 2.1,
          duration: 1200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.pulseWrap}>
      <Animated.View
        style={[
          styles.pulseRing,
          { borderColor: color, opacity, transform: [{ scale }] },
        ]}
      />
      <View style={[styles.pulseDot, { backgroundColor: color }]} />
    </View>
  );
}

export default function StatusBadge({ status, size = "md" }) {
  const meta = STATUS_MAP[status] || STATUS_MAP.operando;
  const isSmall = size === "sm";
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: meta.soft },
        isSmall && { paddingVertical: 4, paddingHorizontal: 8 },
      ]}
    >
      {meta.label === "EM OPERAÇÃO" ? (
        <LivePulse color={meta.color} />
      ) : (
        <View style={[styles.dot, { backgroundColor: meta.color }]} />
      )}
      <Text
        style={[
          styles.text,
          { color: meta.color },
          isSmall && { fontSize: 10.5 },
        ]}
      >
        {meta.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 10,
    gap: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  text: { ...typography.eyebrow },
  pulseWrap: {
    width: 14,
    height: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
