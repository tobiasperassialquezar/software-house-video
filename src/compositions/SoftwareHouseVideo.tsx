import React from "react";
import { Audio, staticFile, AbsoluteFill } from "remotion";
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
  cta:          240, // 27–30s · contato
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
   * ÁUDIO — o roteiro pede música crescente + narração. Para ativar:
   * 1. Música:    public/music.mp3   (ambiente → batida → final épico)
   * 2. Narração:  public/voiceover.mp3
   * 3. ENABLE_AUDIO = true
   *
   * Narração (≈30s, uma frase por cena):
   *  1. "Enquanto você perde tempo com processos…"
   *  2. "Sua empresa poderia estar crescendo."
   *  3. "Nós transformamos ideias em soluções digitais."
   *  4. "Sites. Sistemas. Aplicativos. Inteligência Artificial."
   *  5. "Desenvolvimento rápido. Escalável. Feito para crescer."
   *  6. "Sua ideia merece mais do que um software."
   *  7. "Ela merece uma solução que transforme o seu negócio. Vamos construir isso juntos."
   */
  ENABLE_AUDIO: false,
  musicFile: "music.mp3",
  voiceFile: "voiceover.mp3",
};

const fadeT = linearTiming({ durationInFrames: TRANSITION });

export const SoftwareHouseVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      {VIDEO_CONFIG.ENABLE_AUDIO && (
        <>
          <Audio src={staticFile(VIDEO_CONFIG.musicFile)} volume={0.55} />
          <Audio src={staticFile(VIDEO_CONFIG.voiceFile)} volume={1} />
        </>
      )}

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
