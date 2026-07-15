import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { springs } from "../utils/easings";

interface Props {
  children: string;
  startFrame: number;
  style?: React.CSSProperties;
  mode?: "word" | "char" | "line";
  stagger?: number;
  springConfig?: typeof springs.snappy;
  direction?: "up" | "down" | "left" | "right" | "scale" | "pop";
  gradient?: string;
}

export const AnimatedText: React.FC<Props> = ({
  children,
  startFrame,
  style = {},
  mode = "word",
  stagger = 4,
  springConfig = springs.snappy,
  direction = "up",
  gradient,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gradStyle: React.CSSProperties = gradient
    ? { background: gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }
    : {};

  const getTransform = (s: number) => {
    switch (direction) {
      case "up":    return `translateY(${(1 - s) * 70}px)`;
      case "down":  return `translateY(${-(1 - s) * 70}px)`;
      case "left":  return `translateX(${(1 - s) * 100}px)`;
      case "right": return `translateX(${-(1 - s) * 100}px)`;
      case "scale": return `scale(${0.3 + s * 0.7}) translateY(${(1 - s) * 40}px)`;
      case "pop":   return `scale(${0.6 + s * 0.4}) translateY(${(1 - s) * 20}px)`;
    }
  };

  if (mode === "line") {
    const s = spring({ frame: frame - startFrame, fps, config: springConfig, from: 0, to: 1 });
    return (
      <div style={{ ...style, ...gradStyle, opacity: Math.min(1, s * 1.8), transform: getTransform(s) }}>
        {children}
      </div>
    );
  }

  const tokens = mode === "word" ? children.split(" ") : children.split("");

  return (
    <div style={{ ...style, display: "flex", flexWrap: "wrap", gap: mode === "word" ? "0.22em" : "0" }}>
      {tokens.map((token, i) => {
        const s = spring({ frame: frame - startFrame - i * stagger, fps, config: springConfig, from: 0, to: 1 });
        return (
          <span key={i} style={{ display: "inline-block", ...gradStyle, opacity: Math.min(1, s * 1.8), transform: getTransform(s) }}>
            {token}
          </span>
        );
      })}
    </div>
  );
};
