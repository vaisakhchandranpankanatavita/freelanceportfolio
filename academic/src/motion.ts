// @ts-nocheck  (small canvas code, checked by eye)
// Ambient motion: wind in the hero, ripples behind two sections, and one switch that stops all of it.
const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let saved: string | null = null
try { saved = localStorage.getItem('motion') } catch {}
let still = saved ? saved === 'off' : reduce.matches

const scenes = []
const FRAME = 1000 / 60
let raf = 0, last = 0
const loop = now => {
  const dt = Math.min(3, (now - last) / FRAME); last = now
  let busy = false
  for (const s of scenes) if (s.seen) { s.draw(dt, now / 1000); busy = true }
  raf = busy && !still && !document.hidden ? requestAnimationFrame(loop) : 0
}
const wake = () => {
  if (still) { for (const s of scenes) if (s.seen) s.draw(0, 4) } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop) }
}
const watchers = new Set<() => void>()
export const isStill = () => still
export const onStill = (f: () => void) => { watchers.add(f); return () => { watchers.delete(f) } }
const apply = () => {
  root.classList.toggle('still', still); root.classList.toggle('play', !still)
  wake(); watchers.forEach(f => f())
}
export const toggleStill = () => { still = !still; saved = 'set'; try { localStorage.setItem('motion', still ? 'off' : 'on') } catch {} apply() }
reduce.addEventListener('change', e => { if (!saved) { still = e.matches; apply() } })
document.addEventListener('visibilitychange', wake)

const scene = (canvas, host, draw) => {
  const s = { seen: false, w: 0, h: 0, x: -999, y: -999, vx: 0, vy: 0, ctx: canvas.getContext('2d') }
  s.draw = (dt, t) => draw(s, dt, t)
  new ResizeObserver(() => {
    const d = Math.min(2, devicePixelRatio || 1)
    s.w = canvas.clientWidth; s.h = canvas.clientHeight
    canvas.width = s.w * d; canvas.height = s.h * d
    s.ctx.setTransform(d, 0, 0, d, 0, 0)
    if (s.seen) wake()
  }).observe(canvas)
  new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; if (s.seen) wake() }).observe(canvas)
  host.addEventListener('pointermove', e => {
    const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top
    if (s.x > -999) { s.vx = Math.max(-30, Math.min(30, x - s.x)); s.vy = Math.max(-30, Math.min(30, y - s.y)) }
    s.x = x; s.y = y
  }, { passive: true })
  host.addEventListener('pointerleave', () => { s.x = s.y = -999; s.vx = s.vy = 0 })
  scenes.push(s)
  return s
}

const COLOURS = ['#2f9a92', '#8fd0c0', '#f4b63f', '#ffd97a', '#e2543f', '#f3806b']
let started = false
export const startMotion = () => {
  if (started) return
  started = true
  // ---- leaves leave the tree, ride the wind and scatter from the pointer
  const hero = document.getElementById('top'), stage = document.querySelector('.stage'), leaves = []
  const spawn = (s, l = {}, scatter) => {
    const W = stage.offsetWidth, left = (s.w - W) / 2, u = W / 1400, top = s.h - 480 * u
    l.x = left + (500 + Math.random() * 390) * u
    l.y = top + (70 + Math.random() * 130) * u
    l.vx = .3; l.vy = 0; l.age = 0
    l.life = 420 + Math.random() * 420
    l.size = (6 + Math.random() * 4) * Math.max(.8, Math.min(1.5, u))
    l.turn = Math.random() * 6.3; l.spin = (Math.random() - .5) * .05; l.flip = Math.random() * 6.3
    l.c = COLOURS[Math.random() * 6 | 0]
    if (scatter) { l.age = Math.random() * l.life; l.x += l.age * .9; l.y += (Math.random() - .3) * 160 * u }
    return l
  }
  scene(document.getElementById('wind'), hero, (s, dt, t) => {
    const { ctx, w, h } = s
    if (!w) return
    const want = w < 760 ? 14 : 34
    while (leaves.length < want) leaves.push(spawn(s, {}, true))
    leaves.length = want
    ctx.clearRect(0, 0, w, h)
    dt *= .6 // an unhurried wind
    const edge = h - stage.offsetHeight
    s.vx *= .92; s.vy *= .92
    for (const l of leaves) {
      // A slow swirling field; the pointer adds its own current.
      const a = Math.sin(l.x * .004 + t * .35) + Math.cos(l.y * .007 - t * .28)
      let fx = 1.15 + .7 * Math.cos(a), fy = .18 + .75 * Math.sin(a * 1.3)
      const dx = l.x - s.x, dy = l.y - s.y, d2 = dx * dx + dy * dy
      if (d2 < 26000) { const k = 1 - d2 / 26000, d = Math.sqrt(d2) || 1; fx += k * (s.vx * .55 + dx / d * 2.4); fy += k * (s.vy * .55 + dy / d * 2.4) }
      l.vx += (fx - l.vx) * .045 * dt; l.vy += (fy - l.vy) * .045 * dt
      l.x += l.vx * dt; l.y += l.vy * dt; l.age += dt
      l.turn += (l.spin + l.vy * .012) * dt; l.flip += .045 * dt
      if (l.age > l.life || l.x > w + 30 || l.y > h + 30) spawn(s, l)
      // Fade at birth and death, and before reaching the text above the picture.
      const o = Math.min(1, l.age / 50, (l.life - l.age) / 70, (l.y - edge + 10) / 50)
      if (o <= 0) continue
      ctx.save()
      ctx.globalAlpha = o; ctx.translate(l.x, l.y); ctx.rotate(l.turn); ctx.scale(1, .35 + .65 * Math.abs(Math.cos(l.flip)))
      ctx.beginPath(); ctx.ellipse(0, 0, l.size, l.size * .44, 0, 0, 6.3); ctx.fillStyle = l.c; ctx.fill()
      ctx.restore()
    }
  })

  // ---- water lines that swell around the pointer
  document.querySelectorAll('.ripple').forEach(c => scene(c, c.parentElement, (s, dt, t) => {
    const { ctx, w, h } = s
    if (!w) return
    s.px = s.x < -900 ? s.px ?? w * .75 : (s.px ?? s.x) + (s.x - (s.px ?? s.x)) * .08 * dt
    s.py = s.x < -900 ? s.py ?? h * .3 : (s.py ?? s.y) + (s.y - (s.py ?? s.y)) * .08 * dt
    s.f = (s.f ?? 0) + ((s.x < -900 ? 0 : 1) - (s.f ?? 0)) * .05 * dt
    ctx.clearRect(0, 0, w, h)
    ctx.lineWidth = 1.25; ctx.strokeStyle = '#d3c9b7'
    for (let i = 0, y0 = 8; y0 < h; i++, y0 += 26) {
      ctx.beginPath()
      for (let x = -12; x <= w + 12; x += 12) {
        const dx = (x - s.px) / 190, dy = (y0 - s.py) / 110, near = Math.exp(-dx * dx - dy * dy) * s.f
        const y = y0 + Math.sin(x * .006 + t * .5 + i * .42) * 13 + Math.sin(x * .013 - t * .36 + i * .8) * 6 + near * Math.sin(dx * 3 - t * 2.2) * 24
        x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  }))

  // ---- a field in the wind: contour lines, gusts crossing them, and a few leaves riding along
  document.querySelectorAll('.field-bg canvas').forEach(c => {
    const drift = []
    // The shape of the ground at a point; lines and leaves both follow it.
    const rise = (x, y, t) => {
      const gust = Math.exp(-((((x * .8 + y * .5 - t * 95) % 1900 + 1900) % 1900 - 500) ** 2) / 60000)
      return Math.sin(x * .0042 + y * .0021 + t * .32) * 24 + Math.sin(x * .0105 - y * .004 - t * .5) * 8 + gust * Math.sin(x * .021 - t * 2) * 11
    }
    scene(c, c.closest('section'), (s, dt, t) => {
      const { ctx, w, h } = s
      if (!w) return
      ctx.clearRect(0, 0, w, h)
      // slow colour, as if clouds were passing
      const wash = (x, y, r, rgb, a) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`)
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      }
      const big = Math.max(w, h) * .55
      wash(w * (.2 + .16 * Math.sin(t * .16)), h * (.35 + .22 * Math.cos(t * .13)), big, '143,208,192', .2)
      wash(w * (.82 + .14 * Math.cos(t * .14)), h * (.6 + .24 * Math.sin(t * .17)), big, '246,190,140', .18)

      s.px = s.x < -900 ? s.px ?? w * .3 : (s.px ?? s.x) + (s.x - (s.px ?? s.x)) * .08 * dt
      s.py = s.x < -900 ? s.py ?? h * .5 : (s.py ?? s.y) + (s.y - (s.py ?? s.y)) * .08 * dt
      s.f = (s.f ?? 0) + ((s.x < -900 ? 0 : 1) - (s.f ?? 0)) * .05 * dt
      const gap = w < 760 ? 34 : 40
      ctx.lineWidth = 1.2; ctx.strokeStyle = '#e2d8c7'
      ctx.beginPath()
      for (let y0 = -30; y0 < h + 40; y0 += gap) for (let x = -14; x <= w + 14; x += 14) {
        const dx = (x - s.px) / 200, dy = (y0 - s.py) / 130, near = Math.exp(-dx * dx - dy * dy) * s.f
        const y = y0 + rise(x, y0, t) + near * Math.sin(dx * 3 - t * 2) * 18
        x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.stroke()

      const want = w < 760 ? 8 : 18
      while (drift.length < want) drift.push({ x: Math.random() * w, y: (drift.length + Math.random()) / want * h, v: .35 + Math.random() * .5, s: 5 + Math.random() * 4, f: Math.random() * 6.3, c: COLOURS[Math.random() * 6 | 0] })
      drift.length = want
      for (const l of drift) {
        l.x += l.v * dt
        if (l.x > w + 20) { l.x = -20; l.y = Math.random() * h }
        const y = l.y + rise(l.x, l.y, t), lean = Math.atan2(rise(l.x + 8, l.y, t) - rise(l.x - 8, l.y, t), 16)
        // Leaves keep to the open side of the page and thin out before they reach the words.
        const clear = w < 1024 ? .16 : .1 + .55 * Math.min(1, Math.max(0, (w * .36 - l.x) / 90, (l.x - w * .95) / 40))
        ctx.save(); ctx.globalAlpha = clear; ctx.translate(l.x, y); ctx.rotate(lean + Math.sin(t * 1.1 + l.f) * .7); ctx.scale(1, .4 + .6 * Math.abs(Math.cos(t * .8 + l.f)))
        ctx.beginPath(); ctx.ellipse(0, 0, l.s, l.s * .44, 0, 0, 6.3); ctx.fillStyle = l.c; ctx.fill(); ctx.restore()
      }
    })
  })

  // CSS loops rest while their scene is off screen.
  const rest = new IntersectionObserver(es => { for (const e of es) e.target.classList.toggle('away', !e.isIntersecting) }, { rootMargin: '80px' })
  document.querySelectorAll('.stage, .sea, .thesis, .tide').forEach(e => rest.observe(e))

  // The sky and sea shift a little with the pointer, by the depth set in the stylesheet.
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || still) return
    stage.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3))
    stage.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3))
  }, { passive: true })
  hero.addEventListener('pointerleave', () => { stage.style.removeProperty('--mx'); stage.style.removeProperty('--my') })
  apply()
}
