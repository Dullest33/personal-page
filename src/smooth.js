// Zacht, glijdend scrollen met muis en trackpad (zoals Lenis): het wiel zet een doel, de pagina
// glijdt er met een lerp naartoe. Aanraakschermen, toetsenbord en de scrollbalk blijven native.
// Uit bij prefers-reduced-motion.
let target = 0
let current = 0
let raf = 0
let lastSet = -1
const LERP = 0.085

const maxY = () => document.documentElement.scrollHeight - innerHeight
const clamp = (y) => Math.max(0, Math.min(maxY(), y))

function step() {
  current += (target - current) * LERP
  if (Math.abs(target - current) < 0.4) current = target
  lastSet = Math.round(current)
  scrollTo({ top: current, behavior: 'instant' })
  raf = current === target ? 0 : requestAnimationFrame(step)
}
function run() {
  if (!raf) raf = requestAnimationFrame(step)
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}

// Binnen een eigen scrollvak (pop-up, lijst) laten we het wiel met rust.
function scrollsItself(el, dy) {
  for (; el && el !== document.body; el = el.parentElement) {
    const s = getComputedStyle(el)
    if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) {
      if ((dy < 0 && el.scrollTop > 0) || (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1)) return true
    }
  }
  return false
}

function onWheel(e) {
  if (e.ctrlKey || document.querySelector('dialog[open]')) return
  let dy = e.deltaY
  if (e.deltaMode === 1) dy *= 40
  else if (e.deltaMode === 2) dy *= innerHeight
  if (scrollsItself(e.target, dy)) return
  e.preventDefault()
  if (!raf) current = target = scrollY
  target = clamp(target + dy)
  run()
}
// Scrollt iets anders de pagina (toetsen, scrollbalk, de film slepen)? Dan nemen we die positie over.
function onScroll() {
  if (Math.abs(scrollY - lastSet) > 2) {
    stop()
    current = target = scrollY
  }
}

export function smoothTo(y) {
  if (!raf) current = scrollY
  target = clamp(y)
  run()
}

export function initSmooth() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  current = target = scrollY
  addEventListener('wheel', onWheel, { passive: false })
  addEventListener('scroll', onScroll, { passive: true })
  return () => {
    stop()
    removeEventListener('wheel', onWheel)
    removeEventListener('scroll', onScroll)
  }
}
