import { AboutSection } from '@/components/site/about-section'
import { Features } from '@/components/site/features'
import { Backdrop } from '@/components/site/backdrop'
import { ContactSection } from '@/components/site/contact-section'
import { Hero } from '@/components/site/hero'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { StudioCode } from '@/components/site/studio-code'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Backdrop />
      <SiteHeader />
      <main id="main">
        <Hero />
        <StudioCode />
        <Features />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
