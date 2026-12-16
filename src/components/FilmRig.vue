<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { buildRig } from '../rig.js'
import { copy } from '../data/locale.js'
import { light } from '../light.js'
import Projector from './Projector.vue'

const { sections, stage } = copy

// De filmrol: volgt de scrollpositie één op één, legt de frames langs de curve en vangt het actieve
// frame in het venster. Je kunt de film ook vastpakken en slepen; de pagina scrolt dan mee.
// Bewust geen SVG-filters hier: deze SVG verandert elk frame, en filters zouden elk frame opnieuw
// berekend worden. Het licht zelf is een aparte, goedkope laag (Ambient.vue).
const props = defineProps({
  kind: String,
  getTarget: Function, // doorlopende rolpositie uit de scroll (0 = eerste sectie)
  scrubTo: Function, // zet de pagina op een rolpositie
  active: Number,
})
const emit = defineEmits(['select'])

const N = sections.value.length
const mobile = props.kind === 'bar'
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

const wrap = ref(null)
const svgEl = ref(null)
const size = ref(null)
const rig = computed(() => (size.value ? buildRig(props.kind, size.value.w, size.value.h) : null))
const geo = computed(() => {
  if (!rig.value) return null
  const cine = rig.value.orient === 'cine'
  const fs = cine ? 0.6 : 1
  return { sp: (cine ? 74 : 192) * rig.value.k, scale: rig.value.k * fs }
})

const filmRef = ref(null)
const holesRef = ref(null)
const frameEls = []
const reelEls = []
let pos = props.getTarget()
let rolling = false
// Intro: de film rolt bij het laden uit de projector, de aanloopstrook voorop en de frames erachteraan.
// Een clip-pad haaks op de film verbergt wat nog in de projector zit; daarna gaat het clip-pad weg.
const INTRO_DELAY = 500
const INTRO_MS = 2600
const clipId = `film-intro-${props.kind}`
const clipRef = ref(null)
const introOn = ref(!reduced)
let intro = !reduced
let introT0 = 0
function endIntro() {
  intro = false
  introOn.value = false
}
let reelAngle = 0
let raf = 0
let tick
let last = NaN

function requestTransport() {
  if (tick && !raf) raf = requestAnimationFrame(tick)
}

function buildTrack(path) {
  const len = path.getTotalLength()
  const n = Math.ceil(len / 2) + 1
  const step = len / (n - 1)
  const pts = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    const p = path.getPointAtLength(Math.min(i * step, len))
    pts[i * 2] = p.x
    pts[i * 2 + 1] = p.y
  }
  return { pts, step, len, n }
}
function at(t, s) {
  const c = Math.max(0, Math.min(t.len, s))
  const fr = c / t.step
  const i = Math.min(t.n - 2, Math.floor(fr))
  const r = fr - i
  return { x: t.pts[i * 2] + (t.pts[i * 2 + 2] - t.pts[i * 2]) * r, y: t.pts[i * 2 + 1] + (t.pts[i * 2 + 3] - t.pts[i * 2 + 1]) * r }
}
function angleAt(t, s) {
  const p = at(t, s - 10)
  const q = at(t, s + 10)
  return (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI
}

// Sample both edges at equal distances normal to the film. Only the
// lettering uses a rigid transform so it stays legible through each bend.
function frameOutline(track, center, length, halfWidth) {
  const left = []
  const right = []
  const steps = Math.ceil(length / 4)
  for (let i = 0; i <= steps; i++) {
    const distance = center + length * (i / steps - 0.5)
    const point = at(track, distance)
    const angle = angleAt(track, distance) * Math.PI / 180
    const dx = -Math.sin(angle) * halfWidth
    const dy = Math.cos(angle) * halfWidth
    left.push(`${(point.x + dx).toFixed(2)},${(point.y + dy).toFixed(2)}`)
    right.push(`${(point.x - dx).toFixed(2)},${(point.y - dy).toFixed(2)}`)
  }
  return `M${left.join(' L')} L${right.reverse().join(' L')} Z`
}

// Lens en bundelhoeken in schermcoördinaten, voor de lichtlaag achter de pagina.
function measureLight() {
  const svg = svgEl.value
  const R = rig.value
  if (!svg || !R) return
  const m = svg.getScreenCTM()
  if (!m) return
  const pt = svg.createSVGPoint()
  const tr = ([x, y]) => {
    pt.x = x
    pt.y = y
    return pt.matrixTransform(m)
  }
  const [l1, , , l2] = R.beam
  const l = tr([(l1[0] + l2[0]) / 2, (l1[1] + l2[1]) / 2])
  light.x = l.x
  light.y = l.y
  light.bottom = Math.round((wrap.value.getBoundingClientRect().bottom - l.y) * 10) / 10
  if (props.kind === 'bar') {
    // Op mobiel wijst de lens omhoog en iets naar rechts: een brede waaier rond die richting.
    light.a1 = R.tilt - 65
    light.a2 = R.tilt + 65
  } else {
    // Een brede waaier, iets naar beneden gericht: de bovenrand schijnt schuin omhoog over de
    // kopbalk, de onderrand steil omlaag. De randen lopen heel geleidelijk uit (zie .beam-core).
    // Op een smaller of hoger venster beslaat dezelfde hoek minder van de pagina: dan waaiert hij
    // verder open, vooral naar beneden.
    const r = (innerWidth - l.x) / innerHeight
    const extra = Math.max(0, Math.min(46, (1.25 - r) * 75))
    light.a1 = 34 - extra * 0.35
    light.a2 = 168 + extra * 0.65
  }
  light.ready = true
}

function transport() {
  cancelAnimationFrame(raf)
  raf = 0
  const R = rig.value
  const path = filmRef.value
  if (!R || !path) return
  const g0 = geo.value
  // The mobile track is horizontal, so each frame can reuse a fixed outline.
  const track = mobile ? null : buildTrack(path)
  const trackLength = path.getTotalLength()
  const frameLength = (R.orient === 'cine' ? 52 : 160) * R.k
  const ps = R.projector.s
  const gateS = trackLength - R.gateBack
  const entry = path.getPointAtLength(trackLength)
  const flip = mobile ? 0 : (Math.cos((angleAt(track, gateS) + 90) * Math.PI / 180) < 0 ? 270 : 90)
  last = NaN
  nextTick(measureLight)

  tick = () => {
    raf = 0
    flushDragScroll()
    const t = drag.on || inertia ? pos : props.getTarget()
    const prev = Number.isNaN(last) ? pos : last
    if (intro) {
      const now = performance.now()
      introT0 ||= now + INTRO_DELAY
      const p = Math.min(1, Math.max(0, (now - introT0) / INTRO_MS))
      const hidden = Math.pow(1 - p, 3) * trackLength
      pos = t + hidden / g0.sp
      if (p >= 1) endIntro()
      else if (p > 0 && clipRef.value) {
        const tip = path.getPointAtLength(hidden)
        const a = path.getPointAtLength(Math.max(0, hidden - 6))
        const b = path.getPointAtLength(Math.min(trackLength, hidden + 6))
        const d = Math.hypot(b.x - a.x, b.y - a.y) || 1
        const ux = ((b.x - a.x) / d) * 4000
        const uy = ((b.y - a.y) / d) * 4000
        clipRef.value.setAttribute('points', [
          [tip.x - uy, tip.y + ux], [tip.x + uy, tip.y - ux],
          [tip.x + uy + ux, tip.y - ux + uy], [tip.x - uy + ux, tip.y + ux + uy],
        ].map(q => q.map(n => n.toFixed(1)).join(',')).join(' '))
      }
    } else if (rolling) {
      pos += (t - pos) * 0.075
      if (Math.abs(t - pos) < 0.002) rolling = false
    } else if (!drag.on && !inertia) {
      pos = t
    }
    const vel = pos - prev
    if (pos !== last) {
      last = pos
      for (let i = 0; i < N; i++) {
        const el = frameEls[i]
        if (!el) continue
        const s = gateS - (i - pos) * g0.sp
        const visible = s >= 0 && s <= trackLength
        el.style.visibility = visible ? 'visible' : 'hidden'
        if (!visible) continue
        if (mobile) {
          el.setAttribute('transform', `translate(${entry.x + trackLength - s} ${entry.y}) scale(${g0.scale})`)
        } else {
          el.firstElementChild.setAttribute('d', frameOutline(track, s, frameLength, 44 * R.k))
          const p = at(track, s)
          const a = angleAt(track, s) + flip
          el.lastElementChild.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${a.toFixed(2)}) scale(${g0.scale})`)
        }
      }
      const travel = pos * g0.sp
      if (holesRef.value) holesRef.value.style.strokeDashoffset = String(-travel)
    }
    if (vel || (!mobile && !reduced)) {
      reelAngle += (mobile || reduced ? 0 : 0.06) + ((vel * g0.sp) / (74 * ps)) * 57.3
      reelEls[0]?.setAttribute('transform', `rotate(${reelAngle.toFixed(2)})`)
      reelEls[1]?.setAttribute('transform', `rotate(${((reelAngle * 74) / 46).toFixed(2)})`)
    }
    if (!mobile || rolling || intro) requestTransport()
  }
  tick() // meteen neerleggen; animatieframes kunnen gepauzeerd zijn (achtergrondtabblad)
}

// ── de film vastpakken: slepen langs de film scrolt de pagina ──
const drag = { on: false, moved: false, x: 0, y: 0, pos0: 0, id: null, el: null, samples: [] }
let inertia = 0
let inertiaRaf = 0
const grabbing = ref(false)
let pendingDragScroll

function flushDragScroll() {
  if (pendingDragScroll === undefined) return
  props.scrubTo(pendingDragScroll)
  pendingDragScroll = undefined
}

function unitsPerPx() {
  const r = svgEl.value.getBoundingClientRect()
  const [W, H] = rig.value.vb
  return Math.max(W / r.width, H / r.height) // preserveAspectRatio "meet"
}
function beginDrag(point, id, el = null) {
  if (!rig.value) return
  cancelAnimationFrame(inertiaRaf)
  inertia = 0
  rolling = false
  endIntro()
  Object.assign(drag, { on: true, moved: false, x: point.clientX, y: point.clientY, pos0: props.getTarget(), id, el, units: unitsPerPx(), samples: [] })
  pos = drag.pos0
}
function moveDrag(point, event) {
  const dx = point.clientX - drag.x
  const dy = point.clientY - drag.y
  if (!drag.moved) {
    if (mobile ? Math.abs(dx) < 5 || Math.abs(dx) <= Math.abs(dy) : Math.hypot(dx, dy) < 4) return
    drag.moved = true
    grabbing.value = true
    drag.el?.setPointerCapture?.(drag.id)
  }
  event.preventDefault()
  // De film loopt naar de projector toe: in de kolom omhoog, in de balk naar links.
  const along = props.kind === 'column' ? -dy : -dx
  // De film slingert, dus per pixel schuift hij iets meer dan de rechte afstand.
  const p = drag.pos0 + (along * drag.units * (mobile ? 1 : 1.12)) / geo.value.sp
  pos = Math.max(0, Math.min(N - 1, p))
  const now = performance.now()
  drag.samples.push({ t: now, p: pos })
  while (drag.samples.length > 2 && now - drag.samples[0].t > 90) drag.samples.shift()
  if (mobile) {
    pendingDragScroll = pos
    requestTransport()
  } else props.scrubTo(pos)
}
function finishDrag(cancelled = false) {
  if (!drag.on) return
  drag.on = false
  grabbing.value = false
  requestTransport()
  if (!drag.moved) return
  flushDragScroll()
  rolling = true // zacht terug naar waar de pagina werkelijk staat
  setTimeout(() => (drag.moved = false), 0) // de klik na een sleep telt niet als klik
  // Na het loslaten rolt de film nog even uit.
  const s = drag.samples
  let v = s.length > 1 ? (s[s.length - 1].p - s[0].p) / Math.max(16, s[s.length - 1].t - s[0].t) : 0
  v = Math.max(-0.003, Math.min(0.003, v)) // hooguit ~3 rollen per seconde nagloeien
  if (cancelled || reduced || performance.now() - s.at(-1)?.t > 100 || Math.abs(v) < 0.0004) return
  inertia = 1
  let t0 = performance.now()
  const glide = (now) => {
    const dt = Math.min(40, now - t0)
    t0 = now
    pos = Math.max(0, Math.min(N - 1, pos + v * dt))
    props.scrubTo(pos)
    requestTransport()
    v *= Math.pow(0.9, dt / 16.7)
    if (Math.abs(v) > 0.00008 && pos > 0 && pos < N - 1) inertiaRaf = requestAnimationFrame(glide)
    else inertia = 0
  }
  inertiaRaf = requestAnimationFrame(glide)
}

function onDown(e) {
  if (e.button === 0 && e.isPrimary && !(mobile && e.pointerType === 'touch')) {
    beginDrag(e, e.pointerId, e.currentTarget)
  }
}
function onMove(e) {
  if (drag.on && drag.el && drag.id === e.pointerId) moveDrag(e, e)
}
function onUp(e) {
  if (drag.el && drag.id === e.pointerId) finishDrag(e.type !== 'pointerup')
}

// Use touch events for the mobile rail instead of capturing pointers on SVG.
function onTouchStart(e) {
  if (e.touches.length !== 1) {
    if (!drag.el) finishDrag(true)
    return
  }
  if (!mobile || !e.target.closest('.film-grip')) return
  const touch = e.changedTouches[0]
  beginDrag(touch, touch.identifier)
}
function onTouchMove(e) {
  if (!mobile || !drag.on || drag.el) return
  const touch = Array.from(e.changedTouches).find(point => point.identifier === drag.id)
  if (!touch) return
  if (!e.cancelable) {
    finishDrag(true)
    return
  }
  moveDrag(touch, e)
}
function onTouchEnd(e) {
  if (mobile && !drag.el && Array.from(e.changedTouches).some(point => point.identifier === drag.id)) {
    if (drag.moved && e.cancelable) e.preventDefault()
    finishDrag(e.type === 'touchcancel')
  }
}
function stopGlide() {
  if (!inertia) return
  cancelAnimationFrame(inertiaRaf)
  inertia = 0
  rolling = false
  requestTransport()
}
function onFrameClick(i) {
  if (drag.moved) return
  emit('select', i)
}

let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => {
    const w = Math.round(e.contentRect.width)
    const h = Math.round(e.contentRect.height)
    if (!size.value || size.value.w !== w || size.value.h !== h) size.value = { w, h }
    else measureLight()
  })
  ro.observe(wrap.value)
  addEventListener('wheel', stopGlide, { passive: true })
  if (mobile) addEventListener('touchstart', stopGlide, { passive: true })
  addEventListener('resize', measureLight)
})
watch(rig, async () => {
  await nextTick()
  transport()
})
watch(props.getTarget, requestTransport)
onBeforeUnmount(() => {
  ro?.disconnect()
  cancelAnimationFrame(raf)
  cancelAnimationFrame(inertiaRaf)
  removeEventListener('wheel', stopGlide)
  if (mobile) removeEventListener('touchstart', stopGlide)
  removeEventListener('resize', measureLight)
})

const reel = computed(() => sections.value[props.active])
</script>

<template>
  <div ref="wrap" class="rig-wrap" :class="{ 'is-grabbing': grabbing }"
    @touchstart.passive="onTouchStart" @touchmove="onTouchMove"
    @touchend="onTouchEnd" @touchcancel="onTouchEnd">
    <svg
      v-if="rig && geo"
      ref="svgEl"
      class="rig-svg"
      :viewBox="`0 0 ${rig.vb[0]} ${rig.vb[1]}`"
      preserveAspectRatio="xMinYMin meet"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @lostpointercapture="onUp"
    >
      <clipPath :id="clipId" clipPathUnits="userSpaceOnUse"><polygon ref="clipRef" points="" /></clipPath>
      <g :clip-path="introOn ? `url(#${clipId})` : undefined">
      <g fill="none" class="film-grip" @pointerdown="onDown">
        <path ref="filmRef" :d="rig.film" class="film-line" :stroke-width="154 * rig.k" />
        <path :d="rig.film" class="film-fill" :stroke-width="141 * rig.k" />
        <path ref="holesRef" :d="rig.film" class="film-line" :stroke-width="131 * rig.k"
          :stroke-dasharray="[13, 11, 12, 12, 14, 10, 11, 13].map(n => n * rig.k).join(' ')" />
        <path :d="rig.film" class="film-fill" :stroke-width="113 * rig.k" />
        <path :d="rig.film" class="film-line" :stroke-width="104 * rig.k" />
      </g>

      <g
        v-for="(r, i) in sections"
        :key="r.id"
        :ref="(el) => (frameEls[i] = el)"
        class="film-frame film-grip"
        :aria-current="i === active ? 'location' : undefined"
        role="button"
        tabindex="-1"
        :aria-label="`${stage.goTo} ${r.nav}`"
        @pointerdown="onDown"
        @click="onFrameClick(i)"
        @keydown.space.prevent="emit('select', i)"
        @keydown.enter.prevent="emit('select', i)"
      >
        <path class="frame-paper" :d="mobile ? 'M-80,-44 H80 V44 H-80 Z' : undefined"
          :stroke-width="mobile ? 4 : 4 * rig.k" />
        <g pointer-events="none">
          <text text-anchor="middle" y="10" fill="currentColor"
            class="svg-sans" font-weight="600" :font-size="r.nav.length > 7 ? 28 : 35">{{ r.nav }}</text>
          <path v-if="i === active" d="M-45 26 Q-18 20 44 24" fill="none" stroke="currentColor"
            stroke-width="4" stroke-linecap="round" />
        </g>
      </g>
      </g>
      <g :class="{ 'projector-in': !reduced }">
      <Projector
        v-bind="rig.projector"
        :class="{ 'film-grip': mobile }"
        @pointerdown="mobile && onDown($event)"
        :label="reel.nav"
        :no="reel.no"
        :register-reel="(i) => (el) => (reelEls[i] = el)"
      />
      </g>
    </svg>
  </div>
</template>
