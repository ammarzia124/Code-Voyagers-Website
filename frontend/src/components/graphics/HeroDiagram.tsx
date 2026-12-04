'use client'

export function HeroDiagram() {
  return (
    <svg
      viewBox="0 0 520 380"
      className="w-full h-auto min-w-[280px]"
      role="img"
      aria-label="Diagram: Code Voyagers advises, then builds websites, mobile apps, AI and design, then grows your business with marketing."
      style={{ fontSize: 'clamp(9px, 1.8vw, 11px)' }}
    >
      <defs>
        <path id="path-a-b" d="M 100 80 L 220 80" fill="none" stroke="none" />
        <path id="path-b-g" d="M 300 80 L 390 80" fill="none" stroke="none" />
        <path id="path-g-out" d="M 460 80 L 490 80 L 490 240 L 390 240" fill="none" stroke="none" />
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="var(--color-ink)" />
        </marker>
      </defs>

      {/* ADVISE block */}
      <rect x="10" y="55" width="90" height="50" rx="6" fill="var(--color-ink)" />
      <text x="55" y="77" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.08em" fill="var(--color-paper)">ADVISE</text>
      <text x="55" y="93" textAnchor="middle" fontSize="8" fontWeight="400" letterSpacing="0.05em" fill="var(--color-paper)" opacity="0.75">IT COUNSELING</text>

      {/* Arrow A→B */}
      <path d="M 100 80 L 215 80" stroke="var(--color-ink)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />

      {/* BUILD block */}
      <rect x="220" y="55" width="80" height="50" rx="6" fill="var(--color-ink)" />
      <text x="260" y="77" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.08em" fill="var(--color-paper)">BUILD</text>
      <text x="260" y="93" textAnchor="middle" fontSize="7" fontWeight="400" letterSpacing="0.03em" fill="var(--color-paper)" opacity="0.75">WEB · MOBILE · AI · DESIGN</text>

      {/* Arrow B→G */}
      <path d="M 300 80 L 385 80" stroke="var(--color-ink)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />

      {/* GROW block */}
      <rect x="390" y="55" width="80" height="50" rx="6" fill="var(--color-ink)" />
      <text x="430" y="77" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.08em" fill="var(--color-paper)">GROW</text>
      <text x="430" y="93" textAnchor="middle" fontSize="8" fontWeight="400" letterSpacing="0.05em" fill="var(--color-paper)" opacity="0.75">MARKETING</text>

      {/* Arrow GROW → down → result */}
      <path d="M 430 105 L 430 185 L 300 185" stroke="var(--color-ink)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />

      {/* Result block */}
      <rect x="130" y="162" width="170" height="46" rx="6" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
      <circle cx="150" cy="185" r="4" fill="var(--color-live)" />
      <text x="162" y="181" fontSize="9" fontWeight="700" letterSpacing="0.06em" fill="var(--color-ink)">YOUR BUSINESS,</text>
      <text x="162" y="196" fontSize="9" fontWeight="700" letterSpacing="0.06em" fill="var(--color-ink)">GROWING</text>

      {/* Animated dots */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .flow-dot { animation: flowMove 3s ease-in-out infinite; }
          .flow-dot-1 { animation-delay: 0s; offset-path: path('M 100 80 L 215 80'); }
          .flow-dot-2 { animation-delay: 0.5s; offset-path: path('M 300 80 L 385 80'); }
          .flow-dot-3 { animation-delay: 1s; offset-path: path('M 430 105 L 430 185 L 300 185'); }
          @keyframes flowMove {
            0% { opacity: 0; offset-distance: 0%; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; offset-distance: 100%; }
          }
        }
      `}</style>
      <circle r="3.5" fill="var(--color-ink)" className="flow-dot flow-dot-1" />
      <circle r="3.5" fill="var(--color-ink)" className="flow-dot flow-dot-2" />
      <circle r="3.5" fill="var(--color-live)" className="flow-dot flow-dot-3" />
    </svg>
  )
}
