import { Container } from './container'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="pt-12 pb-16">
      <Container className="flex flex-col items-center gap-8 text-center">
        <div>
          <p className="text-base font-bold tracking-tight text-foreground">
            odegbami<span className="text-teal">.</span>studio
          </p>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Web and software developer in Lagos, Nigeria.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="mt-10 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Emmanuel Odegbami. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
