// The loading scene is drawn by the script in index.html. It leaves once the tree has grown and the
// fonts and first picture are ready, and never later than a few seconds, however slow the network.
declare global { interface Window { loadingScene?: { ready: Promise<void>; leave: () => void } } }

export function hideLoader() {
  const scene = window.loadingScene
  if (!scene) return document.documentElement.classList.remove('loading')
  const pictures = [...document.querySelectorAll<HTMLImageElement>('.stage img')].map(img => img.decode().catch(() => {}))
  const loaded = Promise.all([document.fonts.ready, ...pictures])
  const limit = new Promise(done => setTimeout(done, 8000))
  Promise.all([Promise.race([loaded, limit]), scene.ready]).then(scene.leave)
}
