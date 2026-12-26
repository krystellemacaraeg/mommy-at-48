let ac, master, bus, timer, au, muted = false

const midi = (n) => {
  const m = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
  const x = /^([A-G])(#?)(\d)$/.exec(n)
  return 12 * (+x[3] + 1) + m[x[1]] + (x[2] ? 1 : 0)
}
const hz = (n) => 440 * Math.pow(2, (midi(n) - 69) / 12)

function ensureAudio() {
  if (ac) return
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  ac = new AC()
  master = ac.createGain()
  master.gain.value = muted ? 0 : 0.55

  const dl = ac.createDelay(1)
  dl.delayTime.value = 0.27
  const fb = ac.createGain()
  fb.gain.value = 0.38
  const lp = ac.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 3200
  const wet = ac.createGain()
  wet.gain.value = 0.35

  master.connect(ac.destination)
  master.connect(dl)
  dl.connect(lp)
  lp.connect(fb)
  fb.connect(dl)
  lp.connect(wet)
  wet.connect(ac.destination)
}

function ring(f, t, dur, vol, out) {
  const g = ac.createGain()
  g.connect(out)
  ;[
    [1, 1],
    [2, 0.3],
    [4.1, 0.1],
  ].forEach(([m, a], i) => {
    const o = ac.createOscillator()
    o.type = 'sine'
    o.frequency.value = f * m
    const og = ac.createGain()
    og.gain.value = a
    o.connect(og)
    og.connect(g)
    o.start(t)
    o.stop(t + dur / (i === 2 ? 4 : 1) + 0.1)
  })
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(vol, t + 0.004)
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
}

function canon() {
  const CH = [
    ['D4', 'F#4', 'A4', 'D5'],
    ['A3', 'C#4', 'E4', 'A4'],
    ['B3', 'D4', 'F#4', 'B4'],
    ['F#3', 'A3', 'C#4', 'F#4'],
    ['G3', 'B3', 'D4', 'G4'],
    ['D4', 'F#4', 'A4', 'D5'],
    ['G3', 'B3', 'D4', 'G4'],
    ['A3', 'C#4', 'E4', 'A4'],
  ]
  const MEL = ['F#5', 'E5', 'D5', 'C#5', 'B4', 'A4', 'B4', 'C#5']
  const PAT = [0, 1, 2, 3, 2, 1, 2, 3]
  const e = 0.31
  const ev = []
  CH.forEach((c, i) => {
    PAT.forEach((p, k) => ev.push([(i * 8 + k) * e, hz(c[p]), 0.2, 1.7]))
    ev.push([i * 8 * e, hz(MEL[i]), 0.3, 2.6])
    ev.push([i * 8 * e, hz(c[0]) / 2, 0.16, 2.4])
  })
  return { ev, len: 64 * e }
}

function birthday() {
  const N = 'G4 G4 A4 G4 C5 B4 G4 G4 A4 G4 D5 C5 G4 G4 G5 E5 C5 B4 A4 F5 F5 E5 C5 D5 C5'.split(' ')
  const D = [0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2]
  const b = 0.5
  const ev = []
  let t = 0
  N.forEach((n, i) => {
    ev.push([t * b, hz(n), 0.32, 2.4])
    t += D[i]
  })
  return { ev, len: t * b + 3 }
}

function stopMusic(fade = 0.8) {
  clearTimeout(timer)
  if (bus && ac) {
    const b = bus
    b.gain.cancelScheduledValues(ac.currentTime)
    b.gain.setValueAtTime(b.gain.value, ac.currentTime)
    b.gain.linearRampToValueAtTime(0, ac.currentTime + fade)
  }
}

function playTrack(tr, loop, fadeIn = 0) {
  if (!ac) return
  stopMusic(0.8)
  const my = (bus = ac.createGain())
  my.gain.setValueAtTime(fadeIn ? 0 : 1, ac.currentTime)
  if (fadeIn) my.gain.linearRampToValueAtTime(1, ac.currentTime + fadeIn)
  my.connect(master)
  let base = ac.currentTime + 0.15
  const pass = () => {
    if (bus !== my) return
    tr.ev.forEach(([t, f, v, d]) => ring(f, base + t, d, v, my))
    base += tr.len
    if (loop) {
      timer = setTimeout(pass, Math.max(100, (base - ac.currentTime - 1.2) * 1000))
    }
  }
  pass()
}

export function playMusic() {
  if (au) {
    au.currentTime = 0
    au.muted = muted
    au.play().catch(() => {})
    return
  }
  if (ac) {
    if (ac.state === 'suspended') ac.resume()
    playTrack(canon(), true, 1.0)
    return
  }
  au = new Audio('/music.mp3')
  au.loop = true
  au.volume = 0.7
  au.muted = muted
  au.play().catch(() => {
    au = null
    ensureAudio()
    playTrack(canon(), true, 2.2)
  })
}

export function playFinaleMusic() {
  if (au && !au.error) return
  ensureAudio()
  playTrack(birthday(), false, 0)
}

export function resetMusic() {
  stopMusic(0.3)
  if (au) {
    au.pause()
    au.currentTime = 0
  }
}

export function toggleMusic() {
  muted = !muted
  if (master) master.gain.value = muted ? 0 : 0.55
  if (au) au.muted = muted
  return muted
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (au) au.pause()
      if (ac && ac.state === 'running') ac.suspend()
    } else if (!muted) {
      if (au) au.play().catch(() => {})
      if (ac && ac.state === 'suspended') ac.resume()
    }
  })

  window.addEventListener('pagehide', () => {
    if (au) au.pause()
    if (ac && ac.state === 'running') ac.suspend()
  })
}