<script setup>
import { computed, ref } from 'vue'
import { copy } from '../data/locale.js'
const { labels } = copy

// Verbindingsschema bij ADR-001: thuis rechtstreeks, onderweg via de blinde relay.
const relay = computed(() => copy.featured.value.relay)
const mode = ref('remote')
const current = computed(() => relay.value.modes.find((m) => m.id === mode.value))
const LAN = 'M70 92 C 200 150, 320 150, 450 92'
const REMOTE = 'M70 92 C 150 92, 190 40, 260 40 C 330 40, 370 92, 450 92'
</script>

<template>
  <figure class="relay">
    <div class="relay-top">
      <span class="fh mono"><span class="no">{{ relay.file }}</span><span>{{ relay.title }}</span></span>
      <span class="seg" role="group" :aria-label="relay.modeLabel">
        <button
          v-for="m in relay.modes"
          :key="m.id"
          type="button"
          :aria-pressed="mode === m.id"
          @click="mode = m.id"
        >{{ m.label }}</button>
      </span>
    </div>
    <svg viewBox="0 0 520 150" role="img" :aria-label="current.caption">
      <path :d="LAN" :class="{ off: mode !== 'lan' }" />
      <path :d="REMOTE" :class="{ off: mode !== 'remote' }" />
      <circle class="r-dot" r="4" :class="{ off: mode !== 'lan' }">
        <animateMotion dur="2.4s" repeatCount="indefinite" :path="LAN" />
      </circle>
      <circle class="r-dot" r="4" :class="{ off: mode !== 'remote' }">
        <animateMotion dur="2.8s" repeatCount="indefinite" :path="REMOTE" />
      </circle>
      <g class="node"><rect x="40" y="62" width="60" height="60" rx="10" /><text x="70" y="97">{{ labels.phone }}</text></g>
      <g class="node" :class="{ off: mode !== 'remote' }"><rect x="225" y="18" width="70" height="44" rx="8" /><text x="260" y="44">relay</text></g>
      <g class="node"><rect x="415" y="62" width="70" height="60" rx="6" /><text x="450" y="97">pc</text></g>
      <text class="r-note" x="260" y="82" :class="{ off: mode !== 'remote' }">{{ labels.encrypted }}</text>
    </svg>
    <figcaption aria-live="polite">{{ current.caption }}</figcaption>
  </figure>
</template>
