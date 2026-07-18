import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, interpolate } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { Scene1Chaos }        from "../scenes/Scene1Chaos";
import { Scene2Statement }    from "../scenes/Scene2Statement";
import { Scene3Process }      from "../scenes/Scene3Process";
import { Scene4Capabilities } from "../scenes/Scene4Capabilities";
import { Scene5Scale }        from "../scenes/Scene5Scale";
import { Scene6Phones }       from "../scenes/Scene6Phones";
import { Scene7CTA }          from "../scenes/Scene7CTA";
import { C } from "../utils/colors";

// ─────────────────────────────────────────────────────────────────────────────
// ANÚNCIO CINEMATOGRÁFICO ~30s — roteiro de 7 cenas (estilo Apple / Stripe / Linear)
// ─────────────────────────────────────────────────────────────────────────────
const W = 1080;
const H = 1920;

// Duração de cada cena (frames @ 60fps)
const D = {
  chaos:        240, // 0–4s   · processos travando
  statement:    245, // 4–8s   · crescimento exige tecnologia
  process:      305, // 8–13s  · ideia → sistema
  capabilities: 305, // 13–18s · sites, apps, IA…
  scale:        305, // 18–23s · escala / deploy
  phones:       245, // 23–27s · produto (celulares)
  cta:          365, // 27–32s · contato (estendida p/ a locução final terminar)
};
const TRANSITION = 15;
const N_TRANSITIONS = 6;
const TOTAL = Object.values(D).reduce((a, b) => a + b, 0) - N_TRANSITIONS * TRANSITION;

export const VIDEO_CONFIG = {
  fps: 60,
  durationInFrames: TOTAL, // ≈ 29.9s
  width: W,
  height: H,

  /**
   * ÁUDIO
   * Narração (locução) gerada na ElevenLabs — uma frase por cena, cada clipe
   * ancorado no frame inicial da sua cena (VOICEOVER abaixo) p/ ficar sincronizado.
   * Voz: George (eleven_multilingual_v2). Trocar = regerar os public/voN.mp3.
   *
   * Música (opcional): coloque public/music.mp3 e ENABLE_MUSIC = true.
   */
  ENABLE_MUSIC: true,
  musicFile: "music.wav",
};

// Locução por cena: frame inicial (60fps) + arquivo em public/.
// Frames = início de cada cena descontando as sobreposições de transição (15f).
const VOICEOVER: { from: number; file: string; rate?: number }[] = [
  { from: 0,    file: "vo1.wav" }, // "Enquanto você perde tempo com processos…"
  { from: 225,  file: "vo2.wav" }, // "Sua empresa poderia estar crescendo."
  { from: 455,  file: "vo3.wav" }, // "Nós transformamos ideias em soluções digitais."
  { from: 745,  file: "vo4.wav" }, // "Sites. Sistemas. Aplicativos. Inteligência Artificial."
  { from: 1035, file: "vo5.wav" }, // "Desenvolvimento rápido. Escalável. Feito para crescer."
  { from: 1325, file: "vo6.wav" }, // "Sua ideia merece mais do que um software."
  { from: 1555, file: "vo7.wav" }, // "Ela merece uma solução que transforme o seu negócio. Vamos construir isso juntos."
];

// ── EFEITOS SONOROS (SFX) — gerados na ElevenLabs, ancorados no frame global ──
// Volumes BAIXOS + fade in/out (abaixo) p/ ficarem "dentro" da mixagem, não por cima.
const SFX: { from: number; file: string; vol?: number }[] = [
  // Cena 1 · caos: riser sutil + glitch + impacto contido no "crash"
  { from: 150, file: "sfx_riser.mp3",   vol: 0.13 },
  { from: 185, file: "sfx_glitch.mp3",  vol: 0.12 },
  { from: 203, file: "sfx_impact.mp3",  vol: 0.20 },
  // Cena 2 · a interface "nasce"
  { from: 320, file: "sfx_whoosh.mp3",  vol: 0.12 },
  // Cena 3 · cada nó do pipeline acende (ticks bem discretos)
  { from: 485, file: "sfx_blip.mp3",    vol: 0.10 },
  { from: 527, file: "sfx_blip.mp3",    vol: 0.10 },
  { from: 569, file: "sfx_blip.mp3",    vol: 0.10 },
  { from: 611, file: "sfx_blip.mp3",    vol: 0.10 },
  // Cena 4 · algumas varreduras da câmera (não todas)
  { from: 783, file: "sfx_whoosh.mp3",  vol: 0.11 },
  { from: 879, file: "sfx_whoosh.mp3",  vol: 0.11 },
  { from: 975, file: "sfx_whoosh.mp3",  vol: 0.11 },
  // Cena 5 · build + deploy no ar
  { from: 1230, file: "sfx_riser.mp3",   vol: 0.13 },
  { from: 1283, file: "sfx_success.mp3", vol: 0.17 },
  // Cena 6 · celulares surgindo
  { from: 1343, file: "sfx_whoosh.mp3",  vol: 0.12 },
  // Cena 7 · revelação da marca
  { from: 1561, file: "sfx_impact.mp3",  vol: 0.18 },
  { from: 1569, file: "sfx_success.mp3", vol: 0.15 },
];

// Duração aproximada de cada SFX (frames @60fps) para calcular o fade de saída.
const SFX_LEN: Record<string, number> = {
  "sfx_whoosh.mp3": 54,
  "sfx_impact.mp3": 108,
  "sfx_glitch.mp3": 36,
  "sfx_riser.mp3": 156,
  "sfx_success.mp3": 90,
  "sfx_blip.mp3": 30,
};

const fadeT = linearTiming({ durationInFrames: TRANSITION });

export const SoftwareHouseVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      {VIDEO_CONFIG.ENABLE_MUSIC && (
        <Audio src={staticFile(VIDEO_CONFIG.musicFile)} volume={0.3} />
      )}

      {VOICEOVER.map((v) => (
        <Sequence key={v.file} from={v.from} name={v.file}>
          <Audio src={staticFile(v.file)} volume={1} playbackRate={v.rate ?? 1} />
        </Sequence>
      ))}

      {SFX.map((s, i) => {
        const base = s.vol ?? 0.15;
        const len = SFX_LEN[s.file] ?? 60;
        const fout = Math.min(14, len * 0.35);
        return (
          <Sequence key={`${s.file}-${i}`} from={s.from} name={`sfx:${s.file}`}>
            <Audio
              src={staticFile(s.file)}
              volume={(f) =>
                base *
                interpolate(f, [0, 2, len - fout, len], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
        );
      })}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={D.chaos}>
          <Scene1Chaos />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.statement}>
          <Scene2Statement />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.process}>
          <Scene3Process />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.capabilities}>
          <Scene4Capabilities />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.scale}>
          <Scene5Scale />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.phones}>
          <Scene6Phones />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fadeT} />

        <TransitionSeries.Sequence durationInFrames={D.cta}>
          <Scene7CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
