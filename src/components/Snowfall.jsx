import { useEffect, useRef } from 'react'

// Canvas-based snowfall rendered behind the page content.
// Flakes drift with a gentle sway and wrap around the screen.
export default function Snowfall({ density = 0.00012 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let flakes = []
    let width = 0
    let height = 0
    let frameId = 0

    const makeFlake = (y = Math.random() * height) => {
      const depth = Math.random() // 0 = far, 1 = near
      return {
        x: Math.random() * width,
        y,
        r: 0.8 + depth * 2.6,
        speed: 0.3 + depth * 1.2,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.005 + Math.random() * 0.015,
        opacity: 0.35 + depth * 0.6,
      }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(width * height * density)
      flakes = Array.from({ length: count }, () => makeFlake())
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`
        ctx.fill()
      }
    }

    const tick = () => {
      for (const f of flakes) {
        f.sway += f.swaySpeed
        f.y += f.speed
        f.x += Math.sin(f.sway) * 0.5
        if (f.y - f.r > height) Object.assign(f, makeFlake(-f.r))
        if (f.x > width + f.r) f.x = -f.r
        if (f.x < -f.r) f.x = width + f.r
      }
      draw()
      frameId = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frameId)
      if (reduceMotion.matches) draw() // static snow for reduced motion
      else frameId = requestAnimationFrame(tick)
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    reduceMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      reduceMotion.removeEventListener('change', start)
    }
  }, [density])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}
