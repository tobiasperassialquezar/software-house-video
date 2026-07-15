import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";
import { noise2D } from "@remotion/noise";
import { C } from "../utils/colors";

interface Orb {
  hue: string;
  size: number;
  x: number; // 0..1 centro base
  y: number;
  drift: number; // amplitude do movimento em px
  seed: number;
  opacity: number;
}

interface Props {
  /** Paleta de orbes — permite tingir cada cena mantendo a mesma linguagem */
  variant?: "blue" | "violet" | "warm" | "cool" | "green";
  /** Intensidade geral dos glows */
  intensity?: number;
  children?: React.ReactNode;
}

const PALETTES: Record<string, Orb[]> = {
  blue: [
    { hue: "#3B82F6", size: 900, x: 0.18, y: 0.20, drift: 120, seed: 1, opacity: 0.55 },
    { hue: "#8B5CF6", size: 820, x: 0.85, y: 0.40, drift: 140, seed: 2, opacity: 0.50 },
    { hue: "#22D3EE", size: 560, x: 0.30, y: 0.85, drift: 100, seed: 3, opacity: 0.35 },
    { hue: "#EC4899", size: 520, x: 0.78, y: 0.92, drift: 110, seed: 4, opacity: 0.30 },
  ],
  violet: [
    { hue: "#8B5CF6", size: 920, x: 0.22, y: 0.25, drift: 130, seed: 5, opacity: 0.55 },
    { hue: "#EC4899", size: 760, x: 0.82, y: 0.30, drift: 120, seed: 6, opacity: 0.45 },
    { hue: "#3B82F6", size: 640, x: 0.50, y: 0.88, drift: 110, seed: 7, opacity: 0.40 },
  ],
  warm: [
    { hue: "#F59E0B", size: 820, x: 0.20, y: 0.22, drift: 120, seed: 8, opacity: 0.45 },
    { hue: "#EC4899", size: 880, x: 0.82, y: 0.42, drift: 130, seed: 9, opacity: 0.48 },
    { hue: "#8B5CF6", size: 600, x: 0.45, y: 0.90, drift: 100, seed: 10, opacity: 0.35 },
  ],
  cool: [
    { hue: "#22D3EE", size: 880, x: 0.20, y: 0.28, drift: 130, seed: 11, opacity: 0.50 },
    { hue: "#3B82F6", size: 820, x: 0.84, y: 0.35, drift: 120, seed: 12, opacity: 0.50 },
    { hue: "#10B981", size: 560, x: 0.40, y: 0.90, drift: 100, seed: 13, opacity: 0.32 },
  ],
  green: [
    { hue: "#10B981", size: 900, x: 0.22, y: 0.26, drift: 130, seed: 14, opacity: 0.48 },
    { hue: "#22D3EE", size: 820, x: 0.82, y: 0.40, drift: 120, seed: 15, opacity: 0.48 },
    { hue: "#3B82F6", size: 560, x: 0.45, y: 0.90, drift: 100, seed: 16, opacity: 0.32 },
  ],
};

export const Background: React.FC<Props> = ({
  variant = "blue",
  intensity = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  const orbs = PALETTES[variant];
  const W = 1080;
  const H = 1920;
  const t = frame * 0.012;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 120% 80% at 50% 0%, ${C.ink3} 0%, ${C.ink2} 45%, ${C.ink} 100%)`, overflow: "hidden" }}>
      {/* Orbes de luz que derivam organicamente (aurora / mesh gradient) */}
      {orbs.map((o, i) => {
        const dx = noise2D(o.seed, t, 0) * o.drift;
        const dy = noise2D(o.seed + 99, 0, t) * o.drift;
        const breathe = 1 + noise2D(o.seed + 7, t * 0.6, 0) * 0.08;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: o.x * W - o.size / 2 + dx,
              top: o.y * H - o.size / 2 + dy,
              width: o.size,
              height: o.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${o.hue} 0%, transparent 68%)`,
              opacity: o.opacity * intensity,
              filter: "blur(70px)",
              transform: `scale(${breathe})`,
              mixBlendMode: "screen",
            }}
          />
        );
      })}

      {/* Brilho central sutil para dar foco ao conteúdo */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(255,255,255,0.05) 0%, transparent 60%)" }} />

      {/* Grão de filme (premium, barato de renderizar) */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
        <filter id="grainFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainFilter)" />
      </svg>

      {/* Vinheta para fechar as bordas */}
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 300px 80px rgba(0,0,0,0.55)", pointerEvents: "none" }} />

      {children}
    </AbsoluteFill>
  );
};
