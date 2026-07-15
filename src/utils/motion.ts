import { interpolate, spring } from "remotion";
import { ease } from "./easings";

/**
 * Helpers de motion design "modernos" reutilizados em todas as cenas.
 * A ideia é dar VARIEDADE (blur-in, sheen, float orgânico, count-up)
 * em vez de repetir o mesmo fade+slide em tudo.
 */

// Spring padrão atrelado a um delay
export const sp = (
  frame: number,
  fps: number,
  delay: number,
  config: { damping: number; stiffness: number; mass: number }
) => spring({ frame: frame - delay, fps, config, from: 0, to: 1 });

/**
 * Revelação "blur-in": elemento entra desfocado, subindo e ganhando opacidade.
 * Retorna um objeto de estilo pronto para espalhar (...).
 */
export const blurIn = (
  s: number,
  { y = 40, blur = 14, scaleFrom = 1 }: { y?: number; blur?: number; scaleFrom?: number } = {}
): React.CSSProperties => ({
  opacity: Math.min(1, s * 1.4),
  filter: `blur(${(1 - s) * blur}px)`,
  transform: `translateY(${(1 - s) * y}px) scale(${scaleFrom + (1 - scaleFrom) * s})`,
});

/** Brilho/sheen que varre horizontalmente (para texto e botões). Retorna posição % 0→100. */
export const sheen = (frame: number, period = 150, start = 0) => {
  const t = ((frame - start) % period) / period;
  return interpolate(t, [0, 1], [-30, 130]);
};

/** Float orgânico contínuo (combina dois senos para não parecer robótico). */
export const float = (frame: number, amp = 8, speed = 0.025, phase = 0) =>
  Math.sin(frame * speed + phase) * amp + Math.sin(frame * speed * 0.5 + phase) * amp * 0.35;

/** Pulso suave 0.94 → 1 (para glows que "respiram"). */
export const pulse = (frame: number, speed = 0.06, amp = 0.06) =>
  1 - amp + Math.sin(frame * speed) * amp;

/**
 * Count-up de número: interpola um alvo com easing outExpo.
 * value pode terminar com sufixo (+, ★, %, k) que é preservado.
 */
export const countUp = (
  frame: number,
  start: number,
  dur: number,
  target: number,
  decimals = 0
) => {
  const t = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.outExpo,
  });
  return (target * t).toFixed(decimals);
};

// Sombras/glows padronizados
export const glow = {
  soft:   (color: string, p = 1) => `0 0 ${60 * p}px ${color}`,
  strong: (color: string, p = 1) => `0 0 ${40 * p}px ${color}, 0 0 ${90 * p}px ${color}`,
};
