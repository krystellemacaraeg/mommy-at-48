import { HeartIcon } from './Icons'

const GARDEN_FLOWERS = [
  { x: 24, y: 138, h: 42, r: 11, col: '#ff8fb8', d: '0.1s', sd: '3.4s', n: 6 },
  { x: 58, y: 141, h: 66, r: 14, col: '#ffc2d9', d: '0.3s', sd: '4.1s', n: 7 },
  { x: 92, y: 137, h: 48, r: 12, col: '#ffffff', d: '0.5s', sd: '3.7s', n: 6 },
  { x: 126, y: 142, h: 74, r: 15, col: '#c7a6ff', d: '0.7s', sd: '4.6s', n: 7 },
  { x: 162, y: 138, h: 52, r: 12, col: '#ffd27a', d: '0.9s', sd: '3.2s', n: 6 },
  { x: 196, y: 141, h: 78, r: 15, col: '#ff6f9f', d: '1.0s', sd: '4.8s', n: 7 },
  { x: 230, y: 139, h: 54, r: 12, col: '#ffb3c9', d: '1.2s', sd: '3.9s', n: 6 },
  { x: 264, y: 142, h: 68, r: 14, col: '#ffffff', d: '1.35s', sd: '4.3s', n: 7 },
  { x: 298, y: 138, h: 46, r: 11, col: '#c7a6ff', d: '1.5s', sd: '3.5s', n: 6 },
  { x: 334, y: 141, h: 62, r: 13, col: '#ff8fb8', d: '1.65s', sd: '4.2s', n: 6 },
]

const BUTTERFLIES = [
  { cls: 'b1', c1: '#ff8fb8', c2: '#fff' },
  { cls: 'b2', c1: '#ffd27a', c2: '#fff' },
  { cls: 'b3', c1: '#c7a6ff', c2: '#fff' },
  { cls: 'b4', c1: '#7fd6ff', c2: '#fff' },
  { cls: 'b5', c1: '#ff9ed0', c2: '#ffe9a8' },
]

const TWINKLES = [
  [32, 26], [78, 18], [134, 34], [190, 20], [244, 32],
  [308, 22], [344, 48], [60, 62], [156, 54], [272, 64],
]

function SvgFlower({ cx = 0, cy = 0, r, petal, center = '#ffd35c', n = 6 }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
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
  )
}

export default function MusicBox({ open, winding, showEnv, riseEnv, openEnv, onWind, onOpenEnv }) {
  return (
    <div className={`relative w-[min(78vw,370px)] sm:w-[370px] mt-16 sm:mt-28 mr-6 sm:mr-0 ${open ? 'garden-open' : ''}`}>
      <div className={winding ? 'box-shake' : ''}>
        {/* Lid + Garden viewport */}
        <div className="relative h-[148px] [perspective:1400px] [perspective-origin:50%_50%]">
          <div className="absolute inset-0 bg-[#f6e7ff] shadow-[inset_0_0_0_4px_#e8bd6a,inset_0_0_0_7px_#f9d9e4]">
            <div className="absolute inset-[7px_7px_0_7px] overflow-hidden">
              <svg viewBox="0 0 370 150" preserveAspectRatio="xMidYMax slice" className="w-full h-full block" aria-hidden="true">
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fbeaff" />
                    <stop offset="1" stopColor="#ffe6ee" />
                  </linearGradient>
                  <radialGradient id="sunGlow">
                    <stop offset="0" stopColor="#fff6c8" />
                    <stop offset="1" stopColor="#fff6c800" />
                  </radialGradient>
                </defs>
                <rect width="370" height="150" fill="url(#skyGrad)" />
                <circle cx="290" cy="42" r="54" fill="url(#sunGlow)" />
                <path d="M0 104 Q60 78 130 100 T270 94 T370 100 V150H0Z" fill="#dccaf6" />
                <path d="M0 118 Q90 98 180 118 T370 112 V150H0Z" fill="#bfe6c4" />
                <path d="M0 132 Q70 120 150 132 T300 128 T370 132 V150H0Z" fill="#8fd49c" />

                {GARDEN_FLOWERS.map((f) => (
                  <g key={f.x} transform={`translate(${f.x} ${f.y})`}>
                    <g className="grow" style={{ '--d': f.d }}>
                      <g className="sway" style={{ '--sd': f.sd }}>
                        <path
                          d={`M0 0 C-3 ${-f.h * 0.35} 3 ${-f.h * 0.7} 0 ${-f.h}`}
                          stroke="#4fae6a"
                          strokeWidth="2.4"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <ellipse cx="-7" cy={-f.h * 0.34} rx="7.5" ry="2.7" fill="#5dbb78" transform={`rotate(-28 -7 ${-f.h * 0.34})`} />
                        <ellipse cx="7" cy={-f.h * 0.5} rx="7.5" ry="2.7" fill="#5dbb78" transform={`rotate(208 7 ${-f.h * 0.5})`} />
                        <SvgFlower cy={-f.h} r={f.r} petal={f.col} n={f.n} />
                      </g>
                    </g>
                  </g>
                ))}

                {TWINKLES.map(([x, y], i) => (
                  <path
                    key={i}
                    className="tw"
                    style={{ '--d': `${(i * 0.25).toFixed(2)}s`, transformBox: 'fill-box', transformOrigin: 'center' }}
                    fill="#fff2a8"
                    d={`M${x} ${y - 4}L${x + 1.3} ${y - 1.3}L${x + 4} ${y}L${x + 1.3} ${y + 1.3}L${x} ${y + 4}L${x - 1.3} ${y + 1.3}L${x - 4} ${y}L${x - 1.3} ${y - 1.3}Z`}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* 3D Animated Lid */}
          <div className={`lid-3d absolute inset-0 z-10 ${open ? 'is-open' : ''}`}>
            <div className="lid-face bg-[linear-gradient(165deg,#ffc7da,#f78fb3_60%,#ee7aa0)] shadow-[inset_0_0_0_4px_#f3cf86,inset_0_0_0_7px_#ffd9e6]">
              <svg viewBox="0 0 370 148" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden="true">
                <g stroke="#e7b857" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.95">
                  <path d="M24 118 C40 80 70 112 98 78 C112 62 130 70 142 74" />
                  <path d="M346 118 C330 80 300 112 272 78 C258 62 240 70 228 74" />
                  <path d="M20 30 C34 44 52 36 62 22" />
                  <path d="M350 30 C336 44 318 36 308 22" />
                </g>
                <SvgFlower cx={70} cy={96} r={19} petal="#ffe3ee" />
                <SvgFlower cx={300} cy={96} r={19} petal="#ffe3ee" />
                <SvgFlower cx={40} cy={60} r={12} petal="#fff" n={5} />
                <SvgFlower cx={330} cy={60} r={12} petal="#fff" n={5} />
                <SvgFlower cx={185} cy={70} r={45} petal="#fff6fa" n={9} />
                <SvgFlower cx={185} cy={70} r={28} petal="#ffc6da" n={8} />
                <SvgFlower cx={185} cy={70} r={13} petal="#fff" center="#e8a33a" n={6} />
              </svg>
            </div>
            <div className="lid-face lid-back">
              <svg viewBox="0 0 370 148" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden="true">
                <ellipse cx="185" cy="74" rx="96" ry="46" fill="#fff" opacity="0.7" stroke="#e7b857" strokeWidth="3" />
                <ellipse cx="185" cy="74" rx="86" ry="38" fill="#fbeaff" opacity="0.85" />
                <SvgFlower cx={185} cy={74} r={22} petal="#ffc6da" n={8} />
                <path d="M140 74h-60M230 74h60" stroke="#e7b857" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Gold Seam */}
          <div className="absolute -inset-x-[1px] -bottom-1 h-[9px] rounded-[3px] z-20 bg-[linear-gradient(#fff0b8,#d9a84e_55%,#b98630)] shadow-[0_2px_4px_#0003]" />

          {/* Butterflies */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {BUTTERFLIES.map((b) => (
              <div key={b.cls} className={`bfly ${b.cls}`}>
                <svg viewBox="0 0 40 30">
                  <g fill={b.c1}>
                    <path d="M20 15C26 0 40 2 38 14C37 22 28 24 20 15Z" />
                    <path d="M20 16C28 18 34 28 27 28C22 28 20 22 20 16Z" />
                    <g transform="translate(40 0) scale(-1 1)">
                      <path d="M20 15C26 0 40 2 38 14C37 22 28 24 20 15Z" />
                      <path d="M20 16C28 18 34 28 27 28C22 28 20 22 20 16Z" />
                    </g>
                  </g>
                  <circle cx="20" cy="15" r="2.6" fill="#7a3a58" opacity="0.7" />
                  <circle cx="29" cy="9" r="2.4" fill={b.c2} opacity="0.85" />
                  <circle cx="11" cy="9" r="2.4" fill={b.c2} opacity="0.85" />
                </svg>
              </div>
            ))}

            {/* Glowing Clickable Envelope */}
            {showEnv && (
              <div
                role="button"
                tabIndex={0}
                aria-label="Open your letter"
                onClick={() => !openEnv && onOpenEnv?.()}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && !openEnv) onOpenEnv?.()
                }}
                className={`group pointer-events-auto select-none cursor-pointer absolute left-1/2 bottom-4 w-[104px] h-[68px] -ml-[52px] z-30 transition-all duration-300 ease-out [perspective:700px] ${
                  riseEnv
                    ? 'env-rise duration-[1600ms]'
                    : 'env-glow hover:scale-110 hover:-translate-y-2 hover:-rotate-2 hover:drop-shadow-[0_10px_22px_rgba(255,143,184,0.85)] active:scale-95'
                }`}
              >
                <div className="relative w-full h-full">
                  {/* Envelope Back */}
                  <div className="absolute inset-0 rounded bg-[#ee8fb0] shadow-[0_6px_14px_#7b2c5255] z-0" />

                  {/* Three Lined Letters fanning out cleanly from inside the pocket */}
                  <div
                    className={`absolute inset-[10%_15%_12%_15%] origin-bottom rounded-[2px] border border-[#f0cfdb] bg-[repeating-linear-gradient(#fffdf8_0_5px,#f0cfdb_5px_6px)] shadow-sm transition-all duration-1000 z-[4] ${
                      openEnv ? '-translate-y-8 -rotate-[14deg] delay-300' : ''
                    }`}
                  />
                  <div
                    className={`absolute inset-[10%_15%_12%_15%] origin-bottom rounded-[2px] border border-[#f0cfdb] bg-[repeating-linear-gradient(#fffdf8_0_5px,#f0cfdb_5px_6px)] shadow-sm transition-all duration-1000 z-[5] ${
                      openEnv ? '-translate-y-10 delay-200' : ''
                    }`}
                  />
                  <div
                    className={`absolute inset-[10%_15%_12%_15%] origin-bottom rounded-[2px] border border-[#f0cfdb] bg-[repeating-linear-gradient(#fffdf8_0_5px,#f0cfdb_5px_6px)] shadow-sm transition-all duration-1000 z-[6] ${
                      openEnv ? '-translate-y-8 rotate-[14deg] delay-300' : ''
                    }`}
                  />

                  {/* Envelope Front Pocket */}
                  <div className="absolute inset-0 rounded bg-[linear-gradient(135deg,#ffd6e3,#ffb3ca)] [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)] z-10" />

                  {/* Top Flap */}
                  <div
                    className={`absolute inset-0 rounded bg-[linear-gradient(#ff9fbe,#f6799f)] [clip-path:polygon(0_0,100%_0,50%_64%)] origin-top transition-transform duration-700 ${
                      openEnv ? '[transform:rotateX(180deg)] z-[1]' : 'z-20'
                    }`}
                  >
                    {/* Wax Heart Seal (fades out as the flap opens) */}
                    <span
                      className={`absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 text-[#b82d5a] transition-opacity duration-300 ${
                        openEnv ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <HeartIcon className="w-5 h-5" />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Base */}
        <div className="relative h-[100px] rounded-b-2xl bg-[linear-gradient(#f79bbb,#e97aa1)] shadow-[inset_0_0_0_4px_#f3cf86,inset_0_0_0_7px_#ffd9e6,0_18px_28px_-10px_#7b2c5266] z-10">
          <svg viewBox="0 0 370 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden="true">
            <rect x="46" y="16" width="278" height="58" rx="14" fill="#ffe7f0" opacity="0.55" stroke="#e7b857" strokeWidth="2.5" />
            <text x="185" y="56" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="38" fill="#b8862f">
              For Mommy
            </text>
            <SvgFlower cx={30} cy={45} r={11} petal="#ffe3ee" />
            <SvgFlower cx={340} cy={45} r={11} petal="#ffe3ee" />
            {Array.from({ length: 9 }, (_, i) => (
              <SvgFlower key={i} cx={28 + i * 39.3} cy={83} r={5.5} petal={i % 2 ? '#fff' : '#ffd6e6'} n={5} />
            ))}
          </svg>
          {/* Gold feet */}
          <div className="absolute -bottom-[9px] left-[9%] w-7 h-3 rounded-b-full bg-[linear-gradient(#f3cf86,#b98630)]" />
          <div className="absolute -bottom-[9px] right-[9%] w-7 h-3 rounded-b-full bg-[linear-gradient(#f3cf86,#b98630)]" />
        </div>

        {/* Golden Winding Key */}
        <button
          onClick={onWind}
          disabled={open || winding}
          aria-label="Wind the music box"
          className={`absolute -right-10 sm:-right-12 bottom-7 w-14 h-16 sm:w-16 sm:h-20 border-0 bg-transparent p-0 cursor-pointer z-20 drop-shadow ${
            !open && !winding ? 'key-pulse' : ''
          } ${winding ? 'key-spin' : ''}`}
        >
          <svg viewBox="0 0 60 100" className="w-full h-full block origin-[0_50%]" aria-hidden="true">
            <defs>
              <linearGradient id="goldKey" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff0b8" />
                <stop offset="0.5" stopColor="#e0ac4a" />
                <stop offset="1" stopColor="#b98630" />
              </linearGradient>
            </defs>
            <rect x="0" y="45" width="30" height="10" rx="4" fill="url(#goldKey)" />
            <ellipse cx="44" cy="22" rx="13" ry="19" fill="url(#goldKey)" />
            <ellipse cx="44" cy="78" rx="13" ry="19" fill="url(#goldKey)" />
            <ellipse cx="44" cy="22" rx="6" ry="11" fill="#ffd9e6" />
            <ellipse cx="44" cy="78" rx="6" ry="11" fill="#ffd9e6" />
            <circle cx="34" cy="50" r="9" fill="url(#goldKey)" />
          </svg>
        </button>
      </div>
    </div>
  )
}