export function SoundIcon({ muted }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      {muted ? (
        <>
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
    </svg>
  )
}

export function HeartIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

export function PawIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="7" cy="9" r="2.2" />
      <circle cx="12" cy="6.5" r="2.2" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M12 11.5c-3.2 0-5.5 2.3-5.5 4.8 0 1.8 1.4 3.2 3.2 3.2 1 0 1.8-.4 2.3-.4s1.3.4 2.3.4c1.8 0 3.2-1.4 3.2-3.2 0-2.5-2.3-4.8-5.5-4.8z" />
    </svg>
  )
}

export function FloralCorner({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-7 h-7 ${className}`} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((rot) => (
        <ellipse
          key={rot}
          cx="20"
          cy="11"
          rx="4.2"
          ry="7.5"
          fill="#ffc6da"
          stroke="#e6b86b"
          strokeWidth="0.6"
          transform={`rotate(${rot} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="4" fill="#ffd35c" />
    </svg>
  )
}

export function SpinningFlower({ cols, className }) {
  return (
    <div className={`deco ${className}`} aria-hidden="true">
      <svg viewBox="-80 -80 160 160" className="w-full h-full block overflow-visible">
        {cols.map(([r, petal, center, n], idx) => (
          <g key={idx}>
            {Array.from({ length: n }, (_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy={-r * 0.62}
                rx={r * 0.38}
                ry={r * 0.62}
                fill={petal}
                stroke="rgba(120,40,70,0.14)"
                strokeWidth="0.6"
                transform={`rotate(${(i * 360) / n})`}
              />
            ))}
            <circle r={r * 0.3} fill={center} />
            <circle r={r * 0.12} fill="#f3a93c" />
          </g>
        ))}
      </svg>
    </div>
  )
}