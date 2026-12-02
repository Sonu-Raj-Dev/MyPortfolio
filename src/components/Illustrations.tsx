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
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef2fd" />
        </linearGradient>
        <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#1c2a52" floodOpacity="0.12" />
        </filter>
      </defs>
      {/* connections */}
      <g stroke="#9db4f2" strokeWidth="2" strokeDasharray="6 8" fill="none">
        <path d="M150 300 C 120 250, 110 210, 96 168" />
        <path d="M300 220 C 330 150, 380 120, 430 112" />
        <path d="M410 330 C 450 330, 470 360, 488 392" />
      </g>
      {/* globe */}
      <g transform="translate(430 112)" filter="url(#hi-shadow)">
        <circle r="62" fill="#fff" stroke="#c8d5f8" strokeWidth="2" />
        <ellipse rx="62" ry="22" fill="none" stroke="#dbe4fb" strokeWidth="1.5" />
        <ellipse rx="26" ry="62" fill="none" stroke="#dbe4fb" strokeWidth="1.5" />
        <line x1="-62" x2="62" stroke="#dbe4fb" strokeWidth="1.5" />
        {[[-8, -20], [10, 4], [-22, 18], [16, -14], [24, 22]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? '#1f9e8f' : '#2448d8'} />
        ))}
      </g>
      {/* database */}
      <g transform="translate(96 120)" filter="url(#hi-shadow)">
        {[0, 34, 68].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-46 0 v26 a46 14 0 0 0 92 0 v-26" fill="#2f55e0" />
            <ellipse rx="46" ry="14" fill="#5b7cf0" />
          </g>
        ))}
      </g>
      {/* laptop */}
      <g filter="url(#hi-shadow)">
        <rect x="150" y="200" width="270" height="170" rx="14" fill="#e9e4da" />
        <rect x="162" y="212" width="246" height="146" rx="8" fill="url(#hi-screen)" />
        {[
          [182, 236, 90, '#2448d8'],
          [196, 256, 130, '#9aa6bd'],
          [196, 276, 70, '#1f9e8f'],
          [210, 296, 110, '#9aa6bd'],
          [196, 316, 150, '#f2836b'],
          [182, 336, 60, '#2448d8'],
        ].map(([x, y, w, c], i) => (
          <rect key={i} x={x as number} y={y as number} width={w as number} height="7" rx="3.5" fill={c as string} />
        ))}
        <path d="M120 372 h330 l-22 24 h-286 z" fill="#f4f1ea" stroke="#e2dccf" />
      </g>
      {/* approval cards */}
      <g transform="translate(410 300)" filter="url(#hi-shadow)">
        <rect width="130" height="62" rx="12" fill="#fff" stroke="#ece6da" />
        <circle cx="26" cy="31" r="12" fill="#1f9e8f" />
        <path d="M20 31 l4 4 l8 -8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="48" y="22" width="62" height="7" rx="3.5" fill="#c9cfdb" />
        <rect x="48" y="36" width="40" height="7" rx="3.5" fill="#e2e6ee" />
      </g>
      <g transform="translate(440 384)" filter="url(#hi-shadow)">
        <rect width="110" height="56" rx="12" fill="#fff" stroke="#ece6da" />
        <circle cx="24" cy="28" r="11" fill="#f2836b" />
        <rect x="44" y="20" width="50" height="7" rx="3.5" fill="#c9cfdb" />
        <rect x="44" y="32" width="32" height="7" rx="3.5" fill="#e2e6ee" />
      </g>
      {/* api nodes */}
      {[[96, 168], [300, 220], [488, 392]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="#fff" stroke="#2448d8" strokeWidth="3" />
      ))}
      <ellipse cx="285" cy="440" rx="190" ry="16" fill="#1c2a52" opacity="0.06" />
    </svg>
  )
}

const ink = '#172033'
const blue = '#2448d8'
const teal = '#1f9e8f'
const coral = '#f2836b'
const line = '#d9d3c7'
const soft = '#eef2fd'

/** Conceptual diagrams for each project card. */
export function ProjectVisual({ id }: { id: Project['id'] }) {
  const common = { viewBox: '0 0 320 180', 'aria-hidden': true as const, className: 'project-visual' }
  switch (id) {
    case 'leave':
      return (
        <svg {...common}>
          <rect x="20" y="22" width="150" height="136" rx="12" fill="#fff" stroke={line} />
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
          <g transform="translate(70 90)" fill="none" stroke={blue} strokeWidth="2.5">
            <ellipse rx="44" ry="17" />
            <ellipse rx="44" ry="17" transform="rotate(60)" />
            <ellipse rx="44" ry="17" transform="rotate(120)" />
            <circle r="6" fill={blue} />
          </g>
          <text x="70" y="160" fontSize="12" textAnchor="middle" fill={ink} fontFamily="Manrope Variable, sans-serif">React UI</text>
          <g stroke={teal} strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M128 80 h64" />
            <path d="M184 72 l8 8 l-8 8" />
            <path d="M192 104 h-64" />
            <path d="M136 96 l-8 8 l8 8" />
          </g>
          <rect x="206" y="48" width="96" height="84" rx="14" fill="#fff" stroke={line} />
          <text x="254" y="86" fontSize="17" fontWeight="700" textAnchor="middle" fill={blue} fontFamily="Manrope Variable, sans-serif">.NET</text>
          <text x="254" y="106" fontSize="12" textAnchor="middle" fill={ink} fontFamily="Manrope Variable, sans-serif">Web API</text>
        </svg>
      )
    case 'bid':
      return (
        <svg {...common}>
          <g fontFamily="Manrope Variable, sans-serif" fontSize="12">
            <rect x="18" y="72" width="78" height="36" rx="10" fill="#fff" stroke={line} />
            <text x="57" y="94" textAnchor="middle" fill={ink}>Bid</text>
            <rect x="130" y="72" width="78" height="36" rx="10" fill={soft} stroke={blue} />
            <text x="169" y="94" textAnchor="middle" fill={ink}>Review</text>
            <rect x="238" y="26" width="66" height="32" rx="10" fill={teal} />
            <text x="271" y="46" textAnchor="middle" fill="#fff">Approve</text>
            <rect x="238" y="122" width="66" height="32" rx="10" fill={coral} />
            <text x="271" y="142" textAnchor="middle" fill="#fff">Reject</text>
          </g>
          <g stroke={blue} strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M96 90 h30" />
            <path d="M208 84 C 222 70, 226 46, 236 42" />
            <path d="M208 96 C 222 110, 226 134, 236 138" />
            <path d="M238 146 C 140 176, 70 150, 57 112" strokeDasharray="5 6" />
          </g>
          <text x="128" y="170" fontSize="11" fill={ink} fontFamily="Manrope Variable, sans-serif">re-attempt</text>
          <g transform="translate(150 26)">
            <rect width="40" height="28" rx="5" fill="#fff" stroke={blue} strokeWidth="2" />
            <path d="M2 3 l18 13 l18 -13" stroke={blue} strokeWidth="2" fill="none" />
          </g>
        </svg>
      )
    case 'expense':
      return (
        <svg {...common}>
          <rect x="28" y="20" width="150" height="140" rx="12" fill="#fff" stroke={line} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(44 ${40 + i * 36})`}>
              <rect width="60" height="6" rx="3" fill="#c9cfdb" />
              <rect y="12" width="118" height="14" rx="5" fill={soft} stroke={i === 1 ? coral : 'none'} />
            </g>
          ))}
          <rect x="44" y="140" width="50" height="12" rx="6" fill={blue} />
          <g fontFamily="Manrope Variable, sans-serif" fontSize="12">
            {['Role A', 'Role B', 'Role C'].map((r, i) => (
              <g key={r} transform={`translate(200 ${34 + i * 44})`}>
                <rect width="100" height="30" rx="15" fill={i === 2 ? soft : '#fff'} stroke={line} />
                <circle cx="16" cy="15" r="7" fill={i === 2 ? blue : teal} />
                <text x="30" y="19" fill={ink}>{r}</text>
              </g>
            ))}
          </g>
        </svg>
      )
  }
}
