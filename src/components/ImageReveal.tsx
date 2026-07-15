import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { springs } from "../utils/easings";

interface Props {
  src: string;            // nome do arquivo em public/images
  startFrame?: number;
  width: number;
  height: number;
  borderRadius?: number;
  /** Direção do zoom Ken Burns */
  kenBurns?: "in" | "out" | "panLeft" | "panRight";
  duration?: number;      // duração total para o Ken Burns
  style?: React.CSSProperties;
  overlay?: string;       // cor de overlay (ex: gradiente)
  glassFrame?: boolean;   // borda de vidro + glow (para fundos escuros)
  tint?: string;          // cor do glow do frame
}

/**
 * Imagem com revelação por spring + efeito Ken Burns (zoom/pan lento e contínuo),
 * a técnica clássica de motion design para dar vida a fotos estáticas.
 */
export const ImageReveal: React.FC<Props> = ({
  src,
  startFrame = 0,
  width,
  height,
  borderRadius = 28,
  kenBurns = "in",
  duration = 300,
  style = {},
  overlay,
  glassFrame = false,
  tint = "#8B5CF6",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({ frame: frame - startFrame, fps, config: springs.heavy, from: 0, to: 1 });

  const t = interpolate(frame - startFrame, [0, duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  let scale = 1, tx = 0, ty = 0;
  switch (kenBurns) {
    case "in":       scale = 1.0 + t * 0.18; break;
    case "out":      scale = 1.18 - t * 0.18; break;
    case "panLeft":  scale = 1.15; tx = t * -40; break;
    case "panRight": scale = 1.15; tx = t * 40; break;
  }

  // Clip de revelação: a imagem aparece com leve crescimento
  const revealScale = 0.9 + reveal * 0.1;

  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        overflow: "hidden",
        position: "relative",
        opacity: Math.min(1, reveal * 1.6),
        transform: `scale(${revealScale})`,
        boxShadow: glassFrame
          ? `0 40px 90px rgba(0,0,0,0.55), 0 0 60px ${tint}33, inset 0 0 0 1px rgba(255,255,255,0.18)`
          : "0 30px 80px rgba(10,10,26,0.25)",
        ...style,
      }}
    >
      <Img
        src={staticFile(`images/${src}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${tx}px) translateY(${ty}px)`,
        }}
      />
      {overlay && (
        <div style={{ position: "absolute", inset: 0, background: overlay }} />
      )}
    </div>
  );
};
