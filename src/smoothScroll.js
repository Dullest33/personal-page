// Zwevende scroll: de pagina rolt naar de scrollpositie toe in plaats van er direct op te staan,
// zodat ook de filmrol vloeiend meeloopt. Geldt op desktop voor muiswiel en trackpad.
// Aanraakschermen scrollen zelf al zo en blijven ongemoeid, net als 'verminder beweging'.
const EASE_MS = 150 // hoe snel de pagina het doel inhaalt
let target = 0
let current = 0
let raf = 0
let lastT = 0

export function stopSmoothScroll() {
  cancelAnimationFrame(raf)
  raf = 0
}

function frame(now) {
  const dt = Math.min(50, now - lastT)
  lastT = now
  // Iemand anders heeft gescrold (toetsenbord, scrollbalk, navigatie): loslaten.
  if (Math.abs(scrollY - current) > 3) return stopSmoothScroll()
  current += (target - current) * (1 - Math.exp(-dt / EASE_MS))
  if (Math.abs(target - current) < 0.4) current = target
  scrollTo({ top: current, behavior: 'instant' })
  raf = current === target ? 0 : requestAnimationFrame(frame)
}

// Een eigen scrollgebied onder de muis (pop-up, menu, strook met schermen) scrolt gewoon zelf.
function scrollsItself(el, dy) {
  for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1) continue
    const overflow = getComputedStyle(el).overflowY
    if (overflow !== 'auto' && overflow !== 'scroll') continue
    if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
  }
  return false
}

function onWheel(e) {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || !e.deltaY) return
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return // zijwaarts vegen blijft van de browser
  if (document.querySelector('dialog[open]') || scrollsItself(e.target, e.deltaY)) return
  e.preventDefault()
  if (!raf) target = current = scrollY
  const step = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY
  const max = document.documentElement.scrollHeight - innerHeight
  target = Math.max(0, Math.min(max, target + step))
  if (!raf) {
    lastT = performance.now()
    raf = requestAnimationFrame(frame)
  }
}

export function startSmoothScroll() {
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!mouse || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  addEventListener('wheel', onWheel, { passive: false })
  addEventListener('pointerdown', stopSmoothScroll, { passive: true })
  addEventListener('keydown', stopSmoothScroll, { passive: true })
  return () => {
    stopSmoothScroll()
    removeEventListener('wheel', onWheel)
    removeEventListener('pointerdown', stopSmoothScroll)
    removeEventListener('keydown', stopSmoothScroll)
  }
}
