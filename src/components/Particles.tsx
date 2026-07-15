import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";
import { noise2D } from "@remotion/noise";

interface Props {
  count?: number;
  color?: string;
  opacity?: number;
  speed?: number;
}

/** Partículas discretas flutuando (poeira luminosa) — textura premium sutil. */
export const Particles: React.FC<Props> = ({ count = 28, color = "#9DB4FF", opacity = 0.5, speed = 0.006 }) => {
  const frame = useCurrentFrame();
  const W = 1080;
  const H = 1920;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, i) => {
        const baseX = ((i * 137.5) % 100) / 100;
        const baseY = ((i * 53.3) % 100) / 100;
        const dx = noise2D(i + 1, frame * speed, 0) * 80;
        const dy = noise2D(i + 50, 0, frame * speed) * 80 - (frame * 0.15) % H;
        const size = 2 + (i % 4);
        const tw = 0.4 + (noise2D(i + 9, frame * 0.03, 0) + 1) / 2 * 0.6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: baseX * W + dx,
              top: ((baseY * H + dy) % H + H) % H,
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: opacity * tw,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
