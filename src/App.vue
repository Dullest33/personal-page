<script setup>
import { onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { profile, sections } from './data/cv.js'
import { syncLanguageFromUrl } from './data/locale.js'
import FilmRig from './components/FilmRig.vue'
import Page from './components/Page.vue'
import Ambient from './components/Ambient.vue'
import Popup from './components/Popup.vue'
import PrintCv from './components/PrintCv.vue'

const N = sections.length
const Q = matchMedia('(max-width: 1040px)')
const compact = ref(Q.matches)
const active = ref(0)
const flashKey = ref(0)
const idle = ref(false)
const activityEvents = ['pointermove', 'pointerdown', 'pointerup', 'keydown', 'scroll']
let idleTimer
let lastActivity
const idleDelay = 4000
const target = ref(0)
let sectionCenters = []

function recordActivity() {
  if (!compact.value) return
  lastActivity = performance.now()
  idle.value = false
  if (!idleTimer) idleTimer = setTimeout(checkIdle, idleDelay)
}

function checkIdle() {
  const remaining = idleDelay - (performance.now() - lastActivity)
  if (remaining > 0) {
    idleTimer = setTimeout(checkIdle, remaining)
  } else {
    idleTimer = undefined
    idle.value = true
  }
}

// Doorlopende rolpositie uit de scroll: 0 als het midden van de eerste sectie in het midden van
// het scherm staat, 1 voor de tweede, enzovoort, met alles daartussen.
function measureSections() {
  const top = scrollY
  sectionCenters = Array.from(document.querySelectorAll('[data-reel]'), section => {
    const r = section.getBoundingClientRect()
    return top + r.top + r.height / 2
  })
  update()
}
function readPos() {
  const c = sectionCenters
  if (!c.length) return 0
  const anchor = scrollY + innerHeight * 0.5
  if (anchor <= c[0]) return 0
  for (let i = 0; i < c.length - 1; i++) if (anchor < c[i + 1]) return i + (anchor - c[i]) / (c[i + 1] - c[i])
  return c.length - 1
}
function update() {
  target.value = readPos()
  const a = Math.max(0, Math.min(N - 1, Math.round(target.value)))
  if (a !== active.value) {
    active.value = a
    flashKey.value++
  }
}
function go(i) {
  const el = document.querySelector(`[data-reel="${i}"]`)
  if (!el) return
  if (location.hash !== '#' + el.id) history.pushState(null, '', '#' + el.id)
  el.focus({ preventScroll: true })
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = reduced ? 'instant' : 'smooth'
  if (i === 0) scrollTo({ top: 0, behavior })
  else el.scrollIntoView({ behavior, block: 'start' })
}
provide('go', go)
const getTarget = () => target.value

// Omgekeerd: zet de pagina zo dat rolpositie p in het midden van het scherm staat (film slepen).
function scrubTo(p) {
  if (p <= 0) return scrollTo({ top: 0, behavior: 'instant' })
  const c = sectionCenters
  if (c.length < 2) return
  const i = Math.min(c.length - 2, Math.floor(p))
  const f = Math.min(1, p - i)
  scrollTo({ top: c[i] + (c[i + 1] - c[i]) * f - innerHeight / 2, behavior: 'instant' })
}

let ro
function onMq() {
  compact.value = Q.matches
  clearTimeout(idleTimer)
  idleTimer = undefined
  idle.value = false
  recordActivity()
}
onMounted(() => {
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
  measureSections()
  ro = new ResizeObserver(measureSections)
  ro.observe(document.body)
  document.querySelectorAll('[data-reel]').forEach(section => ro.observe(section))
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', measureSections)
  addEventListener('popstate', syncLanguageFromUrl)
  activityEvents.forEach(event => addEventListener(event, recordActivity, { passive: true }))
  recordActivity()
  Q.addEventListener('change', onMq)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  removeEventListener('scroll', update)
  removeEventListener('resize', measureSections)
  removeEventListener('popstate', syncLanguageFromUrl)
  clearTimeout(idleTimer)
  activityEvents.forEach(event => removeEventListener(event, recordActivity))
  Q.removeEventListener('change', onMq)
})
</script>

<template>
  <Ambient :active="active" :compact="compact" :flash-key="flashKey" :class="{ 'rig-idle': idle }" />
  <aside v-if="!compact" class="rig-col">
    <FilmRig kind="column" :get-target="getTarget" :scrub-to="scrubTo" :active="active" @select="go" />
  </aside>
  <Page :active="active" :compact="compact" />
  <div v-if="compact" class="rig-bar" :class="{ 'rig-idle': idle }">
    <FilmRig kind="bar" :get-target="getTarget" :scrub-to="scrubTo" :active="active" @select="go" />
  </div>
  <Popup />
  <PrintCv />
</template>
