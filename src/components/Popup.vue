<script setup>
import { nextTick, ref, watch } from 'vue'
import { popup, closedPopup } from '../popup.js'
import { copy } from '../data/locale.js'
import PopupBody from './PopupBody.vue'

const { stage } = copy

// De pop-up is een <dialog>: focus blijft erin, Esc sluit, en de rest van de pagina is inert.
// Hij wordt "geprojecteerd": hij groeit uit het aangeklikte element met een korte lichtflits.
const dlg = ref(null)
const closing = ref(false)
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

watch(
  () => popup.key,
  async () => {
    if (!popup.type) return
    await nextTick()
    const d = dlg.value
    if (!d.open) {
      closing.value = false
      d.showModal()
      d.scrollTop = 0
    } else {
      d.querySelector('.pop-scroll')?.scrollTo({ top: 0 })
    }
    const r = d.getBoundingClientRect()
    const o = popup.origin || { x: innerWidth / 2, y: innerHeight / 2 }
    d.style.transformOrigin = `${o.x - r.left}px ${o.y - r.top}px`
  },
)

function close() {
  const d = dlg.value
  if (!d?.open || closing.value) return
  if (reduced) return finish()
  closing.value = true
}
function finish() {
  closing.value = false
  dlg.value?.close()
  closedPopup()
}
function onAnimEnd(e) {
  if (closing.value && e.target === dlg.value) finish()
}
function onCancel(e) {
  e.preventDefault()
  close()
}
function onBackdrop(e) {
  if (e.target === dlg.value) close()
}
defineExpose({ close })
</script>

<template>
  <dialog
    ref="dlg"
    class="popup"
    :class="{ 'is-closing': closing }"
    :aria-labelledby="'pop-title'"
    @cancel="onCancel"
    @click="onBackdrop"
    @animationend="onAnimEnd"
  >
    <div v-if="popup.type" :key="popup.key" class="pop-card">
      <div class="pop-flash" />
      <button type="button" class="pop-close" :aria-label="stage.close" @click="close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div class="pop-scroll">
        <PopupBody :type="popup.type" :data="popup.data" @close="close" />
      </div>
    </div>
  </dialog>
</template>
