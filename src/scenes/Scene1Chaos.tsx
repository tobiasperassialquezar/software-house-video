import React from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill, spring, interpolate, Easing } from "remotion";
import { noise2D } from "@remotion/noise";
import { AlertTriangle, AlertCircle } from "lucide-react";
import { Caption } from "../components/Caption";
import { FONT } from "../utils/fonts";
import { springs } from "../utils/easings";

// ── Janela "legada" genérica ──────────────────────────────────────────────────
const TitleBar: React.FC<{ title: string; danger?: boolean }> = ({ title, danger }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", background: danger ? "#3a1414" : "#2a2a32", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
    <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
    <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
    <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
    <span style={{ marginLeft: 8, fontSize: 16, color: danger ? "#ff8a8a" : "#9a9aa8", fontWeight: 600 }}>{title}</span>
  </div>
);

const Spreadsheet: React.FC = () => (
  <div style={{ padding: 0, background: "#1c1c22", height: "100%" }}>
    {Array.from({ length: 6 }).map((_, r) => (
      <div key={r} style={{ display: "grid", gridTemplateColumns: "40px 1fr 1fr 1fr", borderBottom: "1px solid #2c2c34" }}>
        {Array.from({ length: 4 }).map((_, c) => (
          <div key={c} style={{ borderRight: "1px solid #2c2c34", padding: "7px 8px", fontSize: 13, color: c === 0 ? "#6a6a78" : "#b8b8c4", fontVariantNumeric: "tabular-nums" }}>
            {c === 0 ? r + 1 : (r === 0 ? ["Item", "Qtd", "Total"][c - 1] : `${(r * 7 + c * 31) % 900}`)}
          </div>
        ))}
      </div>
    ))}
  </div>
);

const EmailList: React.FC = () => (
  <div style={{ background: "#1c1c22", height: "100%" }}>
    {["Re: Cobrança em atraso", "Fwd: Planilha v7 FINAL", "URGENTE: pedido travado", "Relatório manual mês"].map((t, i) => (
      <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "11px 12px", borderBottom: "1px solid #2c2c34" }}>
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: i < 2 ? "#5b8cff" : "#3a3a44", flexShrink: 0 }} />
        <span style={{ fontSize: 14, color: "#c0c0cc", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</span>
      </div>
    ))}
  </div>
);

const Loading: React.FC<{ frame: number }> = ({ frame }) => {
  const x = (frame * 4) % 140;
  return (
    <div style={{ background: "#1c1c22", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 18, gap: 12 }}>
      <div style={{ fontSize: 15, color: "#9a9aa8" }}>Processando…</div>
      <div style={{ height: 10, borderRadius: 5, background: "#2c2c34", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: x - 60, width: 60, top: 0, bottom: 0, background: "linear-gradient(90deg,transparent,#5b8cff,transparent)" }} />
      </div>
      <div style={{ height: 10, borderRadius: 5, background: "#2c2c34", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: ((frame * 3) % 140) - 60, width: 60, top: 0, bottom: 0, background: "linear-gradient(90deg,transparent,#7a7a88,transparent)" }} />
      </div>
    </div>
  );
};

const AlertBox: React.FC<{ frame: number }> = ({ frame }) => {
  const blink = Math.sin(frame * 0.5) > 0 ? 1 : 0.4;
  return (
    <div style={{ background: "#2a1414", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 14 }}>
      <div style={{ opacity: blink, display: "flex" }}><AlertTriangle size={40} color="#ff8a8a" strokeWidth={2.5} /></div>
      <div style={{ fontSize: 17, color: "#ff8a8a", fontWeight: 800 }}>Erro de sincronização</div>
      <div style={{ fontSize: 13, color: "#c89a9a", textAlign: "center" }}>Os dados não foram salvos.</div>
    </div>
  );
};

interface Win {
  x: number; y: number; w: number; h: number; rot: number; delay: number;
  title: string; type: "sheet" | "email" | "loading" | "alert"; danger?: boolean;
}

const WINDOWS: Win[] = [
  { x: 70,  y: 250,  w: 440, h: 300, rot: -4, delay: 8,   title: "controle.xlsx",   type: "sheet" },
  { x: 560, y: 360,  w: 440, h: 280, rot: 3,  delay: 22,  title: "Caixa de entrada", type: "email" },
  { x: 120, y: 620,  w: 420, h: 200, rot: 2,  delay: 38,  title: "Importando…",      type: "loading" },
  { x: 540, y: 700,  w: 420, h: 320, rot: -3, delay: 54,  title: "estoque_v7.xlsx",  type: "sheet" },
  { x: 90,  y: 900,  w: 400, h: 230, rot: 4,  delay: 72,  title: "Sistema",          type: "alert", danger: true },
  { x: 520, y: 1080, w: 460, h: 300, rot: -2, delay: 90,  title: "financeiro.xlsx",  type: "sheet" },
  { x: 140, y: 1200, w: 420, h: 260, rot: 3,  delay: 108, title: "Pedidos",          type: "email" },
  { x: 560, y: 1440, w: 430, h: 210, rot: -4, delay: 124, title: "Backup…",          type: "loading" },
  { x: 110, y: 1520, w: 410, h: 220, rot: 2,  delay: 138, title: "Falha",            type: "alert", danger: true },
];

export const Scene1Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tremor global crescente + glitch + fade
  const shakeAmt = interpolate(frame, [140, 205], [0, 22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shakeX = noise2D(7, frame * 0.9, 0) * shakeAmt;
  const shakeY = noise2D(99, 0, frame * 0.9) * shakeAmt;
  const glitch = frame > 195 && frame < 216 ? (noise2D(3, frame, 0) * 18) : 0;
  const freeze = frame > 206;
  const fadeBlack = interpolate(frame, [210, 240], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });

  return (
    <AbsoluteFill style={{ background: "#050507", fontFamily: FONT, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${shakeX + glitch}px, ${shakeY}px)` }}>
        {WINDOWS.map((win, i) => {
          const ff = freeze ? 206 : frame;
          const s = spring({ frame: ff - win.delay, fps, config: springs.snappy, from: 0, to: 1 });
          if (frame < win.delay) return null;
          const jit = freeze ? 0 : noise2D(i + 20, frame * 0.05, 0) * 4;
          return (
            <div key={i} style={{
              position: "absolute", left: win.x, top: win.y, width: win.w, height: win.h,
              transform: `rotate(${win.rot}deg) translateY(${(1 - s) * 50 + jit}px) scale(${0.85 + s * 0.15})`,
              opacity: Math.min(1, s * 1.6),
              background: "#1c1c22", borderRadius: 12, overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: `0 24px 60px rgba(0,0,0,0.7)`, zIndex: i,
            }}>
              <TitleBar title={win.title} danger={win.danger} />
              <div style={{ height: "calc(100% - 38px)" }}>
                {win.type === "sheet" && <Spreadsheet />}
                {win.type === "email" && <EmailList />}
                {win.type === "loading" && <Loading frame={frame} />}
                {win.type === "alert" && <AlertBox frame={frame} />}
              </div>
            </div>
          );
        })}

        {/* Toasts de notificação deslizando */}
        {[150, 168, 184].map((t, i) => {
          const local = frame - t;
          if (local < 0 || freeze) return null;
          const sx = interpolate(local, [0, 8], [400, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          return (
            <div key={i} style={{ position: "absolute", right: 50, top: 150 + i * 90, transform: `translateX(${sx}px)`, background: "#2a1414", border: "1px solid #ff5f5733", borderRadius: 12, padding: "12px 18px", display: "flex", gap: 10, alignItems: "center", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>
              <AlertCircle size={22} color="#ff5f57" strokeWidth={2.5} />
              <span style={{ fontSize: 18, color: "#ffb0b0", fontWeight: 700 }}>Novo alerta</span>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* RGB glitch slices */}
      {glitch !== 0 && (
        <>
          <AbsoluteFill style={{ background: "#ff003c", mixBlendMode: "screen", opacity: 0.12, transform: `translateX(${glitch}px)` }} />
          <AbsoluteFill style={{ background: "#00e5ff", mixBlendMode: "screen", opacity: 0.12, transform: `translateX(${-glitch}px)` }} />
        </>
      )}

      <Caption from={14} to={205}>Enquanto você perde tempo com processos…</Caption>

      {/* Fade para preto */}
      <AbsoluteFill style={{ background: "#000", opacity: fadeBlack }} />
    </AbsoluteFill>
  );
};
