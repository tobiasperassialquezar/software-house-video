import React from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate, Easing } from "remotion";
import { Background } from "../components/Background";
import { Particles } from "../components/Particles";
import { PhoneMockup } from "../components/PhoneMockup";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { springs } from "../utils/easings";
import { sp, blurIn, float, glow } from "../utils/motion";

// Cena dos celulares — MANTIDA (beauty shot do produto) com push-in de câmera.
export const Scene6Phones: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t1 = sp(frame, fps, 8, springs.heavy);
  const labelS = sp(frame, fps, 70, springs.snappy);
  // câmera empurra devagar (push-in cinematográfico)
  const push = interpolate(frame, [0, 240], [0.92, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) });

  const phones = [
    { content: "dashboard" as const, w: 250, rot: -8, baseY: 50, glow: "#3B82F6", phase: 0 },
    { content: "chat" as const,      w: 304, rot: 0,  baseY: 0,  glow: "#8B5CF6", phase: 1.2 },
    { content: "ecommerce" as const, w: 250, rot: 8,  baseY: 70, glow: "#22D3EE", phase: 2.4 },
  ];

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="blue">
        <Particles count={22} opacity={0.4} />

        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${push})` }}>
          <div style={{ paddingBottom: 80, textAlign: "center", ...blurIn(t1, { y: -30, blur: 6 }) }}>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.22em", color: C.cyan, textTransform: "uppercase", marginBottom: 18 }}>
              Produtos reais
            </div>
            <h2 style={{ margin: 0, fontSize: 70, fontWeight: 900, letterSpacing: "-0.04em", color: C.textHi, lineHeight: 1.04 }}>
              Mais do que{" "}
              <span style={{ background: C.grad.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", filter: "drop-shadow(0 0 30px rgba(59,130,246,0.45))" }}>software</span>
            </h2>
          </div>

          <div style={{ display: "flex", gap: 34, alignItems: "flex-end", justifyContent: "center" }}>
            {phones.map((p, i) => {
              const fl = float(frame, 14, 0.02, p.phase);
              return (
                <div key={i} style={{ position: "relative", transform: `translateY(${p.baseY + fl}px)` }}>
                  <div style={{ position: "absolute", inset: "10% 0% 0% 0%", borderRadius: 60, background: `radial-gradient(circle, ${p.glow}55 0%, transparent 70%)`, filter: "blur(50px)", zIndex: -1 }} />
                  <PhoneMockup startFrame={20 + i * 16} width={p.w} content={p.content} rotate={p.rot} />
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 22, marginTop: 64, ...blurIn(labelS, { y: 30, blur: 6 }) }}>
            {[["Dashboard", C.blue], ["Chat com IA", C.purple], ["E-commerce", C.cyan]].map(([label, color]) => (
              <div key={label as string} style={{
                background: "rgba(255,255,255,0.08)", border: `1px solid ${color}55`,
                backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
                borderRadius: 100, padding: "16px 30px", fontSize: 26, fontWeight: 700, color: C.textHi,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.25), ${glow.soft(color as string, 0.4)}`,
              }}>
                {label}
              </div>
            ))}
          </div>
        </AbsoluteFill>

        <Caption from={10} to={235}>Sua ideia merece mais do que um software.</Caption>
      </Background>
    </AbsoluteFill>
  );
};
