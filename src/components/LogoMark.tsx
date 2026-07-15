import React from "react";

interface Props { size?: number; opacity?: number; }

export const LogoMark: React.FC<Props> = ({ size = 64, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ opacity }}>
    <defs>
      <linearGradient id="lgm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#lgm)" />
    <path d="M16 40 L28 24 L40 40" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <line x1="22" y1="33" x2="34" y2="33" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="46" cy="24" r="5" fill="white" opacity="0.9" />
  </svg>
);
