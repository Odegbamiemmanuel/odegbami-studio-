'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type Status = 'loading' | 'loaded' | 'error'

const PORTRAIT_SRC = '/portrait.png'

export function HeroPortrait() {
  const imageRef = useRef<HTMLImageElement>(null)
  const [status, setStatus] = useState<Status>('loading')
  const reduceMotion = useReducedMotion()

  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 800], [0, reduceMotion ? 0 : 56])

  // The image may finish (or fail) before React hydrates, so read its state once on mount.
  useEffect(() => {
    const image = imageRef.current
    if (image?.complete) setStatus(image.naturalWidth > 0 ? 'loaded' : 'error')
  }, [])

  return (
    <div className="pointer-events-none absolute inset-x-0 top-40 bottom-32 z-0 lg:inset-x-auto lg:top-auto lg:right-[3vw] lg:bottom-0 lg:h-[min(92svh,60rem)] lg:w-[50%]">
      <div
        aria-hidden="true"
        className="absolute -inset-x-[20%] -inset-y-[8%] bg-[radial-gradient(closest-side,rgb(13_74_70/0.8),rgb(13_74_70/0.28)_55%,transparent)] lg:-inset-x-[10%] lg:-inset-y-[4%]"
      />
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
          <div
            aria-hidden="true"
            className={cn(
              'absolute inset-0 flex flex-col items-center justify-start gap-4 pt-[8%] transition-opacity duration-700 lg:justify-center lg:pt-0',
              status === 'loaded' && 'opacity-0',
            )}
          >
            <div className="flex size-28 items-center justify-center rounded-full border border-teal/40 bg-teal-deep/30 font-mono text-3xl font-bold text-teal sm:size-32 lg:size-40 lg:text-4xl">
              EO
            </div>
            <p className="font-mono text-xs text-muted-foreground">portrait.png</p>
          </div>
          {status !== 'error' && (
            // eslint-disable-next-line @next/next/no-img-element -- plain img so a missing file can fall back to the placeholder
            <img
              ref={imageRef}
              src={PORTRAIT_SRC}
              alt="Portrait of Emmanuel Odegbami"
              onLoad={() => setStatus('loaded')}
              onError={() => setStatus('error')}
              className={cn(
                'portrait-cutout size-full object-contain object-top transition-opacity duration-700 lg:object-bottom',
                status === 'loaded' ? 'opacity-100' : 'opacity-0',
              )}
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  )
}
