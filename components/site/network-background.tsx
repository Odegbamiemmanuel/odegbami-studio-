'use client'

import { useEffect, useRef } from 'react'

type NetworkNode = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  rgb: string
  symbol: string | null
}

const PALETTE = ['46,230,184', '163,184,181']
const SYMBOLS = ['{ }', '</>', '=>', '()', '[]', ';', '//', '&&', '::', '<T>']

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fontFamily =
      getComputedStyle(document.documentElement).getPropertyValue('--font-jetbrains-mono').trim() || 'monospace'

    let width = 0
    let height = 0
    let nodes: NetworkNode[] = []
    let frame = 0
    let last = 0

    const linkDistance = () => (width < 640 ? 110 : 150)
    const targetCount = () => Math.max(16, Math.min(34, Math.round((width * height) / 34000)))

    const createNode = (index: number): NetworkNode => {
      const angle = Math.random() * Math.PI * 2
      const speed = 4 + Math.random() * 6
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.6 + Math.random() * 1.6,
        rgb: PALETTE[index % PALETTE.length],
        symbol: index % 5 === 0 ? SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)] : null,
      }
    }

    const resize = () => {
      const prevWidth = width || window.innerWidth
      const prevHeight = height || window.innerHeight
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      for (const node of nodes) {
        node.x *= width / prevWidth
        node.y *= height / prevHeight
      }
      const target = targetCount()
      while (nodes.length < target) nodes.push(createNode(nodes.length))
      if (nodes.length > target) nodes = nodes.slice(0, target)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const link = linkDistance()

      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.hypot(dx, dy)
          if (distance > link) continue
          ctx.strokeStyle = `rgba(${a.rgb},${(1 - distance / link) * 0.1})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      ctx.font = `500 11px ${fontFamily}`
      ctx.textBaseline = 'middle'
      for (const node of nodes) {
        ctx.fillStyle = `rgba(${node.rgb},0.28)`
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fill()
        if (node.symbol) {
          ctx.fillStyle = `rgba(${node.rgb},0.24)`
          ctx.fillText(node.symbol, node.x + 8, node.y + 1)
        }
      }
    }

    const step = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      const margin = 40
      for (const node of nodes) {
        node.x += node.vx * dt
        node.y += node.vy * dt
        if (node.x < -margin) node.x = width + margin
        else if (node.x > width + margin) node.x = -margin
        if (node.y < -margin) node.y = height + margin
        else if (node.y > height + margin) node.y = -margin
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (reduceMotion.matches) {
        draw()
        return
      }
      last = performance.now()
      frame = requestAnimationFrame(step)
    }

    resize()
    start()
    document.fonts?.ready.then(draw)

    window.addEventListener('resize', resize)
    reduceMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reduceMotion.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
}
