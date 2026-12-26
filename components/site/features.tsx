'use client'
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Container } from './container'
import { ART, PUZZLES } from './demo-data'

const btn = 'rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground transition hover:border-teal'

function Depth() {
  const [t, setT] = useState({ x: 0, y: 0 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setT({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }
  return (
    <div onPointerMove={move} onPointerLeave={() => setT({ x: 0, y: 0 })} className="touch-none py-8 [perspective:700px]">
      <div className="mx-auto grid h-64 w-52 place-content-center rounded-3xl bg-gradient-to-br from-[#2ee6b8] to-[#0d4a46] shadow-2xl transition-transform duration-150 [transform-style:preserve-3d]" style={{ transform: `rotateY(${t.x * 40}deg) rotateX(${-t.y * 40}deg)` }}>
        <span className="text-2xl font-bold text-white [transform:translateZ(60px)]">Your product</span>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Move over or drag the card.</p>
    </div>
  )
}

function Gallery() {
  const [n, setN] = useState(0)
  const go = (s: number) => setN((n + s + ART.length) % ART.length)
  return (
    <div>
      <img key={n} src={ART[n][0]} alt={ART[n][1]} className="demo-in mx-auto h-[45vh] rounded-2xl" />
      <p className="my-3 text-sm text-muted-foreground">{ART[n][1]}</p>
      <div className="flex justify-center gap-3"><button className={btn} onClick={() => go(-1)}>Back</button><button className={btn} onClick={() => go(1)}>Next</button></div>
    </div>
  )
}

const ITEMS = [['Online store', 'Shop'], ['Booking page', 'Business'], ['Menu', 'Shop'], ['Dashboard', 'Business'], ['Blog', 'Content'], ['Gallery', 'Content']]
function Views() {
  const [cat, setCat] = useState('All')
  const [list, setList] = useState(false)
  return (
    <div>
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        {['All', 'Shop', 'Business', 'Content'].map((c) => <button key={c} aria-pressed={c === cat} className={`${btn} ${c === cat ? 'border-teal' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
        <button className={btn} onClick={() => setList(!list)}>{list ? 'Grid view' : 'List view'}</button>
      </div>
      <ul className={`grid min-h-56 content-start gap-3 ${list ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {ITEMS.filter((i) => cat === 'All' || i[1] === cat).map(([name]) => <li key={name + cat + list} className="demo-in rounded-2xl border border-border bg-card p-4 text-foreground">{name}</li>)}
      </ul>
    </div>
  )
}

function Motion() {
  const [run, setRun] = useState(0)
  return (
    <div>
      <div key={run} className="mb-4 space-y-3">
        {['Headline arrives', 'Details follow', 'Button invites', 'Visitor acts'].map((s, i) => <p key={s} className="demo-in rounded-xl border border-border bg-card p-4 text-foreground" style={{ animationDelay: `${i * 0.18}s` }}>{s}</p>)}
      </div>
      <button className={btn} onClick={() => setRun(run + 1)}>Replay animation</button>
    </div>
  )
}

function Theming() {
  const [color, setColor] = useState('#2ee6b8')
  const [round, setRound] = useState(20)
  return (
    <div>
      <div className="border-2 p-6 transition-all" style={{ borderColor: color, borderRadius: round }}>
        <p className="text-xl font-bold text-foreground">Your brand here</p>
        <span className="mt-4 inline-block px-5 py-2 font-medium text-black" style={{ background: color, borderRadius: round }}>Shop now</span>
      </div>
      <div className="mt-4 flex justify-center gap-3">
        {['#2ee6b8', '#ffb020', '#ff5a8a', '#6aa8ff'].map((c) => <button key={c} aria-label={`Use colour ${c}`} onClick={() => setColor(c)} className="size-9 rounded-full" style={{ background: c } as CSSProperties} />)}
      </div>
      <label className="mt-4 block text-sm text-muted-foreground">Corner style <input type="range" min={0} max={40} value={round} onChange={(e) => setRound(+e.target.value)} className="align-middle accent-teal" /></label>
    </div>
  )
}

const G: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
function parse(fen: string) {
  const pos: Record<string, string> = {}
  fen.split('/').forEach((row, r) => { let f = 0; for (const c of row) { if (+c) f += +c; else pos['abcdefgh'[f++] + (8 - r)] = c } })
  return pos
}
function Game() {
  const [n, setN] = useState(0)
  const [pos, setPos] = useState(() => parse(PUZZLES[0][0]))
  const [from, setFrom] = useState('')
  const [msg, setMsg] = useState('White to move. Mate in one.')
  const done = msg.startsWith('Checkmate')
  const next = () => { const m = (n + 1) % PUZZLES.length; setN(m); setPos(parse(PUZZLES[m][0])); setFrom(''); setMsg('White to move. Mate in one.') }
  const tap = (sq: string) => {
    if (done) return
    const c = pos[sq]
    if (c && c === c.toUpperCase()) return setFrom(sq)
    if (!from) return
    if (from + sq === PUZZLES[n][1]) { const p = { ...pos, [sq]: pos[from] }; delete p[from]; setPos(p); setMsg('Checkmate! Well played.') } else setMsg('Not mate. Try again.')
    setFrom('')
  }
  return (
    <div>
      <p aria-live="polite" className="mb-3 text-sm text-muted-foreground">Puzzle {n + 1}/{PUZZLES.length}: {msg}</p>
      <div className="mx-auto grid aspect-square w-full max-w-[48vh] grid-cols-[1rem_repeat(8,minmax(0,1fr))] grid-rows-[repeat(8,minmax(0,1fr))_1rem] text-xs text-muted-foreground">
        {[8, 7, 6, 5, 4, 3, 2, 1].flatMap((r) => [<span key={r} className="self-center">{r}</span>, ...[...'abcdefgh'].map((f, i) => {
          const sq = f + r, c = pos[sq]
          return <button key={sq} aria-label={`${sq} ${c ?? ''}`} onClick={() => tap(sq)} className={`min-h-0 overflow-hidden text-[min(8vw,4.5vh)] leading-none ${(i + r) % 2 ? 'bg-[#4f8f83]' : 'bg-[#e6f4f1]'} ${c && c === c.toUpperCase() ? 'text-white [text-shadow:0_0_3px_#000,0_0_2px_#000]' : 'text-black'} ${sq === from ? 'ring-4 ring-inset ring-[#ffb020]' : ''}`}>{c ? G[c.toLowerCase()] + '\uFE0E' : ''}</button>
        })])}
        <span />{[...'abcdefgh'].map((f) => <span key={f}>{f}</span>)}
      </div>
      <button className={`${btn} mt-4`} onClick={next}>Next puzzle</button>
    </div>
  )
}

const FEATURES = [
  { title: '3D & Depth Effects', color: '#a78bfa', art: 'cube', text: 'Product cards that respond to touch.', Demo: Depth },
  { title: 'Smooth Transitions', color: '#ff7ab6', art: 'slides', text: 'Galleries that glide between images.', Demo: Gallery },
  { title: 'Dynamic Views', color: '#60a5fa', art: 'tiles', text: 'Instant filtering and layout switching.', Demo: Views },
  { title: 'Motion Design', color: '#ffb020', art: 'dots', text: 'Animation that guides the visitor’s eye.', Demo: Motion },
  { title: 'Live Customisation', color: '#2ee6b8', art: 'swatch', text: 'Let customers preview colours and styles.', Demo: Theming },
  { title: 'Interactive Experiences', color: '#ff8266', art: 'knight', text: 'Games and logic that keep people engaged.', Demo: Game },
]

export function Features() {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const show = (i: number) => { setOpen(i); ref.current?.showModal() }
  const Active = open === null ? null : FEATURES[open]
  return (
    <section id="features" className="scroll-mt-16 py-24 text-center">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What I can build for you</h2>
        <p className="mt-3 text-muted-foreground">Tap a card to try it live.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <button key={f.title} onClick={() => show(i)} className="group text-left" style={{ '--c': f.color } as CSSProperties}>
              <span className="feature-card relative block h-full min-h-72 overflow-hidden rounded-3xl p-7 transition duration-300 group-hover:-translate-y-2">
                <span aria-hidden="true" className={`art art-${f.art}`}>{f.art === 'knight' ? '♞\uFE0E' : <><i /><i /><i /></>}</span>
                <span className="mt-6 block font-mono text-sm text-(--c)">0{i + 1}</span>
                <strong className="mt-1 block text-xl text-foreground">{f.title}</strong>
                <span className="mt-2 block text-sm text-muted-foreground">{f.text}</span>
              </span>
            </button>
          ))}
        </div>
      </Container>
      <dialog ref={ref} onClose={() => setOpen(null)} className="demo-in m-auto max-h-[92svh] w-[min(32rem,94vw)] rounded-3xl border border-border bg-[#0a1416] p-6 text-center text-foreground backdrop:bg-black/70 backdrop:backdrop-blur">
        {Active && <><h3 className="mb-4 text-xl font-bold" style={{ color: Active.color }}>{Active.title}</h3><Active.Demo /></>}
        <button className={`${btn} mt-5`} onClick={() => ref.current?.close()}>Close</button>
      </dialog>
    </section>
  )
}
