<script setup>
import { inject, ref, watch } from 'vue'

// Telt op tot de waarde zodra de sectie in beeld komt. Werkt ook met een komma ("8,5").
const props = defineProps({ value: String, delay: { type: Number, default: 0.3 }, duration: { type: Number, default: 1500 } })
const inView = inject('inView', ref(true))
const to = Number(props.value.replace(',', '.'))
const decimals = (props.value.split(',')[1] || '').length
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const shown = ref(reduced ? props.value : '0')

watch(
  inView,
  (v) => {
    if (!v || reduced) return
    const t0 = performance.now() + props.delay * 1000
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / props.duration))
      shown.value = (to * (1 - Math.pow(1 - p, 3))).toFixed(decimals).replace('.', ',')
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  },
  { immediate: true },
)
</script>

<template>{{ shown }}</template>
