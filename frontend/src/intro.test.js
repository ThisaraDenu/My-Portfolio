import { prepareIntro, startAtHero } from './intro'

const decode = Image.prototype.decode
const createURL = URL.createObjectURL
let requests
let images

beforeEach(() => {
  requests = []
  images = []
  Image.prototype.decode = function () {
    images.push(this.src.split('/').pop())
    return Promise.resolve()
  }
  URL.createObjectURL = blob => 'blob:' + blob.name
  jest.spyOn(window, 'XMLHttpRequest').mockImplementation(() => ({
    open(method, src) { this.src = src },
    send() { requests.push(this) },
    abort() { this.onloadend() },
  }))
})

afterEach(() => {
  jest.restoreAllMocks()
  jest.useRealTimers()
  Image.prototype.decode = decode
  URL.createObjectURL = createURL
})

test('starts at the hero on reload even when Contact was the last section', () => {
  const { history, location } = window
  const originalUrl = location.href
  const originalState = history.state
  const originalRestoration = history.scrollRestoration
  const scroll = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
  try {
    history.scrollRestoration = 'auto'
    history.replaceState({ idx: 1 }, '', '/?from=portfolio#contact')
    startAtHero()
    expect(location.hash).toBe('')
    expect(location.search).toBe('?from=portfolio')
    expect(history.state).toEqual({ idx: 1 })
    expect(history.scrollRestoration).toBe('manual')
    expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' })
  } finally {
    history.replaceState(originalState, '', originalUrl)
    if (originalRestoration === undefined) delete history.scrollRestoration
    else history.scrollRestoration = originalRestoration
  }
})

test('prepares only the two hero and About themes and waits for the final video', async () => {
  const progress = []
  const ready = prepareIntro(value => progress.push(value), false)
  await Promise.resolve()
  expect(images).toEqual(['head-turn.webp', 'thisara-classic.webp', 'neon-head-turn.webp', 'thisara-neon.webp'])
  expect(requests.map(request => request.src)).toEqual(['head-turn.mp4', 'neon-head-turn.mp4'])
  const [classic, neon] = requests
  classic.onprogress({ lengthComputable: true, loaded: 5, total: 10 })
  expect(progress[progress.length - 1]).toBeGreaterThan(0)
  classic.status = 200
  classic.response = { name: 'classic', size: 10 }
  classic.onloadend()
  await Promise.resolve()
  expect(progress).not.toContain(100)
  neon.status = 404
  neon.onloadend()
  await expect(ready).resolves.toEqual({ classic: 'blob:classic', neon: null })
  expect(progress[progress.length - 1]).toBe(100)
  expect(progress).toEqual([...progress].sort((a, b) => a - b))
})

test('reduced motion gets both sets of still images without requesting video', async () => {
  await prepareIntro(jest.fn(), true)
  expect(images).toHaveLength(4)
  expect(requests).toHaveLength(0)
})

test('stalled transfers cannot keep the intro open indefinitely', async () => {
  jest.useFakeTimers()
  const report = jest.fn()
  const ready = prepareIntro(report, false)
  await Promise.resolve()
  jest.advanceTimersByTime(20000)
  await ready
  expect(report).toHaveBeenLastCalledWith(100)
})
