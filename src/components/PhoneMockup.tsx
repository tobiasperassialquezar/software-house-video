import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { ShoppingCart, Search, Bot, MapPin, Footprints, Shirt, Backpack, Watch } from "lucide-react";
import { C } from "../utils/colors";
import { springs } from "../utils/easings";

interface Props {
  startFrame: number;
  width?: number;
  content: "dashboard" | "ecommerce" | "chat" | "map";
  rotate?: number;
}

const DashboardContent: React.FC<{ frame: number; fps: number; start: number }> = ({ frame, fps, start }) => {
  const bars = [65, 82, 48, 91, 73, 58, 87];
  return (
    <div style={{ padding: "10px 12px", height: "100%", background: "#F8FAFC", display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.dark, fontFamily: "Inter, sans-serif" }}>Dashboard</div>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: C.grad.blue }} />
      </div>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {[{label:"Receita",val:"R$48k",color:C.blue},{label:"Usuários",val:"2.4k",color:C.emerald},{label:"Pedidos",val:"318",color:C.purple},{label:"NPS",val:"94%",color:C.amber}].map((s,i)=>{
          const ss = spring({ frame: frame - start - i*8, fps, config: springs.bouncy, from: 0, to: 1 });
          return (
            <div key={i} style={{ background: "white", borderRadius: 8, padding: "7px 9px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", opacity: Math.min(1, ss*2), transform: `scale(${0.8+ss*0.2})` }}>
              <div style={{ fontSize: 7, color: C.muted, fontFamily: "Inter, sans-serif", marginBottom: 2 }}>{s.label}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: s.color, fontFamily: "Inter, sans-serif" }}>{s.val}</div>
            </div>
          );
        })}
      </div>
      {/* Gráfico de barras */}
      <div style={{ background: "white", borderRadius: 8, padding: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", flex: 1 }}>
        <div style={{ fontSize: 7, fontWeight: 600, color: C.muted, fontFamily: "Inter, sans-serif", marginBottom: 6 }}>Vendas — últimos 7 dias</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 50 }}>
          {bars.map((h, i) => {
            const bs = spring({ frame: frame - start - i * 6 - 20, fps, config: springs.bouncy, from: 0, to: 1 });
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                <div style={{ width: "100%", height: h * 0.5 * bs, background: i === 3 ? C.grad.blue : `rgba(37,99,235,0.25)`, borderRadius: "3px 3px 0 0" }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const EcommerceContent: React.FC<{ frame: number; fps: number; start: number }> = ({ frame, fps, start }) => {
  const products = [
    { name: "Tênis Pro", price: "R$299", color: C.blue, Icon: Footprints },
    { name: "Camiseta", price: "R$89",  color: C.emerald, Icon: Shirt },
    { name: "Mochila",  price: "R$199", color: C.purple, Icon: Backpack },
    { name: "Relógio",  price: "R$599", color: C.amber, Icon: Watch },
  ];
  return (
    <div style={{ padding: "10px 12px", height: "100%", background: C.white, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.dark, fontFamily: "Inter, sans-serif" }}>Loja Online</div>
        <ShoppingCart size={15} color={C.dark} />
      </div>
      <div style={{ display: "flex", background: "#F3F4F6", borderRadius: 8, padding: "5px 8px", gap: 5, alignItems: "center" }}>
        <Search size={11} color={C.muted} />
        <span style={{ fontSize: 9, color: C.muted, fontFamily: "Inter, sans-serif" }}>Buscar produtos...</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, flex: 1 }}>
        {products.map((p, i) => {
          const s = spring({ frame: frame - start - i * 10, fps, config: springs.bouncy, from: 0, to: 1 });
          return (
            <div key={i} style={{ background: "#F8FAFC", borderRadius: 10, padding: "10px 8px", opacity: Math.min(1, s*2), transform: `translateY(${(1-s)*20}px)` }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}><p.Icon size={22} color={p.color} /></div>
              <div style={{ fontSize: 9, fontWeight: 600, color: C.dark, fontFamily: "Inter, sans-serif", marginBottom: 3 }}>{p.name}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: p.color, fontFamily: "Inter, sans-serif" }}>{p.price}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ChatContent: React.FC<{ frame: number; fps: number; start: number }> = ({ frame, fps, start }) => {
  const messages = [
    { text: "Olá! Preciso de ajuda com meu pedido #4821", from: "user", delay: 0 },
    { text: "Olá! Estou verificando seu pedido...", from: "bot", delay: 18 },
    { text: "Seu pedido está em trânsito! Previsão: amanhã até 18h", from: "bot", delay: 36 },
    { text: "Perfeito, obrigado!", from: "user", delay: 54 },
  ];
  return (
    <div style={{ padding: "10px 12px", height: "100%", background: "#F0F2FF", display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: C.white, borderRadius: 10, padding: "6px 10px" }}>
        <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.grad.blue, display: "flex", alignItems: "center", justifyContent: "center" }}><Bot size={13} color="white" /></div>
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, color: C.dark, fontFamily: "Inter, sans-serif" }}>Assistente IA</div>
          <div style={{ fontSize: 7, color: C.emerald, fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 3 }}><span style={{ width: 5, height: 5, borderRadius: "50%", background: C.emerald, display: "inline-block" }} />Online</div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {messages.map((m, i) => {
          const s = spring({ frame: frame - start - m.delay, fps, config: springs.snappy, from: 0, to: 1 });
          if (frame - start - m.delay < 0) return null;
          const isUser = m.from === "user";
          return (
            <div key={i} style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", opacity: Math.min(1, s*2), transform: `translateX(${(1-s)*(isUser?30:-30)}px)` }}>
              <div style={{ background: isUser ? C.grad.blue : C.white, borderRadius: isUser ? "12px 12px 2px 12px" : "12px 12px 12px 2px", padding: "6px 10px", maxWidth: "80%", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
                <div style={{ fontSize: 9, color: isUser ? "white" : C.dark, fontFamily: "Inter, sans-serif", lineHeight: 1.4 }}>{m.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MapContent: React.FC<{ frame: number; fps: number; start: number }> = ({ frame, fps, start }) => {
  const s = spring({ frame: frame - start, fps, config: springs.bouncy, from: 0, to: 1 });
  return (
    <div style={{ height: "100%", position: "relative", overflow: "hidden", background: "#E8EFF6" }}>
      {/* Simulação de mapa com grid */}
      <svg width="100%" height="100%" viewBox="0 0 240 380" style={{ position: "absolute", inset: 0 }}>
        {/* Ruas */}
        {[40,80,120,160,200].map(y => <line key={y} x1="0" y1={y} x2="240" y2={y} stroke="white" strokeWidth="3" />)}
        {[30,70,110,150,190,220].map(x => <line key={x} x1={x} y1="0" x2={x} y2="380" stroke="white" strokeWidth="2" />)}
        {/* Quarteirões coloridos */}
        {[[35,45,30,30],[75,45,35,30],[35,85,30,30],[110,45,35,30]].map(([x,y,w,h],i)=>(
          <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill={[C.blue,C.emerald,C.purple,C.amber][i]} fillOpacity="0.15" />
        ))}
        {/* Pin animado */}
        <g transform={`translate(120, 190) scale(${s})`}>
          <circle cx="0" cy="0" r="16" fill={C.blue} fillOpacity="0.2" />
          <circle cx="0" cy="0" r="8" fill={C.blue} />
          <circle cx="0" cy="0" r="3" fill="white" />
        </g>
        {/* Rota */}
        <path d="M 30 340 Q 60 300 90 250 T 120 190" stroke={C.blue} strokeWidth="2.5" fill="none" strokeDasharray="6 3" opacity={Math.min(1, s*2)} />
      </svg>
      {/* Card info */}
      <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, background: "white", borderRadius: 10, padding: "10px 12px", boxShadow: "0 4px 16px rgba(0,0,0,0.15)", opacity: Math.min(1, s*2), transform: `translateY(${(1-s)*30}px)` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.dark, fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 4 }}><MapPin size={12} color={C.blue} /> ARCHTEXUS HQ</div>
        <div style={{ fontSize: 8, color: C.muted, fontFamily: "Inter, sans-serif", marginTop: 2 }}>A 2.3 km · 8 min de distância</div>
        <div style={{ marginTop: 6, background: C.grad.blue, borderRadius: 6, padding: "5px 0", textAlign: "center" }}>
          <span style={{ fontSize: 9, fontWeight: 600, color: "white", fontFamily: "Inter, sans-serif" }}>Iniciar Navegação →</span>
        </div>
      </div>
    </div>
  );
};

export const PhoneMockup: React.FC<Props> = ({ startFrame, width = 220, content, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame: frame - startFrame, fps, config: springs.bouncy, from: 0, to: 1 });
  const height = width * 2.1;
  const frameW = width;
  const frameH = height;
  const innerW = width - 20;
  const innerH = height - 70;

  const ContentMap = { dashboard: DashboardContent, ecommerce: EcommerceContent, chat: ChatContent, map: MapContent };
  const ContentComponent = ContentMap[content];

  return (
    <div
      style={{
        width: frameW,
        height: frameH,
        position: "relative",
        opacity: Math.min(1, s * 1.5),
        transform: `scale(${0.6 + s * 0.4}) rotate(${rotate * (1 - s)}deg)`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Corpo do phone */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1A1A2E",
          borderRadius: 30,
          boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 0 0 1.5px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.04)",
          position: "relative",
          padding: "12px 10px 22px",
          boxSizing: "border-box",
        }}
      >
        {/* Notch */}
        <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: 60, height: 6, background: "#0A0A14", borderRadius: 3 }} />
        {/* Tela */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 20,
            overflow: "hidden",
            background: C.white,
          }}
        >
          <ContentComponent frame={frame} fps={fps} start={startFrame + 15} />
        </div>
        {/* Home bar */}
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 50, height: 4, background: "rgba(255,255,255,0.3)", borderRadius: 2 }} />
      </div>
    </div>
  );
};
