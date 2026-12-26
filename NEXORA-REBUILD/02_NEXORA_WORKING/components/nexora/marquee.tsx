'use client'

import { useEffect, useRef } from 'react'

const WORDS = ['Identité visuelle', 'Motion design', 'Sites web', 'Cotonou', 'Bénin']

/*
 * Bandeau des disciplines. Il dérive doucement et suit le scroll : il accélère quand on défile
 * et change de sens quand on remonte. Il ne tourne que lorsqu'il est à l'écran.
 */
export function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const track = trackRef.current
    if (!el || !track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let x = 0
    let dir = 1
    let lastY = window.scrollY
    let boost = 0
    const tick = () => {
      const y = window.scrollY
      const dy = y - lastY
      lastY = y
      if (dy !== 0) dir = dy > 0 ? 1 : -1
      boost = boost * 0.9 + Math.min(40, Math.abs(dy)) * 0.1
      const half = track.scrollWidth / 2
      x = (x - dir * (0.5 + boost * 0.9)) % half
      if (x > 0) x -= half
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e?.isIntersecting) {
        lastY = window.scrollY
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} aria-label="Nos disciplines" className="overflow-hidden border-y border-line py-3.5 md:py-4">
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {[...WORDS, ...WORDS].map((w, i) => (
              <span key={`${dup}-${i}`} className="flex items-center">
                <span className="font-wide px-4 text-xl font-bold uppercase tracking-[-0.01em] md:px-5 md:text-4xl">{w}</span>
                <svg viewBox="0 0 40 40" className="h-3.5 w-3.5 shrink-0 text-accent md:h-6 md:w-6" aria-hidden>
                  <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
