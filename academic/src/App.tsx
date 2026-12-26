import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { B, P, TALKS, type Pub } from './data'
import { ATTENDED, FIELDS, FIGURES, NAV, PATENTS, PROFILES, RECORD, STUDENTS, TEACHING, THEMES } from './content'
import { SCENE } from './scene'
import { isStill, onStill, startMotion, toggleStill } from './motion'
import { flyingName } from './flyingName'
import Tide from './Tide'
import Contact from './Contact'

const SCOPUS = PROFILES[1][1]
/** Our own copy, where titles of works carry <i>. */
const Html = ({ as: Tag = 'span', text, className }: { as?: 'span' | 'p' | 'li'; text: string; className?: string }) =>
  <Tag className={`copy ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: text }} />

/** Heading in the left columns, content in the right: the page's one repeating layout. */
function Section({ id, title, intro, oat, field, children }: { id: string; title: ReactNode; intro?: ReactNode; oat?: boolean; field?: boolean; children: ReactNode }) {
  return (
    <section id={id} data-spy className={oat ? 'shoal relative bg-oat' : 'relative border-t border-rule'}>
      {oat && <><Tide className="above text-oat" />{field ? <div className="field-bg" aria-hidden="true"><canvas /></div> : <canvas className="ripple" aria-hidden="true" />}<Tide className="below text-oat" /></>}
      <div className="wrap grid12 relative gap-y-10 py-20 lg:py-32">
        <header className="col-span-12 self-start lg:sticky lg:top-28 lg:col-span-4">
          <h2>{title}</h2>
          {intro && <p className="mt-5 max-w-[42ch] text-stone">{intro}</p>}
        </header>
        <div className="col-span-12 lg:col-span-8 xl:col-span-7 xl:col-start-6">{children}</div>
      </div>
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [docked, setDocked] = useState(false)
  const [active, setActive] = useState('')
  const bar = useRef<HTMLElement>(null), button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const stop = flyingName(setDocked)
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(o => { if (o) button.current?.focus(); return false }) }
    const away = (e: MouseEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(false) }
    const spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) setActive(e.target.id) }, { rootMargin: '-30% 0px -65% 0px' })
    document.querySelectorAll('[data-spy]').forEach(s => spy.observe(s))
    addEventListener('keydown', key); document.addEventListener('click', away)
    return () => { stop(); spy.disconnect(); removeEventListener('keydown', key); document.removeEventListener('click', away) }
  }, [])
  const filled = docked || open
  return (
    <header ref={bar} className={`bar fixed inset-x-0 top-0 z-10 border-b transition-colors duration-300 ${filled ? 'glass border-ink/10' : 'glass clear border-white/20'}`}>
      <div className="wrap flex h-[71px] items-center justify-between">
        <a href="#top" className={`flex min-h-11 items-center title leading-[1.04]! transition-colors duration-200 ${filled ? '' : 'pointer-events-none text-white'}`} tabIndex={filled ? 0 : -1} aria-hidden={!filled}>
          <span><span data-to className="inline-block origin-top-left">Dr. Divya</span> <i data-to className="inline-block origin-top-left">Hariharan</i></span>
        </a>
        <button ref={button} className={`-mr-2.5 grid size-11 place-items-center transition-colors duration-200 lg:hidden ${filled ? '' : 'text-white'}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {/* three lines that fold into a cross */}
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            {['M4 6h16', 'M4 12h16', 'M4 18h16'].map((d, i) => (
              <path key={d} d={d} className={`origin-center transition duration-200 motion-reduce:transition-none ${!open ? '' : i === 1 ? 'opacity-0' : i ? '-translate-y-1.5 -rotate-45' : 'translate-y-1.5 rotate-45'}`} />
            ))}
          </svg>
        </button>
        <nav id="nav" aria-label="Sections" onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}
          className={`${open ? 'menu grid' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-auto border-b border-rule bg-paper px-[max(4.5vw,20px)] pb-6 lg:static lg:flex lg:gap-[clamp(16px,2vw,30px)] lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
              className="group border-b border-rule group-title py-3 last:border-0 aria-[current]:text-clay lg:border-0 lg:py-2.5 lg:aria-[current]:text-ink">
              <span className="relative">{label}<span className={`absolute inset-x-0 -bottom-1 hidden h-px origin-left bg-clay transition-transform duration-300 ease-soft lg:block ${active === id ? '' : 'scale-x-0 group-hover:scale-x-100'}`} /></span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const still = useSyncExternalStore(onStill, isStill)
  return (
    <section id="top" data-spy className="hero">
      <div className="art absolute inset-0">
        <div className="stage" role="img" aria-label="Illustration: a tree grows from an open book, between a moonlit sea with a whale and a sunlit wheat field with an open door and a woman under an umbrella">
          {SCENE.map(([cls, src, box], i) => src
            ? <img key={i} className={cls} src={src} alt="" style={box && { left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%` }} />
            : <span key={i} className={cls} />)}
        </div>
        <button type="button" onClick={toggleStill} aria-label={still ? 'Play background motion' : 'Pause background motion'} title={still ? 'Play motion' : 'Pause motion'} className="absolute bottom-[calc(var(--tide)+4px)] right-[calc(max(4.5vw,20px)-14px)] z-[3] grid size-11 place-items-center text-white/90 opacity-75 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100">
          <span className="grid size-8 place-items-center rounded-full bg-ink/45"><svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">{still ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h2v11H4zM10 2.5h2v11h-2z" />}</svg></span>
        </button>
      </div>
      <canvas id="wind" className="wind" aria-hidden="true" />
      <Tide className="inside text-paper" />
      <div className="hero-copy wrap grid12 items-end gap-y-6">
        <div className="col-span-12 text-white md:col-span-7">
          <h1 className="display"><span data-from className="inline-block">Dr. Divya</span><br /><i data-from className="inline-block">Hariharan</i></h1>
          <p data-fade className="mt-5 max-lg:text-[#e6f1f2]">Scholar of English literature, researcher and author</p>
        </div>
        <div className="col-span-12 max-[900px]:text-white md:col-span-5">
          <p className="title">Advancing research on <i>representation</i>, identity and <i>inclusion</i> in literature and media, with a sustained commitment to excellence in English language and literary education.</p>
          <p className="mt-6"><a className="btn solid" href="#publications">Read publications</a></p>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" data-spy>
      <div className="wrap grid12 gap-y-10 py-20 lg:py-32">
        <div className="portrait col-span-12 aspect-square sm:col-span-6 lg:col-span-4 lg:aspect-[4/5] lg:self-start"><img src="./divya.jpg" width="638" height="958" alt="Dr. Divya Hariharan standing in a bright corridor, in a black blazer and navy shirt" className="size-full object-cover object-[50%_45%] lg:object-[50%_62%]" /></div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <h2>A scholar of English literature, researcher and author whose work unites <i>literary criticism</i>, disability studies and <i>inclusive education</i>.</h2>
          <div className="mt-8 max-w-[58ch] space-y-6">
            <p>Holding a doctorate in English, she examines how literature and media represent disability, gender and identity, and how those representations shape social attitudes. Her interdisciplinary research also addresses student wellbeing and the teaching of English, and has been published in academic volumes, conference proceedings and peer-reviewed international journals.</p>
            <p>As an educator, she is committed to rigorous and inclusive teaching that cultivates critical thinking, clarity of expression and intellectual independence. Her academic experience encompasses curriculum development, programme coordination, student mentorship and institutional service, and her contribution to teaching and research has been formally recognised.</p>
            <p>Her work as an author of fiction and poetry, and as an anthology editor, informs a scholarly practice attentive to both the craft of writing and its social purpose.</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6" aria-label="Academic and social profiles">{PROFILES.map(([n, u]) => <li key={n}><a className="link inline-block py-2.5" href={u}>{n}</a></li>)}</ul>
        </div>
        <dl className="col-span-12 mt-6 grid grid-cols-2 border-t border-rule lg:grid-cols-4">
          {FIGURES.map(([n, t]) => <div key={t} className="flex flex-col-reverse justify-end border-b border-rule py-6 pr-4 lg:border-b-0"><dt className="label mt-1">{t}</dt><dd className="heading">{n}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function Research() {
  return (
    <Section id="research" oat field title={<>Fields of <i>research</i></>} intro="An interdisciplinary programme spanning literary criticism, disability studies, gender studies and education.">
      <ul className="lines border-t border-[#d5cdbd]">
        {FIELDS.map(([t, d]) => <li key={t} className="grid gap-x-8 gap-y-2 border-b border-[#d5cdbd] py-7 sm:grid-cols-[2fr_3fr]"><h3 className="title">{t}</h3><Html as="p" text={d} /></li>)}
      </ul>
      <div className="thesis mt-16">
        <img className="b1" src="./art-bird1.svg" alt="" /><img className="b2" src="./art-bird2.svg" alt="" /><img className="b3" src="./art-bird5.svg" alt="" />
        <p className="label">Doctoral research, 2020–2026</p>
        <h3 className="heading"><i>Interrogating Eugenics</i>: An Introspection of the Autistic Spectrum in Children, focusing on Kerala</h3>
        <p className="mt-5 max-w-[62ch]">PhD in English, Lincoln University College. The doctoral thesis underpins a wider body of published research on the representation of disability in fiction and television, public attitudes to difference, and the social consequences of eugenic thought.</p>
      </div>
    </Section>
  )
}

const inScopus = (p: Pub) => /Springer|IEEE/.test(p[3])
const FILTERS: [string, (p: Pub) => boolean][] = [['All', () => true], ...THEMES.map((t, i): [string, (p: Pub) => boolean] => [t, p => p[1] === i]), ['In Scopus', inScopus]]
const LIMIT = 6

/** Shows six, then all; opening moves focus to the first new row, closing returns to the section. */
function useMore(section: string) {
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLOListElement>(null)
  const toggle = () => {
    flushSync(() => setOpen(!open))
    if (!open) list.current?.children[LIMIT]?.querySelector('a')?.focus({ preventScroll: true })
    else document.getElementById(section)?.scrollIntoView()
  }
  return { open, setOpen, list, toggle }
}
const Row = ({ when, title, href, note, kind, name }: { when: ReactNode; title: string; href?: string; note: string; kind: string; name?: string }) => (
  <li className="grid gap-x-8 gap-y-2 border-b border-current/15 py-7 sm:grid-cols-[88px_1fr]" style={{ viewTransitionName: name }}>
    <span className="label sm:pt-1">{when}</span>
    <div>
      <h3 className="title">{href ? <a className="out transition-colors hover:text-clay" href={href}>{title}</a> : title}</h3>
      <Html as="p" className="small mt-2" text={note} />
      <p className="label mt-3">{kind}</p>
    </div>
  </li>
)

function Publications() {
  const [filter, setFilter] = useState(0)
  const [gliding, setGliding] = useState(false)
  const { open, setOpen, list, toggle } = useMore('publications')
  const hits = P.map((p, i) => ({ p, i })).filter(({ p }) => FILTERS[filter][1](p))
  const shown = open ? hits : hits.slice(0, LIMIT)
  const tabs = useRef<HTMLDivElement>(null)
  // The chosen tab moves to the middle of its row, and the page to the start of its list.
  const go = (i: number, behavior: ScrollBehavior) => {
    const row = tabs.current!, tab = row.children[i] as HTMLElement
    row.scrollTo({ left: row.scrollLeft + tab.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - tab.offsetWidth) / 2, behavior })
    row.scrollIntoView({ block: 'start', behavior })
  }
  const pick = (i: number) => {
    const change = () => { setFilter(i); setOpen(false) }
    if (!('startViewTransition' in document) || isStill()) { flushSync(change); return go(i, 'instant') }
    // Rows that stay glide to their new place.
    flushSync(() => setGliding(true))
    document.startViewTransition(() => { flushSync(change); go(i, 'instant') }).finished.finally(() => setGliding(false))
  }
  return (
    <Section id="publications" title={<>Papers and <i>publications</i></>} intro={<>Book chapters with Springer Nature, conference papers in IEEE Xplore and articles in peer-reviewed journals. Scopus records five documents and five citations as of December 2026. <a className="link" href={SCOPUS}>View the Scopus profile</a></>}>
      <div ref={tabs} role="group" aria-label="Filter publications by theme" className="noprint scroll-mt-3 flex gap-x-6 gap-y-1 max-sm:-mx-[max(4.5vw,20px)] max-sm:overflow-x-auto max-sm:px-[max(4.5vw,20px)] max-sm:[scrollbar-width:none] sm:flex-wrap">
        {FILTERS.map(([t, f], i) => (
          <button key={t} aria-pressed={i === filter} onClick={() => pick(i)} className="min-h-11 flex-none relative small text-left transition-colors hover:text-ink aria-pressed:text-ink">
            {t} <span className="label ml-1">{P.filter(f).length}</span>
            {i === filter && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-clay" style={{ viewTransitionName: gliding ? 'tab-line' : undefined }} />}
          </button>
        ))}
      </div>
      <p role="status" className="label mb-4 mt-6">Showing {shown.length} of {hits.length}</p>
      <ol ref={list} className="lines border-t border-current/15">
        {shown.map(({ p, i }) => <Row key={i} name={gliding ? `pub${i}` : undefined} when={p[0]} title={p[2]} href={p[4]} note={p[3]} kind={`${p[5]}${inScopus(p) ? ', Scopus' : ''}`} />)}
      </ol>
      {hits.length > LIMIT && <button className="btn noprint mt-8 max-sm:w-full" onClick={toggle}>{open ? 'Show fewer' : `Show all ${hits.length} publications`}</button>}
      <div className="mt-20 grid gap-12 sm:grid-cols-2 sm:gap-8">
        <div><h3>Patent and registered design</h3><ul className="lines mt-4 border-t border-rule">{PATENTS.map(([t, d]) => <li key={t} className="border-b border-rule py-5"><p className="title">{t}</p><p className="small mt-2">{d}</p></li>)}</ul></div>
        <div><h3>Published with students</h3><ul className="lines mt-4 border-t border-rule">{STUDENTS.map(([t, d, u]) => <li key={u} className="border-b border-rule py-5"><a className="title out block transition-colors hover:text-clay" href={u} dangerouslySetInnerHTML={{ __html: t }} /><p className="small mt-2">{d}</p></li>)}</ul></div>
      </div>
    </Section>
  )
}

const MelodiesCover = () => (
  <svg viewBox="0 0 300 477" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawn cover for Eternal Melodies">
    <rect width="300" height="477" fill="#f2a51f" />
    <g fill="none" stroke="#1c1b19" strokeWidth="2.5">{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M0 ${255 + i * 22}q75-50 150 0t150 0`} />)}</g>
    <g fill="#0e3b47">{[[60, 241], [118, 273], [176, 315], [232, 325]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="14" ry="10" transform={`rotate(-20 ${x} ${y})`} /><rect x={x + 9} y={y - 62} width="4.5" height="60" /></g>)}</g>
    <g fill="#1c1b19" fontFamily="Fraunces, Georgia, serif" fontWeight="300"><text x="24" y="58" fontSize="38">Eternal</text><text x="24" y="98" fontSize="38" fontStyle="italic">Melodies</text><text x="24" y="448" fontSize="19">1,111 poets</text></g>
  </svg>
)

function Books() {
  return (
    <section id="books" data-spy className="border-t border-rule">
      <div className="wrap py-20 lg:py-32">
        <header className="grid12 items-end gap-y-5">
          <h2 className="col-span-12 lg:col-span-5">Books and <i>anthologies</i></h2>
          <p className="col-span-12 max-w-[52ch] text-stone lg:col-span-6 lg:col-start-7">A collection of short stories, a volume of poetry, an edited anthology and contributions to three more. <a className="link" href={PROFILES[4][1]}>See them on Goodreads</a></p>
        </header>
        <div className="mt-14 grid gap-x-[clamp(24px,4vw,64px)] gap-y-16 md:grid-cols-2 md:pb-24">
          {B.map(([title, info, text, cover, links], i) => {
            const [role, ...rest] = info.split('. ')
            return (
              <article key={title} className="book md:even:translate-y-24">
                <div className="tile">{cover ? <img src={cover} width="744" height="1184" loading="lazy" alt={`Cover of ${title}`} /> : <MelodiesCover />}</div>
                <div className="mt-5 flex items-baseline justify-between gap-4"><h3>{title}</h3><span className="label flex-none">{String(i + 1).padStart(2, '0')} / {String(B.length).padStart(2, '0')}</span></div>
                <p className="label mt-1">{role}</p>
                <p className="mt-4 max-w-[54ch]">{text}</p>
                <p className="small mt-3">{rest.join('. ').split(/(ISBN .*)/).map((x, n) => n % 2 ? <span key={n} className="whitespace-nowrap">{x}</span> : x)}</p>
                {links.length
                  ? <p className="mt-2 flex flex-wrap gap-x-6">{links.map(([n, u]) => <a key={n} className="link py-2.5" href={u} aria-label={`${title} on ${n}`}>{n}</a>)}</p>
                  : <p className="small mt-3">Illustration shown in place of the published cover</p>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Teaching() {
  return (
    <Section id="teaching" title={<>Teaching and <i>service</i></>} intro="CELTA-certified, with a postgraduate diploma in special education and experience in curriculum development, academic coordination and student mentoring.">
      <div className="lines border-t border-rule">
        {TEACHING.map(([t, when, items]) => (
          <div key={t} className="grid gap-x-8 gap-y-4 border-b border-rule py-8 sm:grid-cols-[2fr_3fr]">
            <div><h3 className="title">{t}</h3><p className="small mt-2">{when}</p></div>
            <ul className="points space-y-3">{items.map(x => <Html key={x} as="li" text={x} />)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Talks() {
  const { open, list, toggle } = useMore('talks')
  return (
    <Section id="talks" oat title={<>Talks and <i>workshops</i></>} intro="Conference papers, workshops and webinars presented in Oman, Bahrain, India and the United Arab Emirates, in person and online.">
      <ol ref={list} className="lines border-t border-current/15">{TALKS.slice(0, open ? undefined : LIMIT).map(([when, title, note, kind]) => <Row key={when + title} when={when} title={title} note={note} kind={kind || 'Paper'} />)}</ol>
      <button className="btn noprint mt-8 max-sm:w-full" onClick={toggle}>{open ? 'Show fewer' : `Show all ${TALKS.length} talks`}</button>
      <details className="mt-8"><summary className="cursor-pointer ui py-2.5 transition-colors hover:text-clay">Conferences and lectures attended</summary><ul className="points mt-2 space-y-3">{ATTENDED.map(a => <li key={a}>{a}</li>)}</ul></details>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title={<>Education and <i>recognition</i></>}>
      <div className="space-y-14">
        {RECORD.map(([t, rows]) => (
          <div key={t}>
            <h3>{t}</h3>
            <ul className="lines mt-4 border-t border-rule">{rows.map(([when, what, note]) => (
              <li key={when + what} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[88px_1fr]"><span className="label pt-0.5">{when}</span><div><Html as="p" className="title" text={what} />{note && <Html as="p" className="small mt-1" text={note} />}</div></li>
            ))}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default function App() {
  useEffect(() => { startMotion() }, [])
  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-20 bg-paper px-4 py-3 focus:left-3">Skip to content</a>
      <Header />
      <main id="main"><Hero /><About /><Research /><Publications /><Books /><Teaching /><Talks /><Education /></main>
      <Contact />
    </>
  )
}
