export const ease = {
  outExpo:    (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  outQuart:   (t: number) => 1 - Math.pow(1 - t, 4),
  outCubic:   (t: number) => 1 - Math.pow(1 - t, 3),
  inCubic:    (t: number) => t * t * t,
  inOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outBack:    (t: number) => {
    const c = 1.70158;
    return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
  },
  outElastic: (t: number) => {
    if (t === 0 || t === 1) return t;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1;
  },
};

// Configurações de spring para usar com spring() do Remotion
export const springs = {
  snappy:  { damping: 10, stiffness: 280, mass: 0.5 },
  bouncy:  { damping: 8,  stiffness: 200, mass: 0.6 },
  heavy:   { damping: 14, stiffness: 160, mass: 0.8 },
  gentle:  { damping: 20, stiffness: 120, mass: 1.0 },
  overshoot: { damping: 6, stiffness: 250, mass: 0.5 },
};
