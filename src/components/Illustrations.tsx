// Colours are theme CSS variables (src/themes.ts).
// Original, non-confidential conceptual visuals. None of these depict real
// production software or data.

import type { Project } from '../content'

/** Static hero art: shown on mobile, reduced motion, no WebGL, and while 3D loads. */
export function HeroIllustration() {
  return (
    <svg className="hero-illustration" viewBox="0 0 560 520" role="img" aria-labelledby="hero-ill-title">
      <title id="hero-ill-title">
        Illustration of an enterprise software workspace: a laptop with code, a database, connected API nodes, approval cards and a globe
      </title>
      <defs>
        <linearGradient id="hi-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--surface)" />
          <stop offset="1" stopColor="var(--primary-soft)" />
        </linearGradient>
        <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="var(--ink)" floodOpacity="0.12" />
        </filter>
      </defs>
      {/* connections */}
      <g stroke="var(--secondary)" strokeWidth="2" strokeDasharray="6 8" fill="none">
        <path d="M150 300 C 120 250, 110 210, 96 168" />
        <path d="M300 220 C 330 150, 380 120, 430 112" />
        <path d="M410 330 C 450 330, 470 360, 488 392" />
      </g>
      {/* globe */}
      <g transform="translate(430 112)" filter="url(#hi-shadow)">
        <circle r="62" fill="var(--surface)" stroke="var(--secondary)" strokeWidth="2" />
        <ellipse rx="62" ry="22" fill="none" stroke="var(--primary-soft)" strokeWidth="1.5" />
        <ellipse rx="26" ry="62" fill="none" stroke="var(--primary-soft)" strokeWidth="1.5" />
        <line x1="-62" x2="62" stroke="var(--primary-soft)" strokeWidth="1.5" />
        {[[-8, -20], [10, 4], [-22, 18], [16, -14], [24, 22]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? 'var(--alt-ink)' : 'var(--primary)'} />
        ))}
      </g>
      {/* database */}
      <g transform="translate(96 120)" filter="url(#hi-shadow)">
        {[0, 34, 68].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-46 0 v26 a46 14 0 0 0 92 0 v-26" fill="var(--primary)" />
            <ellipse rx="46" ry="14" fill="var(--secondary)" />
          </g>
        ))}
      </g>
      {/* laptop */}
      <g filter="url(#hi-shadow)">
        <rect x="150" y="200" width="270" height="170" rx="14" fill="var(--border)" />
        <rect x="162" y="212" width="246" height="146" rx="8" fill="url(#hi-screen)" />
        {[
          [182, 236, 90, 'var(--primary)'],
          [196, 256, 130, 'var(--ink-2)'],
          [196, 276, 70, 'var(--alt-ink)'],
          [210, 296, 110, 'var(--ink-2)'],
          [196, 316, 150, 'var(--accent)'],
          [182, 336, 60, 'var(--primary)'],
        ].map(([x, y, w, c], i) => (
          <rect key={i} x={x as number} y={y as number} width={w as number} height="7" rx="3.5" fill={c as string} />
        ))}
        <path d="M120 372 h330 l-22 24 h-286 z" fill="var(--bg)" stroke="var(--border)" />
      </g>
      {/* approval cards */}
      <g transform="translate(410 300)" filter="url(#hi-shadow)">
        <rect width="130" height="62" rx="12" fill="var(--surface)" stroke="var(--border)" />
        <circle cx="26" cy="31" r="12" fill="var(--alt-ink)" />
        <path d="M20 31 l4 4 l8 -8" stroke="var(--surface)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="48" y="22" width="62" height="7" rx="3.5" fill="var(--border)" />
        <rect x="48" y="36" width="40" height="7" rx="3.5" fill="var(--primary-soft)" />
      </g>
      <g transform="translate(440 384)" filter="url(#hi-shadow)">
        <rect width="110" height="56" rx="12" fill="var(--surface)" stroke="var(--border)" />
        <circle cx="24" cy="28" r="11" fill="var(--accent)" />
        <rect x="44" y="20" width="50" height="7" rx="3.5" fill="var(--border)" />
        <rect x="44" y="32" width="32" height="7" rx="3.5" fill="var(--primary-soft)" />
      </g>
      {/* api nodes */}
      {[[96, 168], [300, 220], [488, 392]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="var(--surface)" stroke="var(--primary)" strokeWidth="3" />
      ))}
      <ellipse cx="285" cy="440" rx="190" ry="16" fill="var(--ink)" opacity="0.06" />
    </svg>
  )
}

const ink = 'var(--ink)'
const blue = 'var(--primary)'
const teal = 'var(--alt-ink)'
const coral = 'var(--accent)'
const line = 'var(--border)'
const soft = 'var(--primary-soft)'

/** Conceptual diagrams for each project card. */
export function ProjectVisual({ id }: { id: Project['id'] }) {
  const common = { viewBox: '0 0 320 180', 'aria-hidden': true as const, className: 'project-visual' }
  switch (id) {
    case 'leave':
      return (
        <svg {...common}>
          <rect x="20" y="22" width="150" height="136" rx="12" fill="var(--surface)" stroke={line} />
          <rect x="20" y="22" width="150" height="28" rx="12" fill={blue} />
          {Array.from({ length: 20 }, (_, i) => (
            <rect
              key={i}
              x={32 + (i % 5) * 27}
              y={62 + Math.floor(i / 5) * 23}
              width="20"
              height="15"
              rx="4"
              fill={[6, 7, 13].includes(i) ? teal : i === 16 ? coral : soft}
            />
          ))}
          <g transform="translate(190 30)">
            {['Applied', 'Document moved', 'Audit logged'].map((t, i) => (
              <g key={t} transform={`translate(0 ${i * 42})`}>
                <circle cx="8" cy="10" r="7" fill={i === 2 ? teal : blue} />
                {i < 2 && <line x1="8" y1="18" x2="8" y2="44" stroke={line} strokeWidth="2" />}
                <text x="24" y="14" fontSize="12" fill={ink} fontFamily="Manrope Variable, sans-serif">{t}</text>
              </g>
            ))}
          </g>
        </svg>
      )
    case 'credit':
      return (
        <svg {...common}>
          {/* abstract dashboard: sidebar, tiles, list — no real data */}
          <rect x="14" y="20" width="168" height="140" rx="12" fill="var(--surface)" stroke={line} />
          <rect x="14" y="20" width="36" height="140" rx="12" fill={soft} />
          {[40, 58, 76, 94].map((y) => (
            <rect key={y} x="24" y={y} width="16" height="6" rx="3" fill={y === 40 ? blue : 'var(--border)'} />
          ))}
          {[60, 100, 140].map((x, i) => (
            <g key={x}>
              <rect x={x} y="32" width="34" height="34" rx="7" fill={i === 0 ? blue : soft} />
              <rect x={x + 6} y="54" width={i === 0 ? 14 : 20} height="5" rx="2.5" fill={i === 0 ? 'var(--surface)' : 'var(--border)'} />
            </g>
          ))}
          {[80, 98, 116, 134].map((y, i) => (
            <g key={y}>
              <rect x="60" y={y} width="114" height="12" rx="4" fill={i === 1 ? 'var(--alt-soft)' : 'var(--bg)'} />
              <rect x="66" y={y + 4} width={40 + (i % 2) * 22} height="4" rx="2" fill="var(--border)" />
            </g>
          ))}
          <text x="98" y="174" fontSize="11" textAnchor="middle" fill={ink} fontFamily="Manrope Variable, sans-serif">React UI</text>
          <g stroke={teal} strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M188 78 h12" />
            <path d="M194 72 l6 6 l-6 6" />
            <path d="M202 102 h-12" />
            <path d="M196 96 l-6 6 l6 6" />
          </g>
          <rect x="206" y="48" width="96" height="84" rx="14" fill="var(--surface)" stroke={line} />
          <text x="254" y="86" fontSize="17" fontWeight="700" textAnchor="middle" fill={blue} fontFamily="Manrope Variable, sans-serif">.NET</text>
          <text x="254" y="106" fontSize="12" textAnchor="middle" fill={ink} fontFamily="Manrope Variable, sans-serif">Web API</text>
        </svg>
      )
    case 'bid':
      return (
        <svg {...common}>
          <g fontFamily="Manrope Variable, sans-serif" fontSize="12">
            <rect x="18" y="72" width="78" height="36" rx="10" fill="var(--surface)" stroke={line} />
            <text x="57" y="94" textAnchor="middle" fill={ink}>Bid</text>
            <rect x="130" y="72" width="78" height="36" rx="10" fill={soft} stroke={blue} />
            <text x="169" y="94" textAnchor="middle" fill={ink}>Review</text>
            <rect x="238" y="26" width="66" height="32" rx="10" fill={teal} />
            <text x="271" y="46" textAnchor="middle" fill="var(--surface)">Approve</text>
            <rect x="238" y="122" width="66" height="32" rx="10" fill={coral} />
            <text x="271" y="142" textAnchor="middle" fill="var(--surface)">Reject</text>
          </g>
          <g stroke={blue} strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M96 90 h30" />
            <path d="M208 84 C 222 70, 226 46, 236 42" />
            <path d="M208 96 C 222 110, 226 134, 236 138" />
            <path d="M238 146 C 140 176, 70 150, 57 112" strokeDasharray="5 6" />
          </g>
          <text x="128" y="170" fontSize="11" fill={ink} fontFamily="Manrope Variable, sans-serif">re-attempt</text>
          <g transform="translate(150 26)">
            <rect width="40" height="28" rx="5" fill="var(--surface)" stroke={blue} strokeWidth="2" />
            <path d="M2 3 l18 13 l18 -13" stroke={blue} strokeWidth="2" fill="none" />
          </g>
        </svg>
      )
    case 'expense':
      return (
        <svg {...common}>
          <rect x="28" y="20" width="150" height="140" rx="12" fill="var(--surface)" stroke={line} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(44 ${40 + i * 36})`}>
              <rect width="60" height="6" rx="3" fill="var(--border)" />
              <rect y="12" width="118" height="14" rx="5" fill={soft} stroke={i === 1 ? coral : 'none'} />
            </g>
          ))}
          <rect x="44" y="140" width="50" height="12" rx="6" fill={blue} />
          <g fontFamily="Manrope Variable, sans-serif" fontSize="12">
            {['Role A', 'Role B', 'Role C'].map((r, i) => (
              <g key={r} transform={`translate(200 ${34 + i * 44})`}>
                <rect width="100" height="30" rx="15" fill={i === 2 ? soft : 'var(--surface)'} stroke={line} />
                <circle cx="16" cy="15" r="7" fill={i === 2 ? blue : teal} />
                <text x="30" y="19" fill={ink}>{r}</text>
              </g>
            ))}
          </g>
        </svg>
      )
  }
}
