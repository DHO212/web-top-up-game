// Per-game monogram marks. Inline SVGs, single geometric mark per game.
// These are not logos; they are cover glyphs that make each card visually distinct.

import type { Game } from "@/lib/catalog";

type Mark = (g: Game) => React.ReactNode;

const MLBB: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M32 4 L56 18 V46 L32 60 L8 46 V18 Z"
      fill="none"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M22 26 L32 20 L42 26 V40 L32 46 L22 40 Z"
      fill="rgba(255,255,255,0.18)"
    />
    <text
      x="32"
      y="38"
      textAnchor="middle"
      fontSize="14"
      fontWeight="700"
      fill="rgba(255,255,255,0.95)"
      fontFamily="ui-sans-serif, system-ui"
    >
      ML
    </text>
  </svg>
);

const FF: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M14 50 C 14 28, 24 18, 32 18 C 40 18, 50 28, 50 50"
      fill="none"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M22 46 C 22 36, 30 30, 32 30 C 34 30, 42 36, 42 46"
      fill="rgba(255,180,90,0.35)"
    />
    <circle cx="32" cy="44" r="3" fill="rgba(255,255,255,0.95)" />
  </svg>
);

const PUBGM: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <circle
      cx="32"
      cy="32"
      r="22"
      fill="none"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2.5"
    />
    <line x1="32" y1="10" x2="32" y2="20" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
    <line x1="32" y1="44" x2="32" y2="54" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
    <line x1="10" y1="32" x2="20" y2="32" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
    <line x1="44" y1="32" x2="54" y2="32" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="4" fill="rgba(255,255,255,0.95)" />
  </svg>
);

const GI: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M32 6 L42 24 L60 28 L46 42 L50 60 L32 50 L14 60 L18 42 L4 28 L22 24 Z"
      fill="rgba(255,255,255,0.12)"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M22 32 L32 26 L42 32 L32 38 Z"
      fill="rgba(180,200,255,0.55)"
    />
  </svg>
);

const VAL: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M16 16 L48 16 L42 50 L32 56 L22 50 Z"
      fill="none"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M24 22 L40 22 L36 46 L32 49 L28 46 Z"
      fill="rgba(255,80,80,0.45)"
    />
  </svg>
);

const CODM: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
    <circle cx="32" cy="32" r="11" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
    <line x1="32" y1="6" x2="32" y2="14" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
    <line x1="32" y1="50" x2="32" y2="58" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
    <line x1="6" y1="32" x2="14" y2="32" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
    <line x1="50" y1="32" x2="58" y2="32" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
  </svg>
);

const EAFC: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M14 24 L26 14 L38 14 L50 24 L50 40 L38 50 L26 50 L14 40 Z"
      fill="none"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M22 24 L32 18 L42 24 L42 40 L32 46 L22 40 Z"
      fill="rgba(150,220,120,0.4)"
    />
  </svg>
);

const HOK: Mark = () => (
  <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
    <path
      d="M16 12 H30 V26 H44 V12 H58 V52 H44 V36 H30 V52 H16 Z"
      fill="none"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth="3"
      strokeLinejoin="miter"
    />
    <circle cx="37" cy="22" r="3" fill="rgba(255,220,120,0.7)" />
  </svg>
);

export const MARKS: Record<string, Mark> = {
  mlbb: MLBB,
  ff: FF,
  pubgm: PUBGM,
  gi: GI,
  valorant: VAL,
  codm: CODM,
  eafc: EAFC,
  hok: HOK,
};
