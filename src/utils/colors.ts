export const C = {
  // ── Light tokens (legados — ainda usados em telas de mockup) ──────────────
  bg: "#F7F8FF",
  white: "#FFFFFF",
  dark: "#0A0A1A",
  mid: "#3B3B5C",
  muted: "#8B8BA8",
  blue: "#3B82F6",
  blueDark: "#1E40AF",
  purple: "#8B5CF6",
  amber: "#F59E0B",
  emerald: "#10B981",
  pink: "#EC4899",
  cyan: "#22D3EE",
  orange: "#F97316",
  red: "#EF4444",

  // ── Dark premium (base do novo visual) ───────────────────────────────────
  ink:      "#05060F", // fundo base (quase preto azulado)
  ink2:     "#0A0B1E",
  ink3:     "#10122B",
  textHi:   "#FFFFFF",
  textMid:  "rgba(255,255,255,0.72)",
  textLow:  "rgba(255,255,255,0.45)",

  // vidro (glassmorphism)
  glass:      "rgba(255,255,255,0.06)",
  glassStrong:"rgba(255,255,255,0.10)",
  glassBorder:"rgba(255,255,255,0.14)",
  glassHi:    "rgba(255,255,255,0.45)", // brilho da borda superior

  grad: {
    blue:     "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
    warm:     "linear-gradient(135deg, #F59E0B 0%, #EC4899 100%)",
    cool:     "linear-gradient(135deg, #22D3EE 0%, #3B82F6 100%)",
    green:    "linear-gradient(135deg, #10B981 0%, #22D3EE 100%)",
    text:     "linear-gradient(120deg, #22D3EE 0%, #3B82F6 35%, #8B5CF6 70%, #EC4899 100%)",
    sunset:   "linear-gradient(135deg, #F97316 0%, #EC4899 100%)",
    hero:     "linear-gradient(160deg, #1E40AF 0%, #7C3AED 60%, #EC4899 100%)",
    heroBg:   "linear-gradient(180deg, #EEF2FF 0%, #F5F3FF 50%, #FDF2F8 100%)",
    cta:      "linear-gradient(120deg, #3B82F6 0%, #8B5CF6 55%, #EC4899 100%)",
  },
} as const;
