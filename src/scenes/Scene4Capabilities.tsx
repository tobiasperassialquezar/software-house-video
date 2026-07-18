import React from "react";
import { useCurrentFrame, AbsoluteFill, interpolate, Easing } from "remotion";
import { BarChart3, Smartphone, ShoppingCart, Bot, Webhook, Database, Footprints, Watch, Headphones, Backpack, Hand } from "lucide-react";
import { Background } from "../components/Background";
import { Glass } from "../components/Glass";
import { Particles } from "../components/Particles";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { glow } from "../utils/motion";

const STATION = 840; // distância entre painéis
const CARD_W = 760;
const CARD_H = 900;

// posição da "câmera" (índice fracionário) com paradas e movimentos rápidos
const camKeys = [0, 38, 48, 86, 96, 134, 144, 182, 192, 230, 240, 290];
const camPos  = [0, 0,  1,  1,  2,  2,   3,   3,   4,   4,   5,   5];

const Chip: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span style={{ fontSize: 18, fontWeight: 700, color, background: `${color}1A`, border: `1px solid ${color}44`, borderRadius: 100, padding: "6px 14px" }}>{children}</span>
);

const PanelHead: React.FC<{ icon: React.ElementType; title: string; badges: [string, string][]; tint: string }> = ({ icon: Icon, title, badges, tint }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 28 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ width: 64, height: 64, borderRadius: 18, background: `${tint}1A`, border: `1px solid ${tint}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={34} color={tint} strokeWidth={2.2} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>{badges.map(([t, c]) => <Chip key={t} color={c}>{t}</Chip>)}</div>
    </div>
    <div style={{ fontSize: 46, fontWeight: 900, color: C.textHi, letterSpacing: "-0.03em" }}>{title}</div>
  </div>
);

// ── Mini UIs ──────────────────────────────────────────────────────────────────
const UIDashboard: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {[["Receita", "R$ 482k", C.blue], ["Usuários", "12.4k", C.emerald]].map(([l, v, c]) => (
        <div key={l} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "18px 22px" }}>
          <div style={{ fontSize: 18, color: C.textLow }}>{l}</div>
          <div style={{ fontSize: 38, fontWeight: 900, color: c as string }}>{v}</div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 260, background: "rgba(255,255,255,0.04)", borderRadius: 16, padding: 22 }}>
      {[40, 58, 50, 72, 64, 86, 78, 96].map((h, i) => (
        <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "6px 6px 0 0", background: i > 5 ? C.grad.cta : "rgba(59,130,246,0.45)" }} />
      ))}
    </div>
  </div>
);

const UIApp: React.FC = () => (
  <div style={{ display: "flex", justifyContent: "center" }}>
    <div style={{ width: 300, height: 560, borderRadius: 36, background: "#0d0f24", border: "2px solid rgba(255,255,255,0.12)", padding: 18, boxShadow: glow.soft("rgba(139,92,246,0.4)") }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.textHi, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>Olá, Ana <Hand size={22} color="#F59E0B" /></div>
      {[["Saldo", "R$ 8.240", C.grad.cool], ["Investido", "R$ 3.110", C.grad.green]].map(([l, v, g]) => (
        <div key={l} style={{ background: g as string, borderRadius: 18, padding: "18px 20px", marginBottom: 12 }}>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.85)" }}>{l}</div>
          <div style={{ fontSize: 30, fontWeight: 900, color: "#fff" }}>{v}</div>
        </div>
      ))}
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        {["Enviar", "Pagar", "Pix"].map((b) => <div key={b} style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "12px 0", fontSize: 16, color: C.textHi, fontWeight: 700 }}>{b}</div>)}
      </div>
    </div>
  </div>
);

const UIEcom: React.FC = () => {
  const items = [
    { Icon: Footprints, name: "Tênis Pro", price: "R$ 299" },
    { Icon: Watch, name: "Smartwatch", price: "R$ 899" },
    { Icon: Headphones, name: "Headphone", price: "R$ 449" },
    { Icon: Backpack, name: "Mochila", price: "R$ 199" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {items.map(({ Icon, name, price }) => (
        <div key={name} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><Icon size={46} color={C.cyan} strokeWidth={2} /></div>
          <div style={{ fontSize: 22, color: C.textHi, fontWeight: 700 }}>{name}</div>
          <div style={{ fontSize: 26, color: C.cyan, fontWeight: 900 }}>{price}</div>
        </div>
      ))}
    </div>
  );
};

const UIChat: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    {[["Como aumento minhas vendas?", true], ["Analisei seus dados: 3 ações podem subir 27%", false], ["Pode automatizar isso?", true], ["Claro! Já configurei o fluxo", false]].map(([t, user], i) => (
      <div key={i} style={{ display: "flex", justifyContent: user ? "flex-end" : "flex-start" }}>
        <div style={{ maxWidth: "82%", padding: "16px 22px", borderRadius: user ? "20px 20px 4px 20px" : "20px 20px 20px 4px", background: user ? "rgba(255,255,255,0.08)" : C.grad.blue, color: user ? C.textMid : "#fff", fontSize: 24, fontWeight: 500, lineHeight: 1.35, boxShadow: user ? "none" : glow.soft("rgba(59,130,246,0.4)", 0.5) }}>{t as string}</div>
      </div>
    ))}
  </div>
);

const UIApi: React.FC = () => (
  <div style={{ fontFamily: "monospace" }}>
    {[["GET", "/api/pedidos", "#10B981"], ["POST", "/api/pagamentos", "#3B82F6"], ["PUT", "/api/estoque", "#F59E0B"]].map(([m, p, c]) => (
      <div key={p} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: c as string, width: 60 }}>{m}</span>
        <span style={{ fontSize: 22, color: C.textHi }}>{p}</span>
        <span style={{ marginLeft: "auto", fontSize: 18, color: "#10B981" }}>200 ✓</span>
      </div>
    ))}
    <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 20, marginTop: 4, fontSize: 20, color: "#89DDFF" }}>
      {"{ "}<span style={{ color: "#C792EA" }}>"status"</span>: <span style={{ color: "#C3E88D" }}>"ok"</span>, <span style={{ color: "#C792EA" }}>"sync"</span>: <span style={{ color: "#C3E88D" }}>true</span>{" }"}
    </div>
  </div>
);

const UIDb: React.FC<{ frame: number }> = ({ frame }) => (
  <div>
    {Array.from({ length: 6 }).map((_, i) => {
      const on = (Math.floor(frame / 6) % 6) === i;
      return (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 1fr 1fr 90px", gap: 12, padding: "16px 18px", borderRadius: 10, background: on ? "rgba(34,211,238,0.12)" : "rgba(255,255,255,0.03)", marginBottom: 8, transition: "none" }}>
          <span style={{ fontSize: 20, color: C.textLow }}>#{i + 1}</span>
          <span style={{ fontSize: 20, color: C.textHi }}>registro_{i + 1}</span>
          <span style={{ fontSize: 20, color: C.textMid }}>{(i * 137 + 42) % 1000}ms</span>
          <span style={{ fontSize: 18, color: on ? "#22D3EE" : "#10B981", fontWeight: 700 }}>{on ? "sync…" : "✓ ok"}</span>
        </div>
      );
    })}
  </div>
);

const PANELS = [
  { icon: BarChart3, title: "Dashboards", tint: "#3B82F6", badges: [["React", "#22D3EE"], ["Next.js", "#fff"]] as [string, string][], render: () => <UIDashboard /> },
  { icon: Smartphone, title: "Apps Mobile", tint: "#8B5CF6", badges: [["React Native", "#22D3EE"]] as [string, string][], render: () => <UIApp /> },
  { icon: ShoppingCart, title: "E-commerce", tint: "#22D3EE", badges: [["Node.js", "#7DD957"], ["Stripe", "#8B5CF6"]] as [string, string][], render: () => <UIEcom /> },
  { icon: Bot, title: "IA Generativa", tint: "#EC4899", badges: [["Python", "#FFD75E"], ["LLM", "#EC4899"]] as [string, string][], render: () => <UIChat /> },
  { icon: Webhook, title: "APIs", tint: "#10B981", badges: [["Docker", "#5BB8FF"], ["AWS", "#FFB44D"]] as [string, string][], render: () => <UIApi /> },
  { icon: Database, title: "Banco de dados", tint: "#F59E0B", badges: [["PostgreSQL", "#9DC3E6"], ["K8s", "#5BB8FF"]] as [string, string][], render: (f: number) => <UIDb frame={f} /> },
];

export const Scene4Capabilities: React.FC = () => {
  const frame = useCurrentFrame();
  const pos = interpolate(frame, camKeys, camPos, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const posPrev = interpolate(frame - 1, camKeys, camPos, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const vel = Math.abs(pos - posPrev);
  const blur = Math.min(16, vel * 60); // motion blur na varredura

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="violet">
        <Particles count={22} opacity={0.4} />

        {/* trilho de painéis (câmera) */}
        <AbsoluteFill style={{ display: "flex", alignItems: "center", filter: `blur(${blur}px)` }}>
          <div style={{ position: "absolute", left: 160, top: "50%", transform: `translateX(${-pos * STATION}px) translateY(-50%)`, display: "flex", alignItems: "center", gap: STATION - CARD_W }}>
            {PANELS.map((p, i) => {
              const dist = Math.abs(pos - i);
              return (
                <div key={i} style={{ width: CARD_W, height: CARD_H, flexShrink: 0, opacity: interpolate(dist, [0, 1.1], [1, 0.25], { extrapolateRight: "clamp" }), transform: `scale(${interpolate(dist, [0, 1], [1, 0.9], { extrapolateRight: "clamp" })})` }}>
                  <Glass tint={p.tint} radius={32} padding="36px 38px" style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <PanelHead icon={p.icon} title={p.title} badges={p.badges} />
                    {p.render(frame)}
                  </Glass>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>

        <Caption from={10} to={290}>Sites. Sistemas. Apps. Inteligência Artificial.</Caption>
      </Background>
    </AbsoluteFill>
  );
};
