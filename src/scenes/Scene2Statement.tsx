import React from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate, Easing } from "remotion";
import { Background } from "../components/Background";
import { Glass } from "../components/Glass";
import { Particles } from "../components/Particles";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { springs } from "../utils/easings";
import { sp, blurIn, glow } from "../utils/motion";

export const Scene2Statement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frase central: aparece, segura, dissolve
  const phraseOp = interpolate(frame, [10, 30, 78, 104], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) });
  const phraseBlur = interpolate(frame, [10, 30, 78, 104], [14, 0, 0, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phraseY = interpolate(frame, [78, 104], [0, -40], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });

  // Preto inicial some, revelando a aurora
  const black = interpolate(frame, [55, 120], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Interface "nascendo"
  const panel = sp(frame, fps, 104, springs.gentle);
  const chart = interpolate(frame, [130, 200], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  const bars = [38, 52, 46, 64, 58, 78, 92];

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="blue">
        <Particles count={26} opacity={0.45} />

        {/* Interface limpa nascendo */}
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ ...blurIn(panel, { y: 60, blur: 10, scaleFrom: 0.9 }), width: 820 }}>
            <Glass tint="#3B82F6" radius={32} padding="40px 44px">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
                <div>
                  <div style={{ fontSize: 22, color: C.textLow, fontWeight: 600, marginBottom: 6 }}>Receita recorrente</div>
                  <div style={{ fontSize: 56, color: C.textHi, fontWeight: 900, letterSpacing: "-0.03em" }}>R$ {Math.round(248 * chart)}k</div>
                </div>
                <div style={{ fontSize: 26, fontWeight: 800, color: C.emerald, background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 100, padding: "8px 18px" }}>
                  ↑ {Math.round(34 * chart)}%
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 220 }}>
                {bars.map((h, i) => {
                  const bh = interpolate(chart, [i / bars.length * 0.6, i / bars.length * 0.6 + 0.4], [0, h], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                  return (
                    <div key={i} style={{ flex: 1, height: `${bh}%`, borderRadius: "8px 8px 0 0", background: i === bars.length - 1 ? C.grad.cta : "linear-gradient(180deg, rgba(59,130,246,0.55), rgba(59,130,246,0.12))", boxShadow: i === bars.length - 1 ? glow.soft("rgba(139,92,246,0.6)") : "none" }} />
                  );
                })}
              </div>
            </Glass>
          </div>
        </AbsoluteFill>

      </Background>

      {/* Preto inicial (cobre a interface até ela "nascer") */}
      <AbsoluteFill style={{ background: "#000", opacity: black, pointerEvents: "none" }} />

      {/* Frase central que dissolve — ACIMA do preto, visível no escuro */}
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 90px" }}>
        <h1 style={{ margin: 0, fontSize: 76, fontWeight: 800, textAlign: "center", letterSpacing: "-0.035em", lineHeight: 1.15, color: C.textHi, opacity: phraseOp, filter: `blur(${phraseBlur}px)`, transform: `translateY(${phraseY}px)` }}>
          Crescimento exige{" "}
          <span style={{ background: C.grad.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>tecnologia.</span>
        </h1>
      </AbsoluteFill>

      <Caption from={120} to={236}>Sua empresa poderia estar crescendo.</Caption>
    </AbsoluteFill>
  );
};
