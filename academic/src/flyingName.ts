// The hero name travels into the top bar as the page scrolls, and back again on the way up.
// The words that move are the ones in the bar: at the top of the page they are stretched over
// the matching words of the heading (which stays in place, invisible, for screen readers).
import { isStill, onStill } from './motion'

export function flyingName(onDock: (docked: boolean) => void) {
  const from = [...document.querySelectorAll<HTMLElement>('[data-from]')]
  const to = [...document.querySelectorAll<HTMLElement>('[data-to]')]
  const fade = [...document.querySelectorAll<HTMLElement>('[data-fade]')] // the line under the name, out of the way
  // Where the two words sit in the heading (h) and in the bar (b), in viewport pixels at the top of the page.
  let h: DOMRect[] = [], b: DOMRect[] = []
  let distance = 1, scale = 1, p = 0, raf = 0, last = 0

  const target = () => Math.min(1, Math.max(0, scrollY / distance))
  const ease = (n: number) => { const c = Math.min(1, Math.max(0, n)); return c * c * (3 - 2 * c) }
  const mix = (from: number, to: number, n: number) => from + (to - from) * n
  const draw = () => {
    // Without motion the name is simply in one place or the other.
    const q = isStill() ? +(p > .6) : p
    if (q === 1) to.forEach(word => { word.style.transform = '' })
    else {
      const across = ease(q), a = ease(q / .4)
      const x = mix(h[0].left, b[0].left, across), y = b[0].top + (h[0].top - b[0].top) * (1 - q) ** 3
      // The surname first slides clear to the side, then rises into line, so the words never collide.
      const gap = mix((h[1].left - h[0].left) / scale, b[1].left - b[0].left, a)
      // Never wider than the screen on the way.
      const size = Math.min(mix(scale, 1, across), (document.documentElement.clientWidth - x - 10) / (gap + b[1].width))
      const x2 = x + gap * size
      const y2 = y + mix((h[1].top - h[0].top) / scale, b[1].top - b[0].top, ease((q - .35) / .65)) * size
      to[0].style.transform = `translate(${x - b[0].left}px, ${y - b[0].top}px) scale(${size})`
      to[1].style.transform = `translate(${x2 - b[1].left}px, ${y2 - b[1].top}px) scale(${size})`
    }
    fade.forEach(el => { el.style.opacity = String(Math.max(0, 1 - q * 5)) })
    onDock(q > .78)
  }
  const step = (now: number) => {
    const goal = target(), dt = Math.min(50, now - last)
    last = now
    // Eases after the scroll, and never crosses faster than in about a second, however quick the flick.
    const move = (goal - p) * (1 - Math.exp(-dt / 240)), most = dt / 950
    p += Math.max(-most, Math.min(most, move))
    if (Math.abs(goal - p) < .002 || isStill()) p = goal
    draw()
    raf = p === goal ? 0 : requestAnimationFrame(step)
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step) } }
  const measure = () => {
    to.forEach(word => { word.style.transform = '' })
    h = from.map(word => { const r = word.getBoundingClientRect(); return new DOMRect(r.x, r.y + scrollY, r.width, r.height) })
    b = to.map(word => word.getBoundingClientRect())
    scale = h[0].height / b[0].height
    distance = Math.max(280, h[0].top - b[0].top)
    p = target()
    draw()
  }

  document.documentElement.classList.add('flying')
  measure()
  const resize = new ResizeObserver(measure)
  resize.observe(document.getElementById('top')!)
  document.fonts.ready.then(measure)
  addEventListener('scroll', wake, { passive: true })
  addEventListener('resize', measure)
  const unwatch = onStill(draw)
  return () => {
    cancelAnimationFrame(raf); resize.disconnect(); unwatch()
    removeEventListener('scroll', wake); removeEventListener('resize', measure)
    document.documentElement.classList.remove('flying')
  }
}
