<script setup>
import { computed } from 'vue'
import { HUES } from '../rig.js'
import { light } from '../light.js'

// De achtergrond: wit papier met zachte pastelvlekken (perzik, roze, lila, blauw), schuine
// lichtvlakken en een fijn gestippeld raster. Hij staat vast: de pagina scrolt eroverheen.
// Daaroverheen valt de bundel van de projector, schuin naar beneden, vanuit de lens.
// Alleen verlopen en transform/opacity-animaties: geen filters, dus goedkoop om te tekenen.
const props = defineProps({ active: Number, compact: Boolean, flashKey: Number })
const vars = computed(() => ({
  '--lx': `${light.x}px`,
  '--ly-px': `${light.y}px`,
  '--lb': `${light.bottom}px`,
  '--a1': `${light.a1}deg`,
  '--span': `${light.a2 - light.a1}deg`,
  '--tint': HUES[props.active % HUES.length],
}))
</script>

<template>
  <div class="ambient" :class="{ 'is-compact': compact, 'is-ready': light.ready }" :style="vars" aria-hidden="true">
    <div class="wash" />
    <div class="blob b-peach" />
    <div class="blob b-pink" />
    <div class="blob b-lilac" />
    <div class="blob b-blue" />
    <div class="blob b-sky" />
    <div class="blob b-tint" />
    <div class="plane p1" />
    <div class="plane p2" />
    <div class="plane p3" />
    <div class="grid" />
    <div class="beam">
      <div class="beam-sway">
        <div class="beam-core" />
        <div class="beam-tint" />
        <div class="beam-rays" />
        <div :key="flashKey" class="beam-flash" />
      </div>
    </div>
  </div>
</template>
