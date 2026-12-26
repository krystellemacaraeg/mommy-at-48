import { useState } from 'react'
import { FINALE } from '../content'
import { FloralCorner, HeartIcon, PawIcon, SpinningFlower } from './Icons'

const BUNTING_COLORS = ['#ffb3cc', '#ffe3a3', '#d8c2ff', '#ffd6e6', '#fff3c4', '#ffc6da']

function Bunting() {
  // Exact quadratic Bezier point along M0 12 Q600 68 1200 12
  const ropeY = (x) => {
    const t = x / 1200
    const y0 = 12, y1 = 68, y2 = 12
    return (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2
  }

  const count = 14
  const step = 1200 / count

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-10 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1200 95" preserveAspectRatio="none" className="w-full h-16 sm:h-20 block">
        <path
          d="M0 12 Q600 68 1200 12"
          fill="none"
          stroke="#d9a84e"
          strokeWidth="2.5"
        />
        {Array.from({ length: count }, (_, i) => {
          const x1 = i * step + 10
          const x2 = x1 + step - 20
          const mid = (x1 + x2) / 2
          const y1 = ropeY(x1)
          const y2 = ropeY(x2)
          const yMid = ropeY(mid)
          return (
            <polygon
              key={i}
              points={`${x1},${y1} ${x2},${y2} ${mid},${yMid + 48}`}
              fill={BUNTING_COLORS[i % BUNTING_COLORS.length]}
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinejoin="round"
              opacity="0.94"
            />
          )
        })}
      </svg>
    </div>
  )
}

function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
  )
}

function BirthdayCake({ blown }) {
  return (
    <div className="relative flex flex-col items-center my-4">
      {/* Warm candlelight glow */}
      {!blown && (
        <div className="pointer-events-none absolute top-2 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,0.45),transparent_70%)] blur-md" />
      )}

      <svg
        viewBox="0 0 320 265"
        className="relative z-10 w-[280px] sm:w-[320px] drop-shadow-[0_14px_24px_rgba(91,42,69,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffeaf2" />
            <stop offset="100%" stopColor="#ffb8d0" />
          </linearGradient>
          <linearGradient id="tierBot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffa5c3" />
            <stop offset="100%" stopColor="#e66b95" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c48e32" />
            <stop offset="35%" stopColor="#fff0b8" />
            <stop offset="55%" stopColor="#e6b85c" />
            <stop offset="100%" stopColor="#b88329" />
          </linearGradient>
          <linearGradient id="candleGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe9a8" />
            <stop offset="50%" stopColor="#e2b053" />
            <stop offset="100%" stopColor="#b8822b" />
          </linearGradient>
          <linearGradient id="berryGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6b8b" />
            <stop offset="100%" stopColor="#d6385f" />
          </linearGradient>
        </defs>

        {/* === CANDLE STICKS, WICKS & FLAMES (locked inside SVG) === */}
        {[135, 192].map((cx) => (
          <g key={`c-${cx}`}>
            {/* Candle pick into cake */}
            <rect x={cx - 2.5} y="92" width="5" height="14" rx="2" fill="#e6be6c" />
            {/* Wick (anchored into the top of 4 and 8) */}
            <line x1={cx} y1="45" x2={cx} y2="57" stroke="#5b3a2e" strokeWidth="2.5" strokeLinecap="round" />
            {/* Flame or smoke */}
            {blown ? (
              <path
                d={`M${cx} 44 Q${cx - 5} 35 ${cx + 3} 27 T${cx - 2} 15`}
                fill="none"
                stroke="#b09aa6"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.65"
              />
            ) : (
              <g className="animate-pulse">
                <ellipse cx={cx} cy="33" rx="11" ry="15" fill="#ffd97d" opacity="0.35" />
                <path
                  d={`M${cx} 15 C${cx + 7} 25 ${cx + 9} 32 ${cx + 9} 37 A9 9 0 0 1 ${cx - 9} 37 C${cx - 9} 32 ${cx - 7} 25 ${cx} 15Z`}
                  fill="#ff9e2c"
                />
                <path
                  d={`M${cx} 24 C${cx + 4} 30 ${cx + 5} 34 ${cx + 5} 37 A5 5 0 0 1 ${cx - 5} 37 C${cx - 5} 34 ${cx - 4} 30 ${cx} 24Z`}
                  fill="#fff7bf"
                />
              </g>
            )}
          </g>
        ))}

        {/* Perfectly aligned "4" and "8" */}
        <g
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="bold"
          fontSize="56"
          textAnchor="middle"
          fill="url(#candleGold)"
          stroke="#9e6d1f"
          strokeWidth="1.2"
          style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
        >
          <text x="128" y="96">4</text>
          <text x="192" y="96">8</text>
        </g>

        {/* === TOP TIER === */}
        <rect x="82" y="102" width="156" height="58" rx="12" fill="url(#tierTop)" />
        {/* Frosted drips */}
        <path
          d="M82 115 Q92 132 102 116 T122 120 T142 124 T162 118 T182 122 T202 117 T222 121 T238 115 V110 Q238 98 224 98 H96 Q82 98 82 110 Z"
          fill="#fffaf6"
        />
        {/* Top cream piping border */}
        {[92, 108, 124, 140, 156, 172, 188, 204, 220, 232].map((cx) => (
          <circle key={`tp-${cx}`} cx={cx} cy="100" r="5" fill="#fff7f0" stroke="#f2cfd9" strokeWidth="0.6" />
        ))}
        {/* Pastel sprinkles on top tier */}
        {[
          [100, 106, -25, '#ff8fb1'], [132, 110, 35, '#ffd166'], [152, 105, -15, '#c8a8ff'],
          [178, 111, 20, '#ff8fb1'], [205, 106, -40, '#ffd166'], [118, 104, 50, '#7bd3ea'],
          [190, 104, 10, '#c8a8ff'],
        ].map(([x, y, rot, col], i) => (
          <rect
            key={`sp-${i}`}
            x={x}
            y={y}
            width="6"
            height="2.2"
            rx="1"
            fill={col}
            transform={`rotate(${rot} ${x} ${y})`}
          />
        ))}
        {/* Gold pearls along bottom of top tier */}
        {Array.from({ length: 13 }, (_, i) => 88 + i * 12).map((cx) => (
          <circle key={`gp1-${cx}`} cx={cx} cy="158" r="3.2" fill="#f5d282" stroke="#c48e32" strokeWidth="0.6" />
        ))}

        {/* === BOTTOM TIER === */}
        <rect x="46" y="158" width="228" height="68" rx="14" fill="url(#tierBot)" />
        {/* Frosted drips */}
        <path
          d="M46 173 Q62 194 76 175 T106 180 T136 186 T166 176 T196 184 T226 176 T256 184 T274 173 V166 Q274 156 260 156 H60 Q46 156 46 166 Z"
          fill="#fff5ec"
        />
        {/* Delicate scalloped cream lace swag */}
        <path
          d="M48 198 Q70 214 92 198 T136 198 T180 198 T224 198 T272 198"
          fill="none"
          stroke="#ffe5ee"
          strokeWidth="2.5"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        {/* Rosette flowers along bottom tier */}
        {[72, 116, 160, 204, 248].map((cx) => (
          <g key={`rs-${cx}`} transform={`translate(${cx} 206)`}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle
                key={a}
                cx={Math.cos((a * Math.PI) / 180) * 5.2}
                cy={Math.sin((a * Math.PI) / 180) * 5.2}
                r="4.2"
                fill="#ffe6ef"
              />
            ))}
            <circle r="3.4" fill="#ffd166" />
          </g>
        ))}
        {/* Cream pearls along base of bottom tier */}
        {Array.from({ length: 17 }, (_, i) => 56 + i * 13).map((cx) => (
          <circle key={`bp-${cx}`} cx={cx} cy="224" r="4" fill="#fffaf4" stroke="#ecc7d4" strokeWidth="0.6" />
        ))}

        {/* === GOLD PEDESTAL CAKE STAND === */}
        <ellipse cx="160" cy="230" rx="134" ry="11" fill="url(#goldGrad)" />
        <ellipse cx="160" cy="227" rx="126" ry="7" fill="#fff5cc" opacity="0.45" />
        <rect x="136" y="238" width="48" height="14" rx="5" fill="#c48e32" />
        <ellipse cx="160" cy="253" rx="54" ry="7" fill="url(#goldGrad)" />
      </svg>
    </div>
  )
}

export default function Finale({ onReplay, onWish }) {
  const [blown, setBlown] = useState(false)

  const blowOut = () => {
    setBlown(true)
    onWish?.()
  }

  return (
    <section className="fade-in fixed inset-0 z-20 overflow-y-auto overflow-x-hidden text-center px-4 pt-16 sm:pt-20 pb-20 bg-[radial-gradient(circle_at_50%_10%,#fff8dc,#ffdbe9_42%,#e8d5ff)]">
      {/* Festive bunting garland */}
      <Bunting />

      {/* Background spinning corner flowers */}
      <SpinningFlower className="w-[210px] h-[210px] -left-24 top-16 opacity-35" cols={[[56, '#ffc6da', '#fff3b0', 9], [34, '#ffe5ef', '#ffd35c', 8]]} />
      <SpinningFlower className="deco-rev w-[230px] h-[230px] -right-24 bottom-10 opacity-35" cols={[[56, '#e3d0ff', '#fff3b0', 9], [34, '#fff', '#ffd35c', 8]]} />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Heading with sparkles */}
        <div className="relative inline-block">
          <Sparkle className="w-6 h-6 text-[#e6b86b] absolute -left-6 sm:-left-8 top-2 animate-pulse" />
          <Sparkle className="w-5 h-5 text-rose absolute -right-5 sm:-right-7 top-6 animate-pulse" />
          <h2 className="m-0 font-script text-5xl sm:text-7xl leading-none text-rose drop-shadow-[0_3px_18px_#fff]">
            {FINALE.headline}
          </h2>
        </div>

        <div className="font-script text-4xl sm:text-5xl text-[#b8862f] mt-1">{FINALE.honoree}</div>

        <div className="inline-flex items-center gap-3 mt-2 mb-7">
          <span className="h-px w-10 bg-[#d9a84e]/70" />
          <span className="italic text-xl tracking-wide text-plum">{FINALE.date}</span>
          <span className="h-px w-10 bg-[#d9a84e]/70" />
        </div>

        {/* Ornate Keepsake Photo Frame */}
        <figure className="relative max-w-[min(92vw,540px)] mx-auto mb-10 p-4 sm:p-5 bg-[linear-gradient(#fffdf8,#fff5ec)] rounded-md shadow-[0_22px_55px_rgba(107,45,74,0.28)] -rotate-1">
          <div className="pointer-events-none absolute inset-[8px] rounded-sm border-[1.5px] border-[#e6b86b]" />
          <FloralCorner className="absolute left-1.5 top-1.5 w-8 h-8 z-10" />
          <FloralCorner className="absolute right-1.5 top-1.5 w-8 h-8 rotate-90 z-10" />
          <FloralCorner className="absolute left-1.5 bottom-1.5 -rotate-90 z-10" />
          <FloralCorner className="absolute right-1.5 bottom-1.5 rotate-180 z-10" />
          <img
            src={`/photos/${FINALE.photo}`}
            alt="Our family"
            className="block w-full rounded-[2px] border border-[#f3d4df]"
          />
        </figure>

        {/* Illustrated Cake */}
        <BirthdayCake blown={blown} />

        {blown ? (
          <p className="fade-in italic font-semibold text-2xl text-rose mb-8">
            May all your wishes come true.
          </p>
        ) : (
          <button className="btn btn-pulse mb-8" onClick={blowOut}>
            Make a wish and blow
          </button>
        )}

        {/* Love section (no card background) */}
        <div className="relative mx-auto max-w-xl px-4 py-4">
          <h4 className="italic font-semibold text-xl mt-0 mb-3 text-plum">With all our love</h4>
          <div className="flex flex-wrap justify-center gap-2.5">
            {FINALE.people.map((n) => (
              <span
                key={n}
                className="px-4 py-1.5 rounded-full bg-[linear-gradient(#fffdf8,#ffeef4)] border border-[#e6b86b] font-semibold text-xl shadow-sm"
              >
                {n}
              </span>
            ))}
          </div>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-[#e6b86b]/50" />
            <HeartIcon className="w-4 h-4 text-rose/70" />
            <span className="h-px w-16 bg-[#e6b86b]/50" />
          </div>

          <h4 className="italic font-semibold text-xl mt-0 mb-3 text-plum">and our fur babies</h4>
          <div className="flex flex-wrap justify-center gap-2.5">
            {FINALE.pets.map((n) => (
              <span
                key={n}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[linear-gradient(#fff9ea,#ffefc6)] border border-[#e6b86b] font-semibold text-xl shadow-sm"
              >
                <PawIcon className="w-4 h-4 text-[#b8862f]" />
                {n}
              </span>
            ))}
          </div>
        </div>

        <p className="font-script text-5xl sm:text-6xl text-rose mt-10 mb-5 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2.5 drop-shadow-[0_2px_10px_#fff]">
          <span>{FINALE.love}</span>
          <HeartIcon className="w-8 h-8 shrink-0" />
        </p>

        <div>
          <button className="btn" onClick={onReplay}>
            Play it again
          </button>
        </div>
      </div>
    </section>
  )
}