'use client'

import { useEffect } from 'react'

/*
 * Un seul écouteur de scroll pour toute la page : chaque élément [data-sp] reçoit
 * --sp, sa traversée de l'écran (0 = son haut touche le bas de l'écran, 1 = son bas quitte le haut).
 * Seuls les éléments proches de l'écran sont recalculés. Les effets qui s'en servent
 * sont décrits en CSS (globals.css), la plupart seulement sur mobile.
 */
export function ScrollDriver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-sp]'))
    if (!els.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => {
        el.style.setProperty('--sp', '1')
        el.style.setProperty('--sl', '1')
      })
      return
    }
    const live = new Set<HTMLElement>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement)))
        onScroll()
      },
      { rootMargin: '25% 0px 25% 0px' },
    )
    els.forEach((el) => io.observe(el))
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      live.forEach((el) => {
        const r = el.getBoundingClientRect()
        const p = (vh - r.top) / (vh + r.height)
        el.style.setProperty('--sp', Math.min(1, Math.max(0, p)).toFixed(4))
        el.style.setProperty('--sl', Math.min(1, Math.max(0, (vh * 0.6 - r.top) / (r.height || 1))).toFixed(4))
      })
    }
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
