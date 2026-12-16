<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { copy } from '../data/locale.js'

// Eén sectie (één rol). De animaties binnenin wachten tot de sectie in beeld komt.
const props = defineProps({ index: Number, cls: { type: String, default: '' } })
const reel = computed(() => copy.sections.value[props.index])
const el = ref(null)
const inView = ref(false)
provide('inView', inView)
let io
onMounted(() => {
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        inView.value = true
        io.disconnect()
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -12% 0px' },
  )
  io.observe(el.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section tabindex="-1" :id="reel.id" ref="el" :data-reel="index" class="page-sec" :class="[cls, { 'is-in': inView }]" :aria-labelledby="`h-${reel.id}`">
    <div class="wrap">
      <div class="sec-label">
        <span :id="`h-${reel.id}`" class="text-accent">{{ reel.nav }}</span>
        <span class="head-line" />
      </div>
      <slot />
    </div>
  </section>
</template>
