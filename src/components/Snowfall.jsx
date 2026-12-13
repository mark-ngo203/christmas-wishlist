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

    // Size the canvas to its CSS box (100lvh, see App.css) rather than
    // window.innerHeight. On mobile, the address bar shows/hides as you
    // start scrolling, which changes innerHeight and fires a burst of resize
    // events. The large viewport height stays fixed through that, so the
    // canvas is not resized. When it really does resize (rotation, desktop
    // window resize), existing flakes keep their positions instead of being
    // regenerated at random, so the snow never jumps.
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const newWidth = Math.round(rect.width)
      const newHeight = Math.round(rect.height)
      if (newWidth === width && newHeight === height) return

      const dpr = window.devicePixelRatio || 1
      if (width > 0 && newWidth !== width) {
        const scaleX = newWidth / width
        for (const f of flakes) f.x *= scaleX
      }
      width = newWidth
      height = newHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Add or drop flakes to keep the density; never reshuffle existing ones.
      const count = Math.round(width * height * density)
      if (flakes.length > count) flakes.length = count
      while (flakes.length < count) flakes.push(makeFlake())

      // Changing canvas.width clears it; repaint right away so there is no
      // blank frame (and so reduced-motion users keep their static snow).
      draw()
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

    const observer = new ResizeObserver(resize)
    resize()
    start()
    observer.observe(canvas)
    reduceMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      reduceMotion.removeEventListener('change', start)
    }
  }, [density])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}
