import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";

interface Props {
  children: React.ReactNode;
  from: number;        // frame em que aparece
  to: number;          // frame em que some
  position?: "bottom" | "top";
  size?: number;
}

/**
 * Legenda de narração — anúncios de tráfego pago tocam MUTADOS por padrão,
 * então a fala precisa estar na tela. Estilo discreto/elegante (Apple-like).
 */
export const Caption: React.FC<Props> = ({ children, from, to, position = "bottom", size = 34 }) => {
  const frame = useCurrentFrame();
  const op = interpolate(
    frame,
    [from, from + 14, to - 14, to],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) }
  );
  const y = interpolate(frame, [from, from + 18], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [position]: 130,
        textAlign: "center",
        padding: "0 90px",
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 500,
        lineHeight: 1.4,
        color: C.textMid,
        opacity: op,
        transform: `translateY(${position === "bottom" ? y : -y}px)`,
      }}
    >
      {children}
    </div>
  );
};
