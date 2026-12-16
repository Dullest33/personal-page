<script setup>
import ZoomImage from './ZoomImage.vue'
import { computed, inject } from 'vue'
import { copy } from '../data/locale.js'
import { evidenceById, openPopup, openSource, skillsFor } from '../popup.js'
import RelayDiagram from './RelayDiagram.vue'
import Arrow from './Arrow.vue'

const { contact, sections, stage, ui } = copy

// Wat er in een pop-up staat. Alle tekst komt uit cv.js; er wordt niets bijverzonnen.
const props = defineProps({ type: String, data: [Object, null] })
const emit = defineEmits(['close'])
const go = inject('go')

const goTo = (id) => {
  emit('close')
  go(sections.value.findIndex((s) => s.id === id))
}
const used = computed(() => {
  const d = props.data
  if (props.type === 'xp' || props.type === 'project') return skillsFor(d.ref)
  if (props.type === 'featured') return skillsFor('foto')
  if (props.type === 'site') return skillsFor('site')
  if (props.type === 'edu') return d.ref === 'hva' ? skillsFor('hva') : []
  return []
})
const sources = computed(() => (props.type === 'skill' ? props.data.refs.map((r) => evidenceById.value[r]) : []))
const openSkill = (s, e) => openPopup('skill', s, e)
</script>

<template>
  <!-- een rol uit Ervaring -->
  <article v-if="type === 'xp'" class="pb">
    <p class="pb-kicker">{{ data.period }}</p>
    <h2 id="pop-title" class="pb-title">{{ data.role }}</h2>
    <p class="pb-sub">{{ data.org }} <span v-if="data.highlight" class="pb-grade">{{ ui.grade }} {{ data.highlight }}</span></p>
    <ul class="pb-points">
      <li v-for="p in data.points" :key="p">{{ p }}</li>
    </ul>
    <div v-if="data.tags.length" class="pb-tags"><span v-for="t in data.tags" :key="t" class="chip">{{ t }}</span></div>
    <section v-if="used.length" class="pb-block">
      <h3 class="label">{{ stage.skillsUsed }}</h3>
      <div class="pb-tags">
        <button v-for="s in used" :key="s.name" type="button" class="chip chip-btn" @click="openSkill(s, $event)">{{ s.name }}</button>
      </div>
    </section>
  </article>

  <!-- het eigen project -->
  <article v-else-if="type === 'featured'" class="pb">
    <p class="pb-kicker">{{ stage.ownProject }} · {{ data.period }}</p>
    <h2 id="pop-title" class="pb-title">{{ data.name }}</h2>
    <p class="pb-sub">{{ data.subtitle }}</p>
    <div class="project-pair home-pair">
      <ZoomImage v-for="shot in data.images" :key="shot.src" :src="shot.src" :alt="shot.alt" />
    </div>
    <p class="pb-text">{{ data.intro }}</p>
    <div class="pb-grid">
      <div v-for="(x, i) in data.features" :key="x.title" class="pb-feature" :style="{ '--d': `${0.15 + i * 0.05}s` }">
        <span class="pb-n">{{ String(i + 1).padStart(2, '0') }} · {{ x.tag }}</span>
        <h4>{{ x.title }}</h4>
        <p>{{ x.text }}</p>
      </div>
    </div>
    <section class="pb-block">
      <h3 class="label">{{ ui.stack }}</h3>
      <div class="pb-tags"><span v-for="s in data.stack" :key="s" class="chip">{{ s }}</span></div>
    </section>
    <section class="pb-block">
      <h3 class="label">{{ ui.principles }}</h3>
      <ol class="pb-principles"><li v-for="p in data.principles" :key="p">{{ p }}</li></ol>
    </section>
    <div class="pb-actions">
      <button type="button" class="cta cta-primary" @click="goTo('bouw')">{{ stage.toBuild }} <Arrow /></button>
    </div>
  </article>

  <!-- een ander project -->
  <article v-else-if="type === 'project'" class="pb">
    <p class="pb-kicker">{{ data.kind }} · {{ data.period }}</p>
    <h2 id="pop-title" class="pb-title">{{ data.title }}</h2>
    <ZoomImage v-if="data.image" class="project-shot" :src="data.image" :alt="data.title" />
    <p class="pb-text">{{ data.text }}</p>
    <p v-if="data.contribution" class="pb-text">{{ data.contribution }}</p>
    <div v-if="data.images" class="project-pair">
      <ZoomImage v-for="shot in data.images" :key="shot.src" :src="shot.src" :alt="shot.alt" />
    </div>
    <div class="pb-tags"><span v-for="t in data.tags" :key="t" class="chip">{{ t }}</span></div>
    <section v-if="used.length" class="pb-block">
      <h3 class="label">{{ stage.skillsUsed }}</h3>
      <div class="pb-tags">
        <button v-for="s in used" :key="s.name" type="button" class="chip chip-btn" @click="openSkill(s, $event)">{{ s.name }}</button>
      </div>
    </section>
  </article>

  <!-- deze site -->
  <article v-else-if="type === 'site'" class="pb">
    <p class="pb-kicker">{{ stage.thisSite }}</p>
    <h2 id="pop-title" class="pb-title">{{ stage.thisSite }}</h2>
    <p class="pb-text">{{ stage.thisSiteText }}</p>
    <p class="pb-sub">{{ contact.colophon }}</p>
    <section class="pb-block">
      <h3 class="label">{{ stage.skillsUsed }}</h3>
      <div class="pb-tags">
        <button v-for="s in used" :key="s.name" type="button" class="chip chip-btn" @click="openSkill(s, $event)">{{ s.name }}</button>
      </div>
    </section>
  </article>

  <!-- een vaardigheid, met waar ik die heb gebruikt -->
  <article v-else-if="type === 'skill'" class="pb">
    <p class="pb-kicker">{{ data.area }}</p>
    <h2 id="pop-title" class="pb-title">{{ data.name }}</h2>
    <h3 class="label pb-block">{{ stage.usedAt }}</h3>
    <ul class="pb-sources">
      <li v-for="s in sources" :key="s.id">
        <button type="button" class="pb-source" @click="openSource(s.id, $event)">
          <span class="pb-n">{{ String(s.n).padStart(2, '0') }}</span>
          <span><b>{{ s.label }}</b><small>{{ s.where }}</small></span>
          <Arrow class="pb-arrow" />
        </button>
      </li>
    </ul>
  </article>

  <!-- een beslisnotitie -->
  <article v-else-if="type === 'adr'" class="pb">
    <p class="pb-kicker">{{ data.label ?? data.id }} <span v-if="data.draft" class="ph">{{ ui.draft }}</span></p>
    <h2 id="pop-title" class="pb-title">{{ data.title }}</h2>
    <dl class="pb-adr">
      <dt>{{ ui.context }}</dt><dd>{{ data.context }}</dd>
      <dt>{{ ui.choice }}</dt><dd>{{ data.choice }}</dd>
      <dt>{{ ui.tradeoff }}</dt><dd>{{ data.tradeoff.text }} <span v-if="data.tradeoff.draft" class="ph">{{ ui.draft }}</span></dd>
    </dl>
    <RelayDiagram v-if="data.id === 'Netwerk'" />
  </article>

  <!-- een opleiding -->
  <article v-else-if="type === 'edu'" class="pb">
    <p class="pb-kicker">{{ data.period }}</p>
    <h2 id="pop-title" class="pb-title">{{ data.title }}</h2>
    <p class="pb-sub">{{ data.org }}</p>
    <p v-if="data.text" class="pb-text">{{ data.text }}</p>
    <section v-if="used.length" class="pb-block">
      <h3 class="label">{{ stage.skillsUsed }}</h3>
      <div class="pb-tags">
        <button v-for="s in used" :key="s.name" type="button" class="chip chip-btn" @click="openSkill(s, $event)">{{ s.name }}</button>
      </div>
    </section>
  </article>
</template>
