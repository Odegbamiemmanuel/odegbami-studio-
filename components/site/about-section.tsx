import { Container } from './container'
import { Reveal } from './reveal'

const STORY = [
  'I got into code as a kid who loved games and wanted to make one. I started learning Java on YouTube, and that dream led me to computer science.',
  'I first tried web development during my SIWES placement at Softray. I arrived late after being stuck in another state, and what was meant to take about three months clicked over a few weekends. I’ve been building websites ever since.',
]
const SKILLS = [
  ['Web development', '#60a5fa', 'Business websites, Portfolios, Landing pages, Online stores, Web apps'],
  ['Design', '#ff7ab6', 'UI design, Responsive layouts, Logo and brand basics'],
  ['Interaction', '#a78bfa', 'Animations, Smooth transitions, 3D effects, Browser games'],
  ['Software', '#2ee6b8', 'Custom tools, Dashboards, Booking and management systems'],
  ['Back end · Learning', '#ffb020', 'Contact forms, Databases, Logins, Admin pages'],
  ['AI content', '#ff8266', 'AI video ads, AI images'],
  ['Support', '#4ade80', 'Hosting, Deployment, Maintenance, Speed fixes'],
  ['Tools', '#38bdf8', 'HTML, CSS, Java'],
  ['Currently learning', '#facc15', 'JavaScript, React, Next.js, PHP, MySQL'],
  ['Beyond code', '#f472b6', 'Music, Chess'],
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 py-24 sm:py-32">
      <Container className="max-w-3xl text-center">
        <Reveal>
          <h2 id="about-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About me</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-xl sm:p-12">
            {STORY.map((p) => <p key={p} className="mb-5 text-base leading-relaxed text-pretty text-foreground sm:text-lg">{p}</p>)}
          </div>
        </Reveal>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {SKILLS.map(([title, color, items]) => (
            <div key={title} className="w-full rounded-2xl border bg-white/5 p-5 sm:w-[calc(50%-0.5rem)]" style={{ borderColor: `${color}66` }}>
              <h3 className="font-bold" style={{ color }}>{title}</h3>
              <ul className="mt-3 flex flex-wrap justify-center gap-2">
                {items.split(', ').map((item) => <li key={item} className="rounded-full bg-white/10 px-3 py-1 text-sm text-foreground">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
