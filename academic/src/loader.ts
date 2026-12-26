// Lifts the loading screen (drawn in index.html) once the fonts and the first picture are ready:
// not before the tree has grown, and never later than a few seconds, however slow the network.
export function hideLoader() {
  const loader = document.getElementById('loader')
  if (!loader) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = (ms: number) => new Promise(done => setTimeout(done, ms))
  const ready = Promise.all([document.fonts.ready, ...[...document.querySelectorAll<HTMLImageElement>('.stage img')].map(img => img.decode().catch(() => {}))])
  const leave = () => {
    if (loader.classList.contains('done')) return
    loader.classList.add('done')
    document.documentElement.classList.remove('loading')
    setTimeout(() => loader.remove(), 1000)
  }
  loader.addEventListener('click', leave) // a tap skips it
  Promise.all([Promise.race([ready, wait(4000)]), wait(reduce ? 300 : 2200)]).then(leave)
}
