import { CodeBlock } from './code-block'
import { Container } from './container'
import { Reveal } from './reveal'

export function StudioCode() {
  return (
    <section aria-label="Studio code" className="pt-6 pb-24 sm:pt-10 sm:pb-32">
      <Container>
        <Reveal className="mx-auto w-full max-w-2xl">
          <CodeBlock />
        </Reveal>
      </Container>
    </section>
  )
}
