import { useEffect, useLayoutEffect, useState } from 'react'
import Lenis from 'lenis'
import { Icon, INTEREST_ICON, PROFILE_ICON, ROLE_ICON } from './icons'
import portrait from './assets/portrait.png'
import {
  NAME, EMAIL, PHONE, BASE, ROUTES, INTERESTS, PROFILES, EDUCATION, RECOGNITION, MEMBERSHIPS,
  CHAPTERS, CONFERENCE_PAPERS, ABOUT, LANGUAGES, SCOPUS_ID, SKILLS, ALSO_INTERESTED, ARTICLES, PATENTS, BOOKS, STUDENT_WORK, MAGAZINES, TALKS, TEACHING, type Pub, SCOPUS_URL, VIDEO } from './data'

type Id = (typeof ROUTES)[number]['id']

function useRoute(): Id {
  const read = (): Id => {
    const h = window.location.hash.replace(/^#\/?/, '')
    return (ROUTES.find(r => r.id === h)?.id ?? 'bio') as Id
  }
  const [r, setR] = useState<Id>(read)
  useEffect(() => {
    const on = () => { setR(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="xl" href={href} target="_blank" rel="noreferrer">{children}<Icon name={/youtu/.test(href) ? 'play' : 'out'} size={13} /></a>
)

function chipFor(href: string, label?: string) {
  if (/youtu/.test(href)) return { label: label ?? 'Watch video', icon: 'play' }
  if (/doi\.org/.test(href)) return { label: label ?? 'DOI', icon: 'file' }
  if (/amazon\./.test(href)) return { label: label ?? 'View book', icon: 'book' }
  if (/\.pdf($|\?)/.test(href)) return { label: label ?? 'PDF', icon: 'file' }
  return { label: label ?? 'Read online', icon: 'out' }
}
const ytId = (u: string) => u.match(/youtu\.be\/([\w-]{6,})|[?&]v=([\w-]{6,})|embed\/([\w-]{6,})/)?.slice(1).find(Boolean)
const Chips = ({ href, label }: { href?: string; label?: string }) => {
  if (!href) return null
  const vid = /youtu/.test(href) ? ytId(href) : undefined
  if (vid) return (
    <a className="vthumb" href={href} target="_blank" rel="noreferrer" aria-label="Watch video on YouTube">
      <img src={`https://i.ytimg.com/vi/${vid}/hqdefault.jpg`} alt="" loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }} />
      <span className="vid-play"><Icon name="play" size={22} /></span>
      <span className="vthumb-cap"><Icon name="play" size={12} />Watch on YouTube</span>
    </a>
  )
  const c = chipFor(href, label)
  return <span className="lk"><a className="chip" href={href} target="_blank" rel="noreferrer"><Icon name={c.icon} size={13} />{c.label}<Icon name="out" size={10} /></a></span>
}

const PLink = ({ label, href }: { label: string; href: string }) => (
  <a className="pl" href={href} target="_blank" rel="noreferrer"><Icon name={PROFILE_ICON[label] ?? 'out'} size={16} />{label}<Icon name="out" size={12} /></a>
)

function RoleTag({ role }: { role: string }) {
  const k = role.split(' ')[0].toLowerCase()
  return <span className={`role r-${k}`}><Icon name={ROLE_ICON[k] ?? 'file'} size={12} />{role}</span>
}

function ScrollUi() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    // lock the hero height once (re-measured only when the width changes) so mobile toolbars collapsing while scrolling never move the layout
    let w = 0
    const lock = () => {
      if (w === window.innerWidth) return
      w = window.innerWidth
      document.documentElement.style.setProperty('--vh0', `${window.innerHeight}px`)
    }
    lock()
    window.addEventListener('resize', lock)
    return () => window.removeEventListener('resize', lock)
  }, [])
  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0))
        setShow(window.scrollY > 700)
        const h = document.querySelector('.intro-text h1')
        document.documentElement.dataset.nameIn = !h || h.getBoundingClientRect().bottom < 72 ? '1' : '0'
      })
    }
    const onHash = () => { setTimeout(on, 60); setTimeout(on, 400) }
    window.addEventListener('hashchange', onHash)
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); window.removeEventListener('hashchange', onHash) }
  }, [])
  return (
    <button type="button" className={`totop${show ? ' on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="up" size={18} /></button>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <section className="row"><h2>{label}</h2><div className="row-body">{children}</div></section>
}

function PubList({ items }: { items: Pub[] }) {
  return (
    <ol className="pubs">
      {items.map(p => (
        <li key={p.title}>
          <span className="py">{p.date.match(/\d{4}/)?.[0]}</span>
          <div>
            <p className="pt">{p.href ? <Ext href={p.href}>{p.title}</Ext> : p.title}</p>
            <p className="pm"><i>{p.venue}</i>. {p.detail}. {p.date}.</p>
            <Chips href={p.href} label={p.label} />
          </div>
        </li>
      ))}
    </ol>
  )
}

function Bio() {
  return (
    <>
      <section className="intro">
        <div className="intro-text">
          <h1>{NAME}</h1>
          <p className="lede">
            I research how autism and disability are represented in literature and media, and how English can be taught inclusively. I teach English literature at Al Bayan College, Muscat, Oman.
          </p>
          <p className="ilabel">Research interests</p>
          <ul className="interests" aria-label="Research interests">{INTERESTS.map(i => <li key={i}><Icon name={INTEREST_ICON[i]} size={17} />{i}</li>)}</ul>
          <p className="facts">{ARTICLES.length + CHAPTERS.length + CONFERENCE_PAPERS.length} papers and chapters · {PATENTS.length} patents · {TALKS.length} talks since 2019</p>
          <p className="links">
            <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Divya-Hariharan-CV.pdf" className="pl"><Icon name="download" size={16} />Download CV</a>
            {PROFILES.slice(0, 3).map(p => <PLink key={p.label} {...p} />)}
          </p>
        </div>
        <aside className="side">
          <figure className="portrait"><img src={portrait} alt={`Portrait of ${NAME}`} /></figure>
          <dl className="card">
            <div><dt><Icon name="cap" size={15} />Position</dt><dd>Lecturer in English literature, Al Bayan College</dd></div>
            <div><dt><Icon name="pin" size={15} />Based in</dt><dd>{BASE}</dd></div>
            <div><dt><Icon name="mail" size={15} />Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          </dl>
        </aside>
      </section>

      <div className="rows">
        <Row label="About"><p>{ABOUT}</p></Row>
        <Row label="Position">
          <p>Lecturer in English literature, Al Bayan College, Halban, Muscat, since 2019. Coordinator of the General Requirement Unit, 2023–24. Editor of the college newsletter, <i>Bayan Post</i>.</p>
        </Row>
        <Row label="Recent publications">
          <PubList items={[...ARTICLES.slice(0, 3)]} />
          <p className="more"><a href="#/publications">All publications</a></p>
        </Row>
        <Row label="Education">
          <ul className="edu">
            {EDUCATION.map(e => (
              <li key={e.what}>
                <span className="yr">{e.when}</span>
                <span><b>{e.what}</b>, {e.where}.{e.note ? <> <span className="soft">{e.note}.</span></> : null}</span>
              </li>
            ))}
          </ul>
        </Row>
        <Row label="Recognition">
          <ul className="edu">{RECOGNITION.map(r => <li key={r.text}><span className="yr">{r.year}</span><span>{r.href ? <Ext href={r.href}>{r.text}</Ext> : r.text}{r.href && !/youtu/.test(r.href) && <Chips href={r.href} />}</span></li>)}</ul>
        </Row>
        <Row label="Featured video">
          <a className="vid" href={VIDEO.href} target="_blank" rel="noreferrer">
            <span className="vid-thumb">
              <img src={`https://i.ytimg.com/vi/${VIDEO.id}/hqdefault.jpg`} alt="" loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }} />
              <span className="vid-play"><Icon name="play" size={30} /></span>
            </span>
            <span className="vid-cap"><span className="vid-t">{VIDEO.title}</span><span className="soft">{VIDEO.note}</span><span className="vid-go">Watch on YouTube<Icon name="out" size={12} /></span></span>
          </a>
        </Row>
        <Row label="Books and anthologies">
          <ul className="edu">{BOOKS.map(b => <li key={b.title}><span className="yr">{b.year}</span><span>{b.href ? <Ext href={b.href}><i>{b.title}</i></Ext> : <i>{b.title}</i>}. <span className="soft">{b.detail}.</span><Chips href={b.href} /></span></li>)}</ul>
        </Row>
        <Row label="Skills">
          <ul className="skills">{SKILLS.map(s => <li key={s.group}><b>{s.group}</b><span>{s.items}</span></li>)}</ul>
        </Row>
        <Row label="Also interested in">
          <ul className="plain">{ALSO_INTERESTED.map(i => <li key={i}>{i}</li>)}</ul>
        </Row>
        <Row label="Languages">
          <ul className="plain">{LANGUAGES.map(i => <li key={i}>{i}</li>)}</ul>
        </Row>
        <Row label="Memberships">
          <ul className="plain stack">{MEMBERSHIPS.map(m => <li key={m}>{m}</li>)}</ul>
        </Row>
      </div>
    </>
  )
}

function Publications() {
  return (
    <>
      <PageHead icon="book" title="Selected publications" lead="Journal articles, book chapters, conference papers and patents, newest first within each group." />
      <div className="rows">
        <Row label={`Book chapters (${CHAPTERS.length})`}><PubList items={CHAPTERS} /></Row>
        <Row label={`Conference papers (${CONFERENCE_PAPERS.length})`}><PubList items={CONFERENCE_PAPERS} /></Row>
        <Row label={`Journal articles (${ARTICLES.length})`}><PubList items={ARTICLES} /></Row>
        <Row label={`Patents (${PATENTS.length})`}><PubList items={PATENTS} /></Row>
        <Row label="Student collaborations">
          <p className="soft lead-in">Papers written with students at Al Bayan College, and creative writing magazines produced under supervision.</p>
          <ol className="pubs">
            {STUDENT_WORK.map(s => <li key={s.title} className="flat"><p className="pt"><Ext href={s.href}>{s.title}</Ext></p><p className="pm">{s.detail}.</p><Chips href={s.href} label="Read article" /></li>)}
          </ol>
          <ul className="edu mags">{MAGAZINES.map(m => <li key={m.title}><span className="yr">{m.year}</span><span><i>{m.title}</i>, creative writing magazine</span></li>)}</ul>
        </Row>
        <Row label="Profiles">
          <p className="links tight">{PROFILES.map(p => <PLink key={p.label} {...p} />)}</p>
        </Row>
      </div>
    </>
  )
}

function Talks() {
  const years = Array.from(new Set(TALKS.map(t => t.year)))
  return (
    <>
      <PageHead icon="mic" title="Talks" lead="Papers presented and conferences attended, from 2019 to 2025." />
      <div className="rows">
        {years.map(y => (
          <Row key={y} label={y}>
            <ul className="talks">
              {TALKS.filter(t => t.year === y).map(t => (
                <li key={t.title + t.date}>
                  <p className="pt">{t.title}</p>
                  <p className="pm">{t.event}, {t.where}. {t.date}. <RoleTag role={t.role} /></p>
                  <Chips href={t.href} label="Published paper" />
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </div>
    </>
  )
}

function Teaching() {
  const T = TEACHING
  return (
    <>
      <PageHead icon="cap" title="Teaching" lead="English language and literature, writing support and inclusive practice in higher education." />
      <div className="rows">
        <Row label="Current position">
          <p><b>{T.position.title}</b>, {T.position.where}. {T.position.when}.</p>
          <p className="soft">{T.coordinator}.</p>
          <ul className="bul">{T.duties.map(d => <li key={d}>{d}</li>)}</ul>
        </Row>
        <Row label="Earlier roles">
          <ul className="edu">{T.earlier.map(e => <li key={e.role}><span className="yr">{e.when}</span><span><b>{e.role}</b>, {e.where}.{e.note ? <> <span className="soft">{e.note}</span></> : null}</span></li>)}</ul>
        </Row>
        <Row label="Training and certification">
          <ul className="edu">{T.training.map(t => <li key={t.what}><span className="yr">{t.when || ' '}</span><span>{t.what}</span></li>)}</ul>
        </Row>
        <Row label="Skills">
          <ul className="skills">{SKILLS.map(s => <li key={s.group}><b>{s.group}</b><span>{s.items}</span></li>)}</ul>
        </Row>
        <Row label="Platforms"><p>{T.tools}</p></Row>
      </div>
    </>
  )
}

function Contact() {
  return (
    <>
      <PageHead icon="mail" title="Contact" lead={`Based in ${BASE}. Happy to hear from researchers, editors and students.`} />
      <div className="rows">
        <Row label="Email"><p><a className="pl big" href={`mailto:${EMAIL}`}><Icon name="mail" size={20} />{EMAIL}</a></p></Row>
        <Row label="Phone"><p><a className="pl big" href={`tel:${PHONE.replace(/[^+\d]/g, '')}`}><Icon name="phone" size={20} />{PHONE}</a></p></Row>
        <Row label="Profiles">
          <p className="links tight">{PROFILES.map(p => <PLink key={p.label} {...p} />)}</p>
          <p className="soft pl"><Icon name="scopus" size={16} /><a href={SCOPUS_URL} target="_blank" rel="noreferrer">Scopus author ID {SCOPUS_ID}</a></p>
        </Row>
        <Row label="Languages"><p className="pl"><Icon name="langs" size={18} />{LANGUAGES.join(', ')}</p></Row>
        <Row label="CV"><p><a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Divya-Hariharan-CV.pdf" className="pl"><Icon name="download" size={16} />Download CV (PDF)</a></p></Row>
      </div>
    </>
  )
}

function PageHead({ title, lead, icon }: { title: string; lead: string; icon?: string }) {
  return <header className="phead">{icon && <span className="pico"><Icon name={icon} size={26} /></span>}<h1>{title}</h1><p className="lede sm">{lead}</p></header>
}

function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    document.documentElement.classList.add('splashing')
    const t = setTimeout(() => { document.documentElement.classList.remove('splashing'); onDone() }, 3000)
    return () => { clearTimeout(t); document.documentElement.classList.remove('splashing') }
  }, [onDone])
  const word = 'portfolio.'
  return (
    <div className="splash" aria-hidden="true">
      <h2 className="sp-title">
        {word.split('').map((c, i) => <span key={i} className="sp-mask"><span style={{ animationDelay: `${0.25 + i * 0.055}s` }}>{c}</span></span>)}
      </h2>
      <i className="sp-v" /><i className="sp-h" />
      <div className="sp-meta">
        <p className="sp-name">
          {['DIVYA', 'HARIHARAN'].map((w, r) => (
            <span key={w} className="sp-row">{w.split('').map((c, i) => <span key={i} style={{ animationDelay: `${1 + r * 0.25 + i * 0.045}s` }}>{c}</span>)}</span>
          ))}
        </p>
        <p className="sp-sub">Academic portfolio</p>
      </div>
      <p className="sp-foot">ENGLISH LITERATURE</p>
    </div>
  )
}

function useSmooth() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 0.85, touchMultiplier: 1.4 })
    let id = 0
    const raf = (t: number) => {
      l.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    const to = () => l.scrollTo(0, { immediate: true })
    window.addEventListener('hashchange', to)
    return () => { cancelAnimationFrame(id); window.removeEventListener('hashchange', to); l.destroy() }
  }, [])
}

function useReveal(dep: string) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('.row, .intro-text > *, .portrait, .phead > *, .pubs > li, .talks > li, .edu li, .plain li, .bul li, .links, .more'))
    const seen = new Map<Element, number>()
    els.forEach(e => {
      const p = e.parentElement!
      const n = seen.get(p) ?? 0
      seen.set(p, n + 1)
      e.classList.add('rv')
      e.style.setProperty('--d', `${Math.min(n, 7) * 70}ms`)
    })
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.04 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [dep])
}

function LinkModal() {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const el = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (!el || el.hasAttribute('download') || el.closest('.lm')) return
      const h = el.getAttribute('href') || ''
      if (!/^https?:\/\//i.test(h) || el.hostname === location.hostname || /(^|\.)(youtu\.be|youtube\.com)$/i.test(el.hostname)) return
      e.preventDefault(); setUrl(h)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  useEffect(() => {
    if (!url) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setUrl(null) }
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [url])
  if (!url) return null
  const vid = /youtu/.test(url) ? ytId(url) : undefined
  const src = vid ? `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0` : url
  let host = ''
  try { host = new URL(url).hostname.replace(/^www\./, '') } catch { /* ignore */ }
  return (
    <div className="lm" role="dialog" aria-modal="true" aria-label={`Preview of ${host}`} data-lenis-prevent onClick={e => { if (e.target === e.currentTarget) setUrl(null) }}>
      <div className="lm-box">
        <div className="lm-bar">
          <span className="lm-host">{host}</span>
          <a className="lm-open" href={url} target="_blank" rel="noreferrer">Open in new tab<Icon name="out" size={12} /></a>
          <button type="button" className="lm-x" aria-label="Close preview" onClick={() => setUrl(null)}><Icon name="close" size={18} /></button>
        </div>
        <iframe key={src} className="lm-frame" src={src} title={host} allow="autoplay; encrypted-media; fullscreen" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        <p className="lm-note">If the page stays blank, the site does not allow previews. Use Open in new tab.</p>
      </div>
    </div>
  )
}

export default function App() {
  const route = useRoute()
  const [splash, setSplash] = useState(() => {
    try { if (sessionStorage.getItem('dh-splash') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false; sessionStorage.setItem('dh-splash', '1') } catch { /* ignore */ }
    return true
  })
  useSmooth()
  useReveal(splash ? 'splash' : route)
  useEffect(() => { document.title = `${route === 'bio' ? NAME : ROUTES.find(r => r.id === route)!.label} · ${NAME}` }, [route])
  return (
    <>
    {splash && <Splash onDone={() => setSplash(false)} />}
    <LinkModal />
    <div className="shell">
      <header className="top">
        <a className="mark" href="#/">{NAME}</a>
        <nav aria-label="Primary">
          {ROUTES.map(r => <a key={r.id} href={r.hash} className={route === r.id ? 'on' : ''} aria-current={route === r.id ? 'page' : undefined}>{r.label}</a>)}
        </nav>
      </header>
      <main key={route}>
        {route === 'bio' && <Bio />}
        {route === 'publications' && <Publications />}
        {route === 'talks' && <Talks />}
        {route === 'teaching' && <Teaching />}
        {route === 'contact' && <Contact />}
      </main>
      <ScrollUi />
      <footer><span>{NAME}, {BASE}</span><span className="fl"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="#/contact">Contact</a></span></footer>
    </div>
    </>
  )
}
