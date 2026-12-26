import './motion.js'
import { P, B, TALKS } from './data.js'
const $ = i => document.getElementById(i)

// Each theme takes one leaf colour from the tree in the banner.
const THEMES = [
  ['Disability and representation', '#2f9c95'],
  ['Education and wellbeing', '#f2b13c'],
  ['Gender, race and identity', '#e4573d'],
  ['Literature and environment', '#8fd0be'],
]
const leaf = c => `<svg class="leaf" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 18C1 8 8 1 18 2c1 10-6 17-16 16Z" fill="${c}"/></svg>`
const inScopus = p => /Springer|IEEE/.test(p[3])

// ---- publications
const LIMIT = 6
$('pubs').innerHTML = P.map(p => `<li><time>${p[0]}</time><div><h3><a href="${p[4]}">${p[2]}</a></h3><p>${p[3]}</p></div><p class="k"><span>${p[5]}${inScopus(p) ? ', Scopus' : ''}</span><span class="th">${leaf(THEMES[p[1]][1])}${THEMES[p[1]][0]}</span></p></li>`).join('')
const tests = { all: () => true, scopus: inScopus }
THEMES.forEach((_, i) => { tests[i] = p => p[1] === i })
const chip = (k, label, c) => `<button data-k="${k}" aria-pressed="${k === 'all'}">${c ? leaf(c) : ''}${label} <span>${P.filter(tests[k]).length}</span></button>`
$('filters').innerHTML = chip('all', 'All') + THEMES.map((t, i) => chip(i, t[0], t[1])).join('') + chip('scopus', 'In Scopus')
let key = 'all', open = false
const draw = () => {
  const hit = P.map(tests[key]), total = hit.filter(Boolean).length
  let n = 0
  ;[...$('pubs').children].forEach((l, i) => { l.hidden = !hit[i] || (!open && ++n > LIMIT) })
  $('count').textContent = `Showing ${open ? total : Math.min(total, LIMIT)} of ${total}, newest first`
  $('pubmore').hidden = total <= LIMIT
  $('pubmore').textContent = open ? 'Show fewer' : `Show all ${total} publications`
}
// Rows that stay glide to their new place instead of jumping.
const flow = change => {
  if (!document.startViewTransition || document.documentElement.classList.contains('still')) return change()
  const rows = [...$('pubs').children], name = on => rows.forEach((l, i) => { l.style.viewTransitionName = on && !l.hidden ? 'pub' + i : '' })
  name(true)
  const t = document.startViewTransition(() => { change(); name(true) })
  t.finished.finally(() => name(false))
}
$('filters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return
  flow(() => {
    key = b.dataset.k; open = false
    for (const x of $('filters').children) x.setAttribute('aria-pressed', x === b)
    draw()
  })
  b.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
// Opening moves focus to the first revealed row; closing returns to the section.
const reveal = (list, isOpen, section) => {
  if (isOpen) [...list.children].filter(l => !l.hidden)[LIMIT]?.querySelector('a')?.focus({ preventScroll: true })
  else $(section).scrollIntoView()
}
$('pubmore').onclick = () => { open = !open; draw(); reveal($('pubs'), open, 'publications') }
draw()

// ---- books
$('shelf').innerHTML = B.map(([title, info, text, cover, links]) => {
  const [first, ...rest] = info.split('. ')
  return `<article><div class="cv">${cover}</div><div><h3>${title}</h3><p class="by">${first}</p><p>${text}</p><p class="go">${links.map(l => `<a href="${l[1]}" aria-label="${title} on ${l[0]}">${l[0]}</a>`).join('') || '<small>Illustration shown in place of the published cover</small>'}</p><small>${rest.join('. ').replace(/ISBN (.*)/, '<span class="nb">ISBN $1</span>')}</small></div></article>`
}).join('')

// ---- talks
let tOpen = false
$('talkl').innerHTML = TALKS.map(t => `<li><time>${t[0]}</time><div><h3>${t[1]}</h3><p>${t[2]}</p></div><p class="k">${t[3] || 'Paper'}</p></li>`).join('')
const drawTalks = () => {
  ;[...$('talkl').children].forEach((l, i) => { l.hidden = !tOpen && i >= LIMIT })
  $('talkmore').textContent = tOpen ? 'Show fewer' : `Show all ${TALKS.length} talks`
}
$('talkmore').onclick = () => { tOpen = !tOpen; drawTalks(); if (!tOpen) $('talks').scrollIntoView() }
drawTalks()
addEventListener('beforeprint', () => document.querySelectorAll('.li li').forEach(l => { l.hidden = false }))
addEventListener('afterprint', () => { draw(); drawTalks() })

// ---- header
const menu = $('menu'), nav = $('nav')
const setMenu = o => { menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; nav.classList.toggle('open', o); solid() }
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
nav.onclick = e => { if (e.target.closest('a')) setMenu(false) }
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus() } })
document.addEventListener('click', e => { if (!e.target.closest('#bar')) setMenu(false) })
new IntersectionObserver(([e]) => $('bar').classList.toggle('past', !e.isIntersecting), { rootMargin: '-72px 0px 0px' }).observe(document.querySelector('h1'))
const solid = () => $('bar').classList.toggle('solid', scrollY > 8 || nav.classList.contains('open'))
addEventListener('scroll', solid, { passive: true })
solid()
const links = [...nav.querySelectorAll('a')]
const ind = nav.querySelector('.ind')
const slide = () => {
  const a = nav.querySelector('[aria-current]')
  ind.style.opacity = a ? 1 : 0
  if (a) ind.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`
}
addEventListener('resize', slide)
const spy = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) for (const a of links) a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
  slide()
}, { rootMargin: '-30% 0px -65% 0px' })
document.querySelectorAll('.band,.hero').forEach(b => spy.observe(b))

// ---- contact
$('cm').onclick = async e => {
  const b = e.target
  try { await navigator.clipboard.writeText('divkasaad@gmail.com'); b.textContent = 'Email address copied' } catch { b.textContent = 'Select the address to copy it' }
  setTimeout(() => { b.textContent = 'Copy email address' }, 2000)
}
const [mn, me, ms, mt] = ['mn', 'me', 'ms', 'mt'].map($), FIELDS = [mn, me, mt], hint = $('mo').textContent
const problem = f => {
  if (!f.value.trim()) return { mn: 'Enter your name', me: 'Enter your email address', mt: 'Write a message' }[f.id]
  return f.checkValidity() ? '' : 'Enter a full address, such as name@example.com'
}
const mark = f => { const t = problem(f); $(f.id + '-e').textContent = t; f.setAttribute('aria-invalid', !!t); return t }
const link = () => {
  const E = encodeURIComponent, name = mn.value.trim(), sub = ms.value + (name ? ' from ' + name : '')
  const body = `Dear Dr. Divya Hariharan,\n\n${mt.value.trim()}\n\nRegards,\n${name}\n${me.value.trim()}`
  $('sw').href = 'https://wa.me/96876451530?text=' + E(`Subject: ${ms.value}\n\n${body}`)
  $('sg').href = `https://mail.google.com/mail/?view=cm&fs=1&to=divkasaad@gmail.com&su=${E(sub)}&body=${E(body)}`
  $('sm').href = `mailto:divkasaad@gmail.com?subject=${E(sub)}&body=${E(body.replace(/\n/g, '\r\n'))}`
}
$('msg').onsubmit = e => e.preventDefault()
$('msg').addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') mark(e.target); link(); $('mo').textContent = hint })
FIELDS.forEach(f => f.addEventListener('blur', () => { if (f.value) mark(f) }))
for (const [id, n] of [['sw', 'WhatsApp'], ['sg', 'Gmail'], ['sm', 'your email app']]) $(id).onclick = e => {
  const bad = FIELDS.filter(mark)
  if (bad.length) { e.preventDefault(); bad[0].focus(); return }
  link(); $('mo').textContent = `Opening ${n}. Press send there to deliver the message.`
}
link()
