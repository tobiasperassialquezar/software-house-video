import React from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill, spring, interpolate, Easing } from "remotion";
import { Background } from "../components/Background";
import { Glass } from "../components/Glass";
import { Particles } from "../components/Particles";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { springs } from "../utils/easings";
import { blurIn, glow } from "../utils/motion";

const RAIL_X = 150;
const Y0 = 470;
const GAP = 290;
const CARD_X = 230;
const CARD_W = 760;

const STAGES = [
  { kicker: "01 · Ideia",  tint: "#64748B" },
  { kicker: "02 · Design", tint: "#8B5CF6" },
  { kicker: "03 · Código", tint: "#22D3EE" },
  { kicker: "04 · No ar",  tint: "#10B981" },
];

const Wireframe: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ width: 120, height: 18, borderRadius: 5, background: "#3a3a46" }} />
    <div style={{ width: "100%", height: 12, borderRadius: 4, background: "#2c2c36" }} />
    <div style={{ width: "70%", height: 12, borderRadius: 4, background: "#2c2c36" }} />
    <div style={{ width: 130, height: 34, borderRadius: 8, background: "#3a3a46", marginTop: 4 }} />
  </div>
);

const Design: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ width: 150, height: 20, borderRadius: 6, background: C.grad.text }} />
    <div style={{ width: "100%", height: 12, borderRadius: 4, background: "rgba(255,255,255,0.25)" }} />
    <div style={{ width: "70%", height: 12, borderRadius: 4, background: "rgba(255,255,255,0.18)" }} />
    <div style={{ width: 150, height: 38, borderRadius: 10, background: C.grad.blue, marginTop: 4, boxShadow: glow.soft("rgba(139,92,246,0.5)", 0.5) }} />
  </div>
);

const Code: React.FC = () => (
  <div style={{ fontFamily: "monospace", fontSize: 20, lineHeight: 1.6 }}>
    <div><span style={{ color: "#C792EA" }}>export const</span> <span style={{ color: "#82AAFF" }}>App</span> <span style={{ color: "#89DDFF" }}>=</span> () <span style={{ color: "#89DDFF" }}>=&gt;</span> {"{"}</div>
    <div style={{ paddingLeft: 24 }}><span style={{ color: "#C792EA" }}>return</span> <span style={{ color: "#89DDFF" }}>&lt;</span><span style={{ color: "#F07178" }}>Dashboard</span> <span style={{ color: "#FFCB6B" }}>live</span><span style={{ color: "#89DDFF" }}>/&gt;</span></div>
    <div>{"}"}</div>
  </div>
);

const Live: React.FC<{ frame: number }> = ({ frame }) => {
  const pts = [60, 52, 64, 48, 70, 58, 80, 92];
  const prog = interpolate(frame, [0, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${i * (CARD_W - 200) / (pts.length - 1)} ${100 - p}`).join(" ");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <svg width={CARD_W - 200} height={100} style={{ overflow: "visible" }}>
        <path d={d} fill="none" stroke="#10B981" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} style={{ filter: "drop-shadow(0 0 8px #10B981)" }} />
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#10B981", boxShadow: glow.strong("#10B981", 0.6) }} />
        <span style={{ fontSize: 22, fontWeight: 700, color: C.textHi }}>No ar</span>
      </div>
    </div>
  );
};

export const Scene3Process: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // linha luminosa cresce
  const railH = interpolate(frame, [30, 200], [0, GAP * 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  // pulso de luz viajando
  const pulseY = Y0 + interpolate((frame % 70) / 70, [0, 1], [0, GAP * 3]);
  const showPulse = frame > 40 && frame < 230;

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="cool">
        <Particles count={24} opacity={0.4} color="#7DE3FF" />

        {/* Header */}
        <div style={{ position: "absolute", top: 150, left: 80, right: 80 }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.2em", color: C.cyan, textTransform: "uppercase", marginBottom: 16 }}>Como trabalhamos</div>
          <h2 style={{ margin: 0, fontSize: 64, fontWeight: 900, letterSpacing: "-0.04em", color: C.textHi, lineHeight: 1.05 }}>
            Da ideia ao{" "}
            <span style={{ background: C.grad.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>sistema no ar</span>
          </h2>
        </div>

        {/* Trilho luminoso */}
        <div style={{ position: "absolute", left: RAIL_X, top: Y0, width: 3, height: railH, background: "linear-gradient(180deg, #22D3EE, #8B5CF6, #10B981)", borderRadius: 2, boxShadow: glow.soft("rgba(34,211,238,0.6)") }} />
        {showPulse && (
          <div style={{ position: "absolute", left: RAIL_X - 5, top: pulseY, width: 13, height: 13, borderRadius: "50%", background: "#fff", boxShadow: glow.strong("#22D3EE", 1) }} />
        )}

        {/* Estágios */}
        {STAGES.map((st, i) => {
          const delay = 30 + i * 42;
          const s = spring({ frame: frame - delay, fps, config: springs.heavy, from: 0, to: 1 });
          const nodeY = Y0 + i * GAP;
          return (
            <React.Fragment key={i}>
              {/* nó */}
              <div style={{ position: "absolute", left: RAIL_X - 11, top: nodeY - 11, width: 25, height: 25, borderRadius: "50%", background: C.ink2, border: `3px solid ${st.tint}`, boxShadow: s > 0.3 ? glow.strong(st.tint, 0.5) : "none", transform: `scale(${0.4 + s * 0.6})`, opacity: Math.min(1, s * 2) }} />
              {/* conector horizontal */}
              <div style={{ position: "absolute", left: RAIL_X, top: nodeY - 1.5, width: interpolate(s, [0, 1], [0, CARD_X - RAIL_X - 14]), height: 3, background: st.tint, opacity: 0.5 }} />
              {/* card */}
              <div style={{ position: "absolute", left: CARD_X, top: nodeY - 90, width: CARD_W, ...blurIn(s, { y: 0, blur: 6 }), transform: `translateX(${(1 - s) * 60}px)`, opacity: Math.min(1, s * 1.4) }}>
                <Glass tint={st.tint} radius={22} padding="26px 30px">
                  <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.12em", color: st.tint, textTransform: "uppercase", marginBottom: 16 }}>{st.kicker}</div>
                  {i === 0 && <Wireframe />}
                  {i === 1 && <Design />}
                  {i === 2 && <Code />}
                  {i === 3 && <Live frame={frame - delay} />}
                </Glass>
              </div>
            </React.Fragment>
          );
        })}

        <Caption from={20} to={290}>Nós transformamos ideias em soluções digitais.</Caption>
      </Background>
    </AbsoluteFill>
  );
};
