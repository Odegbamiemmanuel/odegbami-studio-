import { ArrowRight } from 'lucide-react'
import { ButtonLink } from './button-link'
import { Container } from './container'
import { HeroPortrait } from './hero-portrait'
import { Reveal } from './reveal'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(100svh,42rem)] flex-col overflow-x-clip lg:min-h-svh"
    >
      <HeroPortrait />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[min(30rem,62%)] bg-gradient-to-t from-background from-35% via-background/85 to-transparent lg:hidden"
      />

      <Container className="relative z-10 flex flex-1 flex-col pt-[5.5rem] pb-10 sm:pb-14 lg:justify-center lg:pt-24 lg:pb-20">
        <div
          data-logo-anchor
          aria-hidden="true"
          className="mx-auto aspect-[5.48/1] w-full max-w-[22rem] lg:ml-[calc(min(38rem,52%)/2-12rem)] lg:max-w-[24rem]"
        />

        <div className="mt-auto flex flex-col items-center text-center lg:mt-14 lg:max-w-[min(38rem,52%)]">
          <h1 id="hero-title" className="flex flex-col items-inherit">
            <Reveal delay={0.35}>
              <span className="block text-[clamp(2.75rem,12.5vw,4.25rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-foreground sm:text-[clamp(3.5rem,8vw,5rem)] lg:text-[clamp(3.5rem,6.2vw,6.25rem)]">
                Build <span className="outline-word">digital</span> ideas.
              </span>
            </Reveal>
            <Reveal delay={0.5} className="mt-4 lg:mt-6">
              <span className="block text-base font-medium text-pretty text-muted-foreground sm:text-xl">
                Web and software developer<span className="text-teal">.</span>
              </span>
            </Reveal>
          </h1>

          <Reveal delay={0.65} className="mt-8 w-full lg:mt-10 lg:w-auto">
            <div className="flex items-center justify-center gap-3">
              <ButtonLink href="#features" className="flex-1 sm:flex-none">
                Explore
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 motion-reduce:transition-none"
                />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" className="flex-1 sm:flex-none">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
