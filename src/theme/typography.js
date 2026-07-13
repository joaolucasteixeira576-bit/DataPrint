// Escala tipográfica do app.
// display: números grandes/cronômetros (peso forte, tabular, sensação de painel digital)
// body: textos e labels (geométrica, alta legibilidade em ambiente industrial)
export const typography = {
  displayXL: { fontSize: 40, fontWeight: "800", letterSpacing: 0.5 },
  displayL: { fontSize: 28, fontWeight: "800", letterSpacing: 0.3 },
  displayM: { fontSize: 22, fontWeight: "700" },
  titleL: { fontSize: 19, fontWeight: "700" },
  titleM: { fontSize: 16, fontWeight: "700" },
  body: { fontSize: 14, fontWeight: "500" },
  bodySmall: { fontSize: 12.5, fontWeight: "500" },
  eyebrow: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2 },
  mono: { fontSize: 26, fontWeight: "800", letterSpacing: 1, fontVariant: ["tabular-nums"] },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};
