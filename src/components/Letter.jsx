import { useEffect, useState } from 'react'
import { LETTERS } from '../content'
import { FloralCorner, HeartIcon } from './Icons'

export default function Letter({ onNext }) {
  const [activeIdx, setActiveIdx] = useState(null)
  const [read, setRead] = useState(() => new Set())

  const openLetter = (i) => {
    setActiveIdx(i)
    setRead((prev) => new Set(prev).add(i))
  }

  useEffect(() => {
    if (activeIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIdx])

  const activeLetter = activeIdx !== null ? LETTERS[activeIdx] : null
  const tilts = ['-rotate-2', 'rotate-0', 'rotate-2']

  return (
    <>
      <section className="fade-in fixed inset-0 z-20 overflow-y-auto flex flex-col items-center justify-between px-4 py-8 sm:py-12 bg-[radial-gradient(circle_at_50%_15%,#fff2f7,#ffe1ed_55%,#eddcff)]">
        {/* Header */}
        <div className="text-center">
          <h2 className="font-script text-5xl sm:text-6xl text-rose m-0 leading-none">
            Three Letters for You
          </h2>
          <p className="italic text-lg sm:text-xl mt-1 mb-0">
            Tap a letter to open and read
          </p>
        </div>

        {/* Three side-by-side letters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7 w-full max-w-4xl my-8 px-2 items-center">
          {LETTERS.map((letter, i) => {
            const isRead = read.has(i)
            return (
              <button
                key={letter.from}
                type="button"
                onClick={() => openLetter(i)}
                className={`group relative flex flex-col items-center text-left w-full rounded-md bg-[linear-gradient(#fffdf8,#fff4ea)] px-5 py-7 shadow-[0_14px_30px_rgba(91,42,69,0.22)] border-0 cursor-pointer transition-all duration-300 ${tilts[i]} hover:rotate-0 hover:-translate-y-3 hover:scale-105 hover:shadow-[0_24px_48px_rgba(214,87,127,0.38)]`}
              >
                {/* Gold inner frame */}
                <div className="pointer-events-none absolute inset-[7px] rounded-sm border border-[#e6b86b]" />
                <FloralCorner className="absolute left-2.5 top-2.5 w-5 h-5" />
                <FloralCorner className="absolute right-2.5 top-2.5 w-5 h-5 rotate-90" />

                {/* Decorative mini greeting & preview lines */}
                <div className="w-full pt-3 pb-4">
                  <p className="font-script text-3xl text-rose m-0 mb-2 leading-none">
                    {letter.greeting}
                  </p>
                  <p className="text-sm leading-relaxed text-plum/65 line-clamp-4 m-0 font-medium">
                    {letter.body.join(' ')}
                  </p>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-[#e6b86b]/50 my-2" />

                {/* Sister name label */}
                <div className="flex items-center justify-between w-full pt-1">
                  <span className="inline-flex items-center gap-1.5 font-script text-3xl text-rose leading-none">
                    {letter.from}
                  </span>
                  {isRead && (
                    <span className="text-rose" title="Read">
                      <HeartIcon className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Bottom button */}
        <div className="pb-2">
          <button
            className={`btn ${read.size === LETTERS.length ? 'btn-pulse' : ''}`}
            onClick={onNext}
          >
            Make a wish
          </button>
        </div>
      </section>

      {/* Enlarged letter modal (rendered outside the section so mobile fixed positioning works properly) */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto flex p-4 py-10 bg-[radial-gradient(circle,#2a0f1f66,#2a0f1fd9)] backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="fade-in m-auto flex flex-col items-center gap-6 w-[min(94vw,580px)]"
            onClick={(e) => e.stopPropagation()}
          >
            <article className="relative w-full rounded-md bg-[linear-gradient(#fffdf8,#fff4ea)] px-5 sm:px-10 py-8 sm:py-10 shadow-[0_28px_80px_#000a]">
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close letter"
                className="absolute top-2.5 right-2.5 sm:-top-3.5 sm:-right-3.5 w-10 h-10 rounded-full bg-white border border-[#e6b86b] text-plum text-xl shadow cursor-pointer hover:scale-105 transition"
              >
                &times;
              </button>

              <div className="pointer-events-none absolute inset-[9px] rounded-sm border-[1.5px] border-[#e6b86b]" />
              <FloralCorner className="absolute left-3 top-3" />
              <FloralCorner className="absolute right-3 top-3 rotate-90" />
              <FloralCorner className="absolute left-3 bottom-3 -rotate-90" />
              <FloralCorner className="absolute right-3 bottom-3 rotate-180" />

              <h3 className="font-script text-4xl sm:text-5xl text-rose m-0 mb-3 leading-none pr-8">
                {activeLetter.greeting}
              </h3>

              {activeLetter.body.map((p, i) => (
                <p key={i} className="text-lg sm:text-[22px] leading-relaxed mb-3.5 font-medium">
                  {p}
                </p>
              ))}

              <p className="text-lg sm:text-xl italic mt-6 mb-0">{activeLetter.closing}</p>
              <p className="font-script text-4xl sm:text-[42px] text-rose m-0 leading-tight">
                {activeLetter.from}
              </p>
            </article>

            <button className="btn" onClick={() => setActiveIdx(null)}>
              Back to letters
            </button>
          </div>
        </div>
      )}
    </>
  )
}