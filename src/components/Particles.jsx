import { useEffect, useRef } from 'react'

export default function Particles({ glowOn, confettiBurst, rainSeconds = 0 }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ glowOn, rain: 0, burstKey: 0 })

  useEffect(() => {
    stateRef.current.glowOn = glowOn
  }, [glowOn])

  useEffect(() => {
    if (confettiBurst > 0) {
      stateRef.current.rain = rainSeconds
      stateRef.current.burstKey = confettiBurst
    }
  }, [confettiBurst, rainSeconds])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rnd = (a, b) => a + Math.random() * (b - a)

    let W = window.innerWidth
    let H = window.innerHeight
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const makeSprite = (col) => {
      const c = document.createElement('canvas')
      c.width = c.height = 64
      const g = c.getContext('2d')
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      r.addColorStop(0, '#fff')
      r.addColorStop(0.28, col)
      r.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = r
      g.fillRect(0, 0, 64, 64)
      return c
    }

    const SP = [
      'rgba(255,214,120,.9)',
      'rgba(255,170,205,.9)',
      'rgba(255,255,255,.95)',
      'rgba(205,175,255,.9)',
    ].map(makeSprite)
    const CONF = ['#ff8fb8', '#ffd27a', '#c7a6ff', '#7fd6ff', '#ffffff', '#ff6f9f', '#9be3b0']

    const P = []
    let nGlow = 0
    let nPetal = 0
    let lastBurst = 0
    let last = performance.now()
    let raf

    const spawnPetal = (top) => {
      P.push({
        k: 'p',
        x: rnd(0, W),
        y: top ? -20 : rnd(0, H),
        vy: rnd(22, 48),
        sw: rnd(0, 6.28),
        sa: rnd(14, 34),
        s: rnd(9, 17),
        rot: rnd(0, 6.28),
        vr: rnd(-1.2, 1.2),
        life: 0,
        max: 99,
        c: Math.random() < 0.5 ? 'rgba(255,170,200,.5)' : 'rgba(255,225,235,.65)',
      })
      nPetal++
    }

    const spawnGlow = () => {
      P.push({
        k: 'g',
        x: W * rnd(0.25, 0.75),
        y: H * rnd(0.25, 0.55),
        vy: -rnd(14, 42),
        sw: rnd(0, 6.28),
        sa: rnd(8, 26),
        s: rnd(10, 26),
        life: 0,
        max: rnd(5, 9),
        spr: SP[Math.floor(Math.random() * 4)],
      })
      nGlow++
    }

    const burst = (n) => {
      for (let i = 0; i < n; i++) {
        const left = i % 3 === 0
        const right = i % 3 === 1
        P.push({
          k: 'c',
          x: left ? 0 : right ? W : W / 2,
          y: left || right ? H * 0.7 : H * 0.35,
          vx: (left ? 1 : right ? -1 : rnd(-1, 1)) * rnd(120, 420),
          vy: -rnd(250, 720),
          s: rnd(6, 12),
          rot: rnd(0, 6.28),
          vr: rnd(-8, 8),
          life: 0,
          max: rnd(4, 7),
          c: CONF[Math.floor(Math.random() * CONF.length)],
        })
      }
    }

    for (let i = 0; i < (reduce ? 5 : 13); i++) spawnPetal(false)

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, W, H)

      if (stateRef.current.burstKey !== lastBurst) {
        lastBurst = stateRef.current.burstKey
        burst(140)
      }

      if (stateRef.current.glowOn && nGlow < (reduce ? 12 : 55) && Math.random() < 0.45) spawnGlow()
      if (nPetal < (reduce ? 5 : 13) && Math.random() < 0.05) spawnPetal(true)
      if (stateRef.current.rain > 0) {
        stateRef.current.rain -= dt
        if (Math.random() < 0.5) {
          P.push({
            k: 'c',
            x: rnd(0, W),
            y: -12,
            vx: rnd(-40, 40),
            vy: rnd(40, 140),
            s: rnd(6, 11),
            rot: rnd(0, 6.28),
            vr: rnd(-6, 6),
            life: 0,
            max: 9,
            c: CONF[Math.floor(Math.random() * CONF.length)],
          })
        }
      }

      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]
        p.life += dt
        if (p.k === 'g') {
          p.y += p.vy * dt
          const x = p.x + Math.sin(p.life * 1.3 + p.sw) * p.sa
          const a = Math.sin(Math.PI * Math.min(1, p.life / p.max)) * 0.95
          ctx.globalAlpha = a
          ctx.drawImage(p.spr, x - p.s, p.y - p.s, p.s * 2, p.s * 2)
          if (p.life > p.max) {
            P.splice(i, 1)
            nGlow--
          }
        } else if (p.k === 'p') {
          p.y += p.vy * dt
          p.rot += p.vr * dt
          const x = p.x + Math.sin(p.life * 0.8 + p.sw) * p.sa
          ctx.globalAlpha = 1
          ctx.save()
          ctx.translate(x, p.y)
          ctx.rotate(p.rot)
          ctx.fillStyle = p.c
          ctx.beginPath()
          ctx.ellipse(0, 0, p.s * 0.55, p.s * 0.3, 0, 0, 6.283)
          ctx.fill()
          ctx.restore()
          if (p.y > H + 24) {
            P.splice(i, 1)
            nPetal--
          }
        } else {
          p.vy += 520 * dt
          p.vx *= 0.992
          p.x += p.vx * dt
          p.y += p.vy * dt
          p.rot += p.vr * dt
          ctx.globalAlpha = Math.min(1, (p.max - p.life) * 1.5)
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.scale(1, Math.cos(p.life * 5 + p.rot))
          ctx.fillStyle = p.c
          ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66)
          ctx.restore()
          if (p.life > p.max || p.y > H + 30) P.splice(i, 1)
        }
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
      aria-hidden="true"
    />
  )
}