import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Carrega a fonte Inter de verdade (não depende de fontes do sistema)
const inter = loadInter();

export const FONT = inter.fontFamily;
