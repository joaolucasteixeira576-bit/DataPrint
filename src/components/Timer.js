import React from "react";
import { Text } from "react-native";
import { typography } from "../theme/typography";
import { colors } from "../theme/colors";

export function formatHMS(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

export default function Timer({ seconds, style, color = colors.textPrimary }) {
  return (
    <Text style={[typography.mono, { color }, style]}>{formatHMS(seconds)}</Text>
  );
}
