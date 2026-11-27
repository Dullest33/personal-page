<script setup>
import { computed } from 'vue'

// Kop waarvan de woorden één voor één uit een masker omhoog komen; het tweede deel is het accent.
const props = defineProps({ parts: Array, tag: { type: String, default: 'h2' } })
const words = computed(() => {
  let n = 0
  return props.parts.flatMap((p, pi) =>
    p.split(' ').filter(Boolean).map((w) => ({ w, i: n++, accent: pi === 1 })),
  )
})
</script>

<template>
  <component :is="tag" class="headline">
    <template v-for="x in words" :key="x.i"><span class="w"><span class="wi" :class="{ 'accent-word': x.accent }" :style="{ '--i': x.i }">{{ x.w }}</span></span>{{ ' ' }}</template>
  </component>
</template>
