import React from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate } from "remotion";
import { Mail, Globe, MessageCircle } from "lucide-react";
import { Background } from "../components/Background";
import { Particles } from "../components/Particles";
import { LogoMark } from "../components/LogoMark";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { springs } from "../utils/easings";
import { sp, blurIn, pulse, sheen, glow } from "../utils/motion";

const SERVICES = ["Web", "Apps", "Automação", "IA", "Software sob medida"];
const CONTACTS = [
  { icon: Mail,          label: "Email",    value: "contato.archtexus@gmail.com", tint: "#3B82F6" },
  { icon: Globe,         label: "Site",     value: "www.archtexus.com.br",        tint: "#8B5CF6" },
  { icon: MessageCircle, label: "WhatsApp", value: "(15) 99271-7403",             tint: "#25D366" },
];

export const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoS = sp(frame, fps, 4, springs.overshoot);
  const nameS = sp(frame, fps, 18, springs.heavy);
  const sloganS = sp(frame, fps, 70, springs.gentle);
  const ctaS = sp(frame, fps, 96, springs.overshoot);
  const p = pulse(frame, 0.07, 0.05);
  const sheenX = sheen(frame, 90, 96);

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="violet" intensity={1.15}>
        <Particles count={30} opacity={0.5} />

        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 70px", textAlign: "center" }}>
          {/* Logo */}
          <div style={{ position: "relative", marginBottom: 26, ...blurIn(logoS, { y: 0, blur: 8, scaleFrom: 0.5 }) }}>
            <div style={{ position: "absolute", inset: -26, borderRadius: 42, background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)", filter: "blur(24px)", transform: `scale(${p})` }} />
            <div style={{ position: "relative", filter: "drop-shadow(0 12px 30px rgba(59,130,246,0.4))" }}>
              <LogoMark size={120} />
            </div>
          </div>

          <h1 style={{ margin: 0, fontSize: 96, fontWeight: 900, letterSpacing: "-0.045em", color: C.textHi, lineHeight: 1, marginBottom: 30, ...blurIn(nameS, { y: 40 }) }}>
            ARCHTEXUS
          </h1>

          {/* Serviços em cascata */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", maxWidth: 820, marginBottom: 46 }}>
            {SERVICES.map((s, i) => {
              const cs = sp(frame, fps, 30 + i * 9, springs.snappy);
              return (
                <div key={s} style={{
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)",
                  backdropFilter: "blur(14px)", borderRadius: 100, padding: "12px 26px",
                  fontSize: 28, fontWeight: 700, color: C.textHi,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)",
                  opacity: Math.min(1, cs * 1.4), transform: `translateY(${(1 - cs) * 24}px) scale(${0.8 + cs * 0.2})`,
                }}>{s}</div>
              );
            })}
          </div>

          {/* Slogan */}
          <div style={{ fontSize: 40, fontWeight: 700, color: C.textHi, lineHeight: 1.3, marginBottom: 44, ...blurIn(sloganS, { y: 26, blur: 6 }) }}>
            Vamos construir isso{" "}
            <span style={{ background: C.grad.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>juntos.</span>
          </div>

          {/* Contatos */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 720, ...blurIn(ctaS, { y: 30, blur: 6 }) }}>
            {CONTACTS.map((c, i) => {
              const cs = sp(frame, fps, 100 + i * 10, springs.snappy);
              const Icon = c.icon;
              const isWhats = c.label === "WhatsApp";
              return (
                <div key={c.label} style={{
                  position: "relative", display: "flex", alignItems: "center", gap: 22,
                  background: isWhats ? "rgba(37,211,102,0.12)" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${isWhats ? "rgba(37,211,102,0.4)" : "rgba(255,255,255,0.12)"}`,
                  backdropFilter: "blur(16px)", borderRadius: 20, padding: "20px 28px", overflow: "hidden",
                  boxShadow: isWhats ? `${glow.soft("rgba(37,211,102,0.4)", 0.6)}, inset 0 1px 0 rgba(255,255,255,0.18)` : "inset 0 1px 0 rgba(255,255,255,0.18)",
                  opacity: Math.min(1, cs * 1.4), transform: `translateX(${(1 - cs) * (i % 2 === 0 ? -50 : 50)}px)`,
                }}>
                  <div style={{ width: 54, height: 54, borderRadius: 15, background: `${c.tint}22`, border: `1px solid ${c.tint}55`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow.soft(c.tint, 0.35) }}>
                    <Icon size={28} color={c.tint} />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 19, fontWeight: 600, color: C.textLow, marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: C.textHi }}>{c.value}</div>
                  </div>
                  {isWhats && <span style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, transparent ${sheenX - 14}%, rgba(255,255,255,0.25) ${sheenX}%, transparent ${sheenX + 14}%)` }} />}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>

        <Caption from={6} to={64}>Uma solução que transforma o seu negócio.</Caption>
      </Background>
    </AbsoluteFill>
  );
};
