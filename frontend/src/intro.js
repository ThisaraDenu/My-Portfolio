import classic from './assets/head-turn.mp4'
import neon from './assets/neon-head-turn.mp4'
import classicPoster from './assets/head-turn.webp'
import neonPoster from './assets/neon-head-turn.webp'
import classicPortrait from './assets/thisara-classic.webp'
import neonPortrait from './assets/thisara-neon.webp'

export const videos = { classic, neon }
export const posters = { classic: classicPoster, neon: neonPoster }
export const portraits = { classic: classicPortrait, neon: neonPortrait }

// Reset only on a full page load. Keep links clicked after the reveal intact.
export function startAtHero() {
  const { history, location } = window
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (location.hash) {
    history.replaceState(history.state, '', location.pathname + location.search)
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

function loadImage(src) {
  const image = new Image()
  image.src = src
  return image.decode()
}

// Reuse the complete file for playback and theme changes. A <video> can
// otherwise make another set of range requests after a normal preload.
function loadVideo(src, update, signal) {
  return new Promise(resolve => {
    const request = new XMLHttpRequest()
    request.open('GET', src)
    request.responseType = 'blob'
    request.onprogress = event => {
      if (event.lengthComputable && event.total) update(event.loaded / event.total)
    }
    request.onloadend = () => {
      const ok = request.status >= 200 && request.status < 300 && request.response?.size
      resolve(ok ? URL.createObjectURL(request.response) : null)
    }
    signal.addEventListener('abort', () => request.abort(), { once: true })
    request.send()
  })
}

export async function prepareIntro(report, reducedMotion) {
  const controller = new AbortController()
  const readyVideos = {}
  const tasks = []
  let progress = 0

  // The two MP4s account for about 80% of the intro transfer. Include
  // partial video downloads so the meter advances on slower connections.
  function track(weight, start) {
    let previous = 0
    function update(fraction) {
      if (controller.signal.aborted) return
      progress += weight * (fraction - previous)
      previous = fraction
      report(Math.min(99, Math.floor(progress)))
    }
    tasks.push(Promise.resolve().then(() => start(update)).finally(() => update(1)))
  }

  const imageWeight = reducedMotion ? 24 : 4
  for (const theme of ['classic', 'neon']) {
    track(imageWeight, () => loadImage(posters[theme]))
    track(imageWeight, () => loadImage(portraits[theme]))
    if (!reducedMotion) {
      track(40, async update => {
        readyVideos[theme] = await loadVideo(videos[theme], update, controller.signal)
      })
    }
  }
  track(2, () => document.fonts?.load('400 1em "Bebas Neue"'))
  track(2, () => document.fonts?.load('600 1em "Manrope Variable"'))

  // A stalled request must never strand a visitor behind the loader.
  let timer
  await Promise.race([
    Promise.allSettled(tasks),
    new Promise(resolve => { timer = setTimeout(resolve, 20000) }),
  ])
  clearTimeout(timer)
  controller.abort()
  report(100)
  return readyVideos
}
