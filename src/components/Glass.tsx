import React from "react";
import { C } from "../utils/colors";

interface Props {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  radius?: number;
  /** cor de glow/tint da borda e do brilho interno */
  tint?: string;
  /** intensidade do brilho da borda superior (sheen) */
  glowOpacity?: number;
  padding?: string | number;
}

/**
 * Card de glassmorphism real: blur de fundo, borda com gradiente luminoso,
 * brilho ("specular highlight") no topo e glow interno tingido.
 */
export const Glass: React.FC<Props> = ({
  children,
  style = {},
  radius = 28,
  tint = "#8B5CF6",
  glowOpacity = 1,
  padding = 0,
}) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: radius,
        padding,
        background: `linear-gradient(160deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)`,
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: `0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 0 40px ${tint}1A`,
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Specular highlight no topo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "8%",
          right: "8%",
          height: 2,
          background: `linear-gradient(90deg, transparent, ${C.glassHi}, transparent)`,
          opacity: glowOpacity,
        }}
      />
      {/* Glow tingido no canto */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${tint}55 0%, transparent 70%)`,
          filter: "blur(20px)",
          opacity: glowOpacity * 0.9,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};
