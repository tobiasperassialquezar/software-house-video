import React from "react";

interface Props {
  size?: number;
  opacity?: number;
  /** Cor da lâmina esquerda (azul da marca) */
  primary?: string;
  /** Cor da parte direita — branca no vídeo (fundo escuro); preta em fundo claro */
  secondary?: string;
}

/**
 * Marca "A" da Archtexus — reconstruída em vetor a partir do logo enviado.
 * Fundo transparente. Duas lâminas: azul (esquerda) + segunda cor (direita).
 * No vídeo (fundo escuro) a parte direita vai em branco p/ ficar visível.
 */
export const LogoMark: React.FC<Props> = ({
  size = 64,
  opacity = 1,
  primary = "#2C55E6",
  secondary = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 125 125" fill="none" style={{ opacity }}>
    {/* Lâmina azul — traço esquerdo do A */}
    <path
      d="M62 21 L69 34 L40 82 L22 95 Z"
      fill={primary}
      stroke={primary}
      strokeWidth={6}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* Chevron — lado direito + pico do A */}
    <path
      d="M77 40 L103 95 L89 95 L76 63 L62 89 L49 89 Z"
      fill={secondary}
      stroke={secondary}
      strokeWidth={6}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);
