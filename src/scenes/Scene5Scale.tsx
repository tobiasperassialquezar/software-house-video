import React from "react";
import { useCurrentFrame, AbsoluteFill, interpolate, Easing } from "remotion";
import { Background } from "../components/Background";
import { Glass } from "../components/Glass";
import { Particles } from "../components/Particles";
import { Cloud, Server } from "lucide-react";
import { Caption } from "../components/Caption";
import { C } from "../utils/colors";
import { FONT } from "../utils/fonts";
import { countUp, glow } from "../utils/motion";

const GraphCard: React.FC<{ frame: number }> = ({ frame }) => {
  const W = 880, H = 360;
  const pts = [0.18, 0.22, 0.30, 0.28, 0.42, 0.5, 0.66, 0.74, 0.92];
  const prog = interpolate(frame, [10, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const n = pts.length;
  const xy = (i: number) => [i * (W / (n - 1)), H - pts[i] * H * 0.92 - 10];
  const line = pts.map((_, i) => `${i === 0 ? "M" : "L"} ${xy(i)[0]} ${xy(i)[1]}`).join(" ");
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;
  const headIdx = Math.min(n - 1, prog * (n - 1));
  const [hx, hy] = xy(Math.round(headIdx));

  return (
    <Glass tint="#10B981" radius={28} padding="32px 36px">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 22, color: C.textLow, fontWeight: 600 }}>Crescimento</div>
          <div style={{ fontSize: 52, fontWeight: 900, color: C.textHi, letterSpacing: "-0.03em" }}>+{countUp(frame, 10, 90, 312)}%</div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.emerald, background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 100, padding: "8px 18px" }}>↑ em alta</div>
      </div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#areaFill)" opacity={prog} />
        <path d={line} fill="none" stroke="#10B981" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} style={{ filter: "drop-shadow(0 0 10px #10B981)" }} />
        <circle cx={hx} cy={hy} r={10} fill="#fff" style={{ filter: "drop-shadow(0 0 12px #10B981)" }} opacity={prog} />
      </svg>
    </Glass>
  );
};

const Stat: React.FC<{ label: string; value: string; tint: string }> = ({ label, value, tint }) => (
  <Glass tint={tint} radius={22} padding="24px 28px" style={{ flex: 1 }}>
    <div style={{ fontSize: 20, color: C.textLow, fontWeight: 600, marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 44, fontWeight: 900, color: C.textHi, letterSpacing: "-0.03em" }}>{value}</div>
  </Glass>
);

export const Scene5Scale: React.FC = () => {
  const frame = useCurrentFrame();

  const users = countUp(frame, 20, 110, 1.24, 2);
  const rps = countUp(frame, 30, 100, 48);

  // rede de servidores
  const nodes = [
    { x: 120, y: 60, cloud: "AWS" }, { x: 440, y: 30, cloud: "Azure" }, { x: 760, y: 70, cloud: "GCP" },
    { x: 280, y: 200 }, { x: 600, y: 210 },
  ];
  const edges = [[0, 3], [3, 4], [4, 1], [4, 2], [3, 1]];

  // deploy
  const deploy = interpolate(frame, [150, 250], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const deployDone = deploy >= 99;

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: FONT }}>
      <Background variant="green">
        <Particles count={26} opacity={0.45} color="#7DF0C0" />

        <div style={{ position: "absolute", top: 130, left: 80, right: 80 }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.2em", color: C.emerald, textTransform: "uppercase", marginBottom: 14 }}>Escala</div>
          <h2 style={{ margin: 0, fontSize: 60, fontWeight: 900, letterSpacing: "-0.04em", color: C.textHi, lineHeight: 1.05 }}>
            Feito para{" "}
            <span style={{ background: C.grad.green, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>crescer</span>
          </h2>
        </div>

        <div style={{ position: "absolute", top: 360, left: 80, right: 80, display: "flex", flexDirection: "column", gap: 22 }}>
          <GraphCard frame={frame} />

          <div style={{ display: "flex", gap: 22 }}>
            <Stat label="Usuários ativos" value={`${users}M`} tint="#3B82F6" />
            <Stat label="Requisições/s" value={`${rps}k`} tint="#8B5CF6" />
            <Stat label="Uptime" value="99.9%" tint="#22D3EE" />
          </div>

          {/* Rede / cloud */}
          <Glass tint="#22D3EE" radius={24} padding="28px 32px">
            <div style={{ fontSize: 20, color: C.textLow, fontWeight: 600, marginBottom: 16 }}>Infra conectada</div>
            <svg width="100%" viewBox="0 0 880 270" style={{ overflow: "visible" }}>
              {edges.map(([a, b], i) => {
                const on = interpolate(frame, [60 + i * 8, 78 + i * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                return <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#22D3EE" strokeWidth={2.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on} opacity={0.7} style={{ filter: "drop-shadow(0 0 4px #22D3EE)" }} />;
              })}
              {nodes.map((nd, i) => {
                const on = interpolate(frame, [55 + i * 7, 70 + i * 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                return (
                  <g key={i} opacity={on} transform={`translate(${nd.x},${nd.y})`}>
                    <circle r={nd.cloud ? 26 : 16} fill={C.ink2} stroke="#22D3EE" strokeWidth={3} style={{ filter: `drop-shadow(0 0 10px #22D3EE)` }} />
                    <foreignObject x={nd.cloud ? -13 : -10} y={nd.cloud ? -13 : -10} width={nd.cloud ? 26 : 20} height={nd.cloud ? 26 : 20}>
                      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {nd.cloud ? <Cloud size={22} color="#22D3EE" /> : <Server size={15} color="#22D3EE" />}
                      </div>
                    </foreignObject>
                    {nd.cloud && <text textAnchor="middle" dy={48} fontSize={18} fill={C.textMid} fontWeight={700} fontFamily={FONT}>{nd.cloud}</text>}
                  </g>
                );
              })}
            </svg>
          </Glass>

          {/* Deploy */}
          <Glass tint={deployDone ? "#10B981" : "#3B82F6"} radius={22} padding="24px 30px">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: C.textHi }}>{deployDone ? "✓ Deploy no ar" : "Fazendo deploy…"}</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: deployDone ? C.emerald : C.blue }}>{Math.round(deploy)}%</span>
            </div>
            <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${deploy}%`, borderRadius: 7, background: deployDone ? C.grad.green : C.grad.cta, boxShadow: glow.soft(deployDone ? "rgba(16,185,129,0.7)" : "rgba(59,130,246,0.7)") }} />
            </div>
          </Glass>
        </div>

        <Caption from={10} to={290}>Rápido. Escalável. Feito para crescer.</Caption>
      </Background>
    </AbsoluteFill>
  );
};
