'use client'

import { House, LayoutGrid, Mail, Menu, User, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const ITEMS = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'features', label: 'Features', Icon: LayoutGrid },
  { id: 'about', label: 'About', Icon: User },
  { id: 'contact', label: 'Contact', Icon: Mail },
] as const

export function SiteNav({ compact }: { compact: boolean }) {
  const [active, setActive] = useState<string>('home')
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const { id } of ITEMS) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return
      setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 640px)')
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <>
      <nav
        aria-label="Primary"
        data-compact={compact}
        className="group fixed top-0 right-6 z-50 hidden h-16 items-center sm:flex"
      >
        <ul className="flex items-center">
          {ITEMS.map(({ id, label, Icon }) => {
            const isActive = active === id
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  title={label}
                  aria-label={label}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-full px-3 text-sm font-medium transition-colors duration-300',
                    'group-data-[compact=true]:px-2.5',
                    isActive
                      ? 'bg-accent text-teal'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      'size-5 max-w-0 shrink-0 opacity-0 transition-[max-width,opacity] duration-300',
                      'group-data-[compact=true]:max-w-5 group-data-[compact=true]:opacity-100',
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'max-w-24 overflow-hidden whitespace-nowrap opacity-100 transition-[max-width,opacity] duration-300',
                      'group-data-[compact=true]:max-w-0 group-data-[compact=true]:opacity-0',
                    )}
                  >
                    {label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="fixed top-0 right-4 z-50 flex h-16 items-center sm:hidden">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((current) => !current)}
          className="flex size-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-teal/50 hover:text-teal"
        >
          {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>

        {open && (
          <nav
            id="mobile-menu"
            ref={panelRef}
            aria-label="Mobile"
            className="animate-in fade-in-0 slide-in-from-top-2 absolute top-full right-0 mt-1 w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-border bg-popover/95 p-2 shadow-[0_24px_64px_-16px_rgb(0_0_0/0.8)] backdrop-blur-xl duration-200 motion-reduce:animate-none"
          >
            <ul className="flex flex-col gap-1">
              {ITEMS.map(({ id, label, Icon }) => {
                const isActive = active === id
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex h-12 items-center gap-3 rounded-xl px-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-accent text-teal'
                          : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5 shrink-0" />
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}
