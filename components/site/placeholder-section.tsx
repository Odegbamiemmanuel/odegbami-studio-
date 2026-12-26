import { Container } from './container'
import { Reveal } from './reveal'

type PlaceholderSectionProps = {
  id: string
  title: string
  description: string
}

export function PlaceholderSection({ id, title, description }: PlaceholderSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
            <span className="text-teal">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">{description}</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="flex min-h-56 items-center justify-center rounded-3xl border border-dashed border-white/15 bg-card p-8 text-center">
            <p className="font-mono text-sm text-muted-foreground">Content coming soon.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
