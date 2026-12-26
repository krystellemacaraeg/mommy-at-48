import { useEffect, useMemo, useState } from 'react'
import { SECTIONS } from '../content'

const LANDSCAPE_PHOTOS = new Set([
  'family1',
  'family2',
  'family3',
  'familycollage',
  'family4',
  'family5',
  'family6',
  'family7',
  'family8',
])

const isLandscape = (file) => {
  const base = file.toLowerCase().replace(/\.[^.]+$/, '')
  return LANDSCAPE_PHOTOS.has(base)
}

function Clothespin() {
  return (
    <svg
      viewBox="0 0 22 52"
      className="w-5 h-12 drop-shadow-[0_3px_4px_rgba(60,30,10,0.35)] pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="woodClip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d8a978" />
          <stop offset="50%" stopColor="#bf8852" />
          <stop offset="100%" stopColor="#a06d3c" />
        </linearGradient>
      </defs>
      {/* Back prong */}
      <rect x="6" y="1" width="10" height="46" rx="2" fill="#8f5f34" />
      {/* Front prong */}
      <rect x="4" y="4" width="14" height="46" rx="2" fill="url(#woodClip)" />
      {/* Side split line */}
      <line x1="11" y1="18" x2="11" y2="49" stroke="#85562d" strokeWidth="1" opacity="0.6" />
      {/* Metal spring coil */}
      <rect x="3" y="21" width="16" height="4" rx="1.5" fill="#d9d9de" stroke="#8a8a95" strokeWidth="0.6" />
      <circle cx="11" cy="23" r="2.2" fill="#f0f0f5" stroke="#8a8a95" strokeWidth="0.6" />
    </svg>
  )
}

export default function Polaroids({ onBack }) {
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const photos = useMemo(
    () => SECTIONS.flatMap((s) => s.items.map(([file]) => file)),
    []
  )

  const stepLB = (dir) => {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx + dir + photos.length) % photos.length)
  }

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowLeft') stepLB(-1)
      if (e.key === 'ArrowRight') stepLB(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const renderRow = (copyKey) =>
    photos.map((file, i) => {
      const rot = (i % 2 === 0 ? -1 : 1) * (2 + (i % 3) * 1.4)
      const dropOffset = (i % 3) * 10
      const wide = isLandscape(file)

      return (
        <div
          key={`${copyKey}-${file}-${i}`}
          className="relative flex flex-col items-center shrink-0 mx-3 sm:mx-7"
          style={{ paddingTop: `${dropOffset}px` }}
        >
          {/* Clothespin overlapping the rope and top of polaroid */}
          <div className="relative z-20 -mb-6">
            <Clothespin />
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx(i)}
            className="hanging-polaroid relative z-10 bg-white p-2.5 pb-6 shadow-[0_14px_26px_rgba(91,42,69,0.28)] cursor-pointer border-0 transition-shadow hover:shadow-[0_18px_36px_rgba(214,87,127,0.45)]"
            style={{
              '--r': `${rot}deg`,
              '--sd': `${(3.6 + (i % 4) * 0.6).toFixed(1)}s`,
              '--d': `${-(i * 0.4).toFixed(1)}s`,
            }}
            aria-label={`View memory ${i + 1}`}
          >
            <span
              className={`block overflow-hidden bg-[#f3e6ec] ${
                wide
                  ? 'w-[220px] h-[155px] sm:w-[310px] sm:h-[215px]'
                  : 'w-[148px] h-[155px] sm:w-[205px] sm:h-[215px]'
              }`}
            >
              <img
                src={`/photos/${file}`}
                alt={`Memory ${i + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </span>
          </button>
        </div>
      )
    })

  return (
    <section className="fade-in fixed inset-0 z-20 flex flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_0,#fff2f7,#ffe1ed_55%,#eddcff)]">
      {/* Header */}
      <div className="text-center pt-8 sm:pt-10 px-4">
        <h2 className="font-script text-5xl sm:text-6xl text-rose m-0 leading-none">
          Our Memories
        </h2>
        <p className="italic text-lg mt-1 mb-0">
          Tap a picture to look closer
        </p>
      </div>

      {/* Moving Clothesline */}
      <div className="clothesline-wrap relative w-full overflow-hidden py-10">
        {/* Continuous twisted rope */}
        <div className="rope absolute inset-x-0 top-[58px] z-10 pointer-events-none" />

        {/* Two identical sets side-by-side for a seamless left-to-right loop */}
        <div className="clothesline-track relative z-10">
          <div className="flex items-start">{renderRow('a')}</div>
          <div className="flex items-start">{renderRow('b')}</div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="pb-8 pt-4 px-4 flex justify-center">
        <button className="btn" onClick={onBack}>
          Return to the music box
        </button>
      </div>

      {/* Lightbox (no caption) */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#2a0f1fd8] backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-plum text-xl cursor-pointer"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
          >
            &times;
          </button>
          <button
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-plum text-2xl cursor-pointer"
            onClick={(e) => {
              e.stopPropagation()
              stepLB(-1)
            }}
            aria-label="Previous"
          >
            &#8249;
          </button>
          <figure
            className="m-0 bg-white p-3 pb-7 shadow-2xl max-w-[min(94vw,720px)] -rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/photos/${photos[lightboxIdx]}`}
              alt={`Memory ${lightboxIdx + 1}`}
              className="block max-w-full max-h-[72vh] mx-auto"
            />
          </figure>
          <button
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-plum text-2xl cursor-pointer"
            onClick={(e) => {
              e.stopPropagation()
              stepLB(1)
            }}
            aria-label="Next"
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  )
}