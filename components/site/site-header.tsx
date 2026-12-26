'use client'

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { BrandContent } from './brand'
import { SiteNav } from './site-nav'

const HEADER_HEIGHT = 64

type Geometry = {
  x0: number
  y0: number
  s0: number
  x1: number
  y1: number
  s1: number
  range: number
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const smoothstep = (t: number) => t * t * (3 - 2 * t)

export function SiteHeader() {
  const logoRef = useRef<HTMLAnchorElement>(null)
  const geometry = useRef<Geometry | null>(null)
  const reduceMotion = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [compact, setCompact] = useState(false)
  const [cursorHidden, setCursorHidden] = useState(false)

  const { scrollY } = useScroll()
  const target = useMotionValue(0)
  const progress = useSpring(target, { stiffness: 120, damping: 24, mass: 0.8, restDelta: 0.0005 })

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const barOpacity = useMotionValue(0)

  const render = useCallback(() => {
    const g = geometry.current
    if (!g) return
    const p = clamp(progress.get())
    // Scale and x settle first; y is linear so it rises in step with the scrolling page.
    const across = smoothstep(clamp(p / 0.7))
    x.set(lerp(g.x0, g.x1, across))
    scale.set(lerp(g.s0, g.s1, across))
    y.set(lerp(g.y0, g.y1, p))
    barOpacity.set(clamp((p - 0.2) / 0.5))
    setCompact((current) => (current ? p > 0.15 : p > 0.35))
    setCursorHidden((current) => (current ? p > 0.08 : p > 0.18))
  }, [progress, x, y, scale, barOpacity])

  const measure = useCallback(() => {
    const element = logoRef.current
    if (!element) return
    const width = element.offsetWidth
    const height = element.offsetHeight
    if (!width || !height) return

    const viewportWidth = document.documentElement.clientWidth
    const narrow = viewportWidth < 640

    // The hero reserves an empty box for the large logo; its size and position decide where the glide starts.
    const anchor = document.querySelector<HTMLElement>('[data-logo-anchor]')
    const box = anchor?.getBoundingClientRect()
    const s0 = (box && box.width > 0 ? box.width : Math.min(viewportWidth - 40, 352)) / width
    const x0 = box ? box.left : (viewportWidth - width * s0) / 2
    const y0 = box ? box.top + window.scrollY : 88
    const s1 = narrow ? 1 : 1.2
    const y1 = (HEADER_HEIGHT - height * s1) / 2
    const next: Geometry = {
      x0,
      y0,
      s0,
      x1: narrow ? 16 : 24,
      y1,
      s1,
      // The logo travels as far as the page scrolls, so it keeps pace with the content beneath it and never overlaps it.
      range: Math.max(90, y0 - y1),
    }
    geometry.current = next

    const p = clamp(scrollY.get() / next.range)
    target.set(p)
    progress.jump(p)
    render()
  }, [scrollY, target, progress, render])

  useMotionValueEvent(scrollY, 'change', (value) => {
    const g = geometry.current
    if (!g) return
    const p = clamp(value / g.range)
    if (reduceMotion) progress.jump(p)
    else target.set(p)
  })
  useMotionValueEvent(progress, 'change', render)

  useLayoutEffect(() => {
    measure()
    let first = 0
    let second = 0
    first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setReady(true))
    })

    const element = logoRef.current
    const observer = new ResizeObserver(measure)
    if (element) observer.observe(element)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)

    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  return (
    <header>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-background from-45% via-background/70 to-transparent"
        style={{ opacity: barOpacity }}
      />
      <motion.a
        ref={logoRef}
        href="#home"
        className="logo"
        data-ready={ready}
        data-cursor={cursorHidden ? 'off' : 'on'}
        style={{ x, y, scale }}
      >
        <BrandContent />
      </motion.a>
      <SiteNav compact={compact} />
    </header>
  )
}
