// Onthullen bij het scrollen: elk blok wacht tot het zelf in beeld komt, in plaats van tot zijn
// hele sectie in beeld is. Blokken die tegelijk verschijnen komen kort na elkaar (--rd).
// Lege waarde: het blok heeft al een eigen animatie en wacht alleen. Anders de naam van de beweging.
const TARGETS = [
  ['.page-sec:not(.sec-hero) .rise:not(.sec-top *)', ''],
  ['.xp-row', ''],
  ['.project-group > .label', 'up'],
  ['.project-card', 'tile'],
  ['.phone', 'tilt'],
  ['.desktop-demo', 'wipe'],
  ['.log li', 'left'],
  ['.adr-card', 'up'],
  ['.relay', 'up'],
  ['.sources li', 'left'],
  ['.edu-banner', 'zoom'],
  ['.edu-grid .label', 'up'],
  ['.page-footer', 'up'],
]

export function watchReveals(root) {
  if (!root || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.style.setProperty('--rd', `${Math.min(n++, 6) * 0.08}s`)
        e.target.dataset.seen = ''
        io.unobserve(e.target)
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -5% 0px' },
  )
  for (const [selector, kind] of TARGETS) {
    for (const el of root.querySelectorAll(selector)) {
      if (el.dataset.rv !== undefined) continue
      el.dataset.rv = kind
      io.observe(el)
    }
  }
  return () => io.disconnect()
}
