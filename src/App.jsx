import { useState } from 'react'
import MusicBox from './components/MusicBox'
import Polaroids from './components/Polaroids'
import Letter from './components/Letter'
import Finale from './components/Finale'
import Particles from './components/Particles'
import { SoundIcon, SpinningFlower } from './components/Icons'
import { playFinaleMusic, playMusic, resetMusic, toggleMusic } from './music'

export default function App() {
  const [scene, setScene] = useState('closed')
  const [muted, setMuted] = useState(false)
  const [burstKey, setBurstKey] = useState(0)

  const wind = () => {
    if (scene !== 'closed') return
    playMusic()
    setScene('winding')
    setTimeout(() => setScene('open'), 2200)
  }

  const returnToBox = () => {
    setScene('return')
  }

  const openEnvelope = () => {
    setScene('rising')
    setTimeout(() => setScene('envOpen'), 1500)
    setTimeout(() => setScene('letter'), 3000)
  }

  const goFinale = () => {
    setScene('finale')
    playFinaleMusic()
    setBurstKey((k) => k + 1)
  }

  const onToggleMute = () => {
    setMuted(toggleMusic())
  }

  const isBoxScene = ['closed', 'winding', 'open', 'return', 'rising', 'envOpen'].includes(scene)
  const boxOpen = scene !== 'closed' && scene !== 'winding'
  const glowOn = scene === 'open' || scene === 'return'

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <Particles glowOn={glowOn} confettiBurst={burstKey} rainSeconds={scene === 'finale' ? 9 : 0} />

      {/* Background Spinning Floral Decorations */}
      <SpinningFlower className="w-[230px] h-[230px] -left-24 -top-20" cols={[[56, '#ffc6da', '#fff3b0', 9], [34, '#ffe5ef', '#ffd35c', 8]]} />
      <SpinningFlower className="deco-rev w-[260px] h-[260px] -right-28 -bottom-24" cols={[[56, '#e3d0ff', '#fff3b0', 9], [34, '#fff', '#ffd35c', 8]]} />
      <SpinningFlower className="w-[150px] h-[150px] -right-12 top-[12%] opacity-35" cols={[[56, '#ffd9a8', '#fff3b0', 8], [30, '#fff', '#ffb347', 7]]} />
      <SpinningFlower className="deco-rev w-[170px] h-[170px] -left-16 bottom-[10%] opacity-35" cols={[[56, '#ffc6da', '#fff3b0', 7], [30, '#fff7', '#ffd35c', 7]]} />

      {scene !== 'closed' && (
        <button
          onClick={onToggleMute}
          aria-label="Mute or unmute music"
          className="fixed top-3 right-3 z-50 w-11 h-11 flex items-center justify-center rounded-full border border-[#e6b86b] bg-white/85 text-plum cursor-pointer shadow"
        >
          <SoundIcon muted={muted} />
        </button>
      )}

      {isBoxScene && (
        <main className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-4 py-8">
          <h1
            className={`font-script text-[1.9rem] leading-tight sm:text-4xl text-center text-rose sm:whitespace-nowrap m-0 mb-2 px-2 drop-shadow-[0_2px_14px_#fff] transition-opacity duration-700 ${
              boxOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            For the heart that makes our family whole...
          </h1>

          <MusicBox
            open={boxOpen}
            winding={scene === 'winding'}
            showEnv={scene === 'return' || scene === 'rising' || scene === 'envOpen'}
            riseEnv={scene === 'rising' || scene === 'envOpen'}
            openEnv={scene === 'envOpen'}
            onWind={wind}
            onOpenEnv={openEnvelope}
          />

          <p
            className={`sm:whitespace-nowrap text-center text-lg sm:text-2xl italic font-medium mt-6 sm:mt-7 min-h-[3.2em] px-2 drop-shadow-[0_1px_10px_#fff] transition-opacity duration-700 ${
              scene === 'open' || scene === 'return' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {scene === 'open' && 'Like flowers in a garden, our memories with you bloom endlessly.'}
            {scene === 'return' && 'One last little thing is waiting inside for you...'}
          </p>

          <div className="mt-4 h-14 flex items-center">
            {scene === 'closed' && (
              <button className="btn btn-pulse" onClick={wind}>
                Wind the music box
              </button>
            )}
            {scene === 'open' && (
              <button className="btn fade-in btn-pulse" onClick={() => setScene('photos')}>
                Discover what&apos;s inside
              </button>
            )}
            {scene === 'return' && (
              <button className="btn fade-in btn-pulse" onClick={openEnvelope}>
                Open your letter
              </button>
            )}
          </div>
        </main>
      )}

      {scene === 'photos' && <Polaroids onBack={returnToBox} />}
      {scene === 'letter' && <Letter onNext={goFinale} />}
      {scene === 'finale' && (
        <Finale
          onReplay={() => {
            resetMusic()
            setScene('closed')
          }}
          onWish={() => setBurstKey((k) => k + 1)}
        />
      )}
    </div>
  )
}