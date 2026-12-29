// A refresh should land where the reader was. Browsers mostly do this themselves, but on a URL
// with a #section they can jump back to that section. So remember the position when the page
// goes away and put it back after a reload. Links, back and forward are left to the browser.
const KEY = `scroll:${location.pathname}`

export function keepScroll() {
  window.addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(KEY, String(Math.round(window.scrollY)))
    } catch {
      // Storage can be blocked; the browser's own behaviour is fine then.
    }
  })

  const nav = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined
  if (nav?.type !== 'reload') return

  let saved: string | null
  try {
    saved = sessionStorage.getItem(KEY)
  } catch {
    return
  }
  if (saved === null) return
  const top = Number(saved)

  // Stop as soon as the reader moves the page.
  const user = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  let done = false
  const stop = () => {
    done = true
    user.forEach((type) => window.removeEventListener(type, stop))
  }
  user.forEach((type) => window.addEventListener(type, stop, { passive: true }))

  const restore = () => {
    if (!done) window.scrollTo({ top, behavior: 'instant' })
  }
  const settle = () => {
    restore()
    // The jump to #section can come just after load, so check once more.
    requestAnimationFrame(() => {
      restore()
      window.setTimeout(() => {
        restore()
        stop()
      }, 150)
    })
  }
  if (document.readyState === 'complete') settle()
  else {
    requestAnimationFrame(restore)
    window.addEventListener('load', settle, { once: true })
  }
}
