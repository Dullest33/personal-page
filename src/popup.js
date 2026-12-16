import { computed, reactive } from 'vue'
import { content } from './data/locale.js'

// Eén pop-up tegelijk. `origin` is het midden van wat er is aangeklikt: daar groeit de pop-up uit.
export const popup = reactive({ type: null, data: null, origin: null, key: 0 })
let opener = null
let openedByPointer = false

export function openPopup(type, data, e) {
  const el = e?.currentTarget
  if (el instanceof Element && !popup.type) {
    opener = el
    // Een muisklik of tik heeft detail > 0; Enter of spatie op een knop geeft 0.
    openedByPointer = e.detail > 0
  }
  const r = el instanceof Element ? el.getBoundingClientRect() : null
  popup.origin = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : popup.origin
  popup.type = type
  popup.data = data
  popup.key++
}

export function closedPopup() {
  popup.type = null
  popup.data = null
  const el = opener
  opener = null
  if (!el?.focus) return
  // Met het toetsenbord geopend: de focus gaat terug naar de knop. Na een muisklik of tik niet,
  // anders blijft die knop zijn focusrand en focus-stijl houden nadat de pop-up dicht is.
  if (openedByPointer) el.blur()
  else el.focus({ preventScroll: true })
}

// Welke vaardigheden horen bij een bron (een baan, project of deze site).
export function skillsFor(ref) {
  if (!ref) return []
  return content.value.skills.flatMap((a) => a.items.filter((s) => s.refs.includes(ref)).map((s) => ({ ...s, area: a.area })))
}

export const evidenceById = computed(() => Object.fromEntries(content.value.evidence.map((e, i) => [e.id, { ...e, n: i + 1 }])))

// Open het verhaal achter een bron, wat voor soort bron het ook is.
export function openSource(id, e) {
  const { experience, featured, projects } = content.value
  if (id === 'foto') return openPopup('featured', featured, e)
  if (id === 'site') return openPopup('site', null, e)
  const xp = experience.find((x) => x.ref === id)
  if (xp) return openPopup('xp', xp, e)
  const pr = projects.find((x) => x.ref === id)
  if (pr) return openPopup('project', pr, e)
}
