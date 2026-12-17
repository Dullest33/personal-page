<script setup>
import ZoomImage from './ZoomImage.vue'
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { copy, language, setLanguage } from '../data/locale.js'
import { evidenceById, openPopup, openSource } from '../popup.js'
import { watchReveals } from '../reveal.js'
import { theme, toggleTheme } from '../theme.js'
import portrait from '../assets/profile.jpg'
import PageSection from './PageSection.vue'
import Headline from './Headline.vue'
import Arrow from './Arrow.vue'
import RelayDiagram from './RelayDiagram.vue'

const { contact, credits, education, evidence, experience, featured, labels, languages,
  profile, projects, sections, skills, stage, ui } = copy
const props = defineProps({ active: Number, compact: Boolean })
const go = inject('go')

// Eén donkere pil die tussen de navigatieknoppen schuift, in plaats van van kleur te wisselen.
const navEl = ref(null)
const pageEl = ref(null)
let stopReveals
const ind = ref({ opacity: 0 })
function placeInd() {
  const b = navEl.value?.querySelectorAll('.nav-pill')[props.active]
  if (!b) return
  ind.value = { width: `${b.offsetWidth}px`, transform: `translate3d(${b.offsetLeft}px, 0, 0)`, opacity: 1 }
}
watch(() => [props.active, props.compact, language.value], () => nextTick(placeInd))
onMounted(() => {
  document.fonts?.ready.then(placeInd)
  placeInd()
  stopReveals = watchReveals(pageEl.value)
  addEventListener('resize', placeInd)
  document.addEventListener('pointerdown', closeMenuFromOutside)
})
onBeforeUnmount(() => {
  stopReveals?.()
  removeEventListener('resize', placeInd)
  document.removeEventListener('pointerdown', closeMenuFromOutside)
})
const d = (i) => ({ '--d': `${0.1 + i * 0.08}s` })
const idx = (id) => sections.value.findIndex((s) => s.id === id)
const H = computed(() => Object.fromEntries(sections.value.map(s => [s.id, s.headline])))
const menu = ref(null)
function closeMenuFromOutside({ target }) {
  if (menu.value?.open && !menu.value.contains(target)) menu.value.open = false
}
function closeMenuOnFocusOut({ relatedTarget }) {
  // Some touch browsers blur the summary without focusing the tapped link.
  if (relatedTarget) closeMenuFromOutside({ target: relatedTarget })
}
function navigate(i) {
  if (menu.value) menu.value.open = false
  go(i)
}

const cvHref = computed(() => (language.value === 'en' ? './Yuk-Sui-Man-CV-EN.pdf' : './Yuk-Sui-Man-CV.pdf'))
const nums = (refs) => refs.map((r) => evidenceById.value[r].n).join(',')
// De werktegels: het eigen project groot, daarna de overige projecten en deze site.
const tiles = computed(() => [
  { kind: 'featured', group: 'featured', title: featured.value.name, year: featured.value.period, tag: ui.value.ownProject, note: featured.value.subtitle, data: featured.value },
  ...projects.value.map(p => ({ kind: 'project', group: p.group, title: p.title, year: p.period, tag: p.kind, image: p.image, note: p.text, data: p })),
  { kind: 'site', group: 'personal', title: stage.value.thisSite, year: 'Vue · Vite', tag: labels.value.groups.personal, note: stage.value.thisSiteText, data: null },
])
</script>

<template>
  <main ref="pageEl" class="page">
    <header class="page-header" :class="{ 'is-compact': compact }">
      <button type="button" class="header-brand" :aria-label="`${profile.name}, ${profile.role}, ${ui.toTop}`" @click="go(0)">
        <span class="brand-name">{{ profile.name }}</span>
        <span class="brand-role">{{ profile.role }}</span>
      </button>
      <nav v-if="!compact" ref="navEl" :aria-label="ui.railLabel" class="nav-group">
        <span class="nav-ind" :style="ind" aria-hidden="true" />
        <button
          v-for="(r, i) in sections"
          :key="r.id"
          type="button"
          class="nav-pill"
          :class="{ 'is-active': i === active }"
          :aria-current="i === active ? 'true' : undefined"
          @click="go(i)"
        >
          <span class="nav-no">{{ r.no }}</span>{{ r.nav }}
        </button>
      </nav>
      <div class="header-actions">
        <div class="language-switch" role="group" :aria-label="labels.language">
          <button type="button" lang="nl" aria-label="Nederlands" :aria-pressed="language === 'nl'" @click="setLanguage('nl')">NL</button>
          <button type="button" lang="en" aria-label="English" :aria-pressed="language === 'en'" @click="setLanguage('en')">EN</button>
        </div>
        <button type="button" class="theme-toggle" :aria-pressed="theme === 'dark'"
          :aria-label="language === 'en' ? 'Dark theme' : 'Donker thema'" @click="toggleTheme">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
          </svg>
        </button>
        <details v-if="compact" ref="menu" class="mobile-menu" @keydown.esc="menu.open = false"
          @focusout="closeMenuOnFocusOut">
          <summary class="status-pill">Menu ☰</summary>
          <nav :aria-label="ui.railLabel">
            <a v-for="(section, i) in sections" :key="section.id" :href="'#' + section.id"
              :aria-current="active === i ? 'location' : undefined" @click.prevent="navigate(i)">{{ section.nav }}</a>
            <a :href="cvHref" :hreflang="language" target="_blank" rel="noopener" @click="menu.open = false">{{ ui.downloadCv }} ↓</a>
          </nav>
        </details>
        <a v-else class="status-pill print-pill" :href="cvHref" :hreflang="language" target="_blank" rel="noopener">{{ ui.downloadCv }} <Arrow /></a>
      </div>
    </header>

    <!-- 01 Intro -->
    <PageSection :index="0" cls="sec-hero">
      <div class="about">
        <div class="about-text">
          <p class="eyebrow rise" :style="d(0)"><span class="status-dot" /> {{ labels.available }} · {{ profile.location }}</p>
          <Headline :parts="H.top" tag="h1" class="headline-xl" />
          <p class="lead rise measure" :style="d(4)">{{ profile.summary }}</p>
          <div class="rise row-wrap" :style="d(5)">
            <button type="button" class="cta cta-primary" @click="go(idx('werk'))">{{ stage.toWork }} <Arrow /></button>
            <button type="button" class="cta" @click="go(idx('contact'))">{{ ui.toContact }}</button>
          </div>
        </div>
        <div class="about-media">
          <div class="media">
            <img :src="portrait" :alt="profile.portrait.alt" />
          </div>
          <button type="button" class="stat-float rise" :style="d(6)" @click="openSource('ff', $event)">
            <span class="stat-num">{{ profile.stats[2].value }}</span>
            <span class="stat-text">{{ profile.stats[2].label }}</span>
          </button>
        </div>
      </div>
          <p class="roles rise" :style="d(6)">
            <span class="label">{{ profile.buildsLabel }}</span>
            <span v-for="r in profile.roles" :key="r" class="chip">{{ r }}</span>
          </p>
    </PageSection>

    <!-- 02 Ervaring -->
    <PageSection :index="1">
      <div class="sec-top">
        <Headline :parts="H.ervaring" />
        <p class="lead rise narrow" :style="d(3)">{{ stage.xpLead }}</p>
      </div>
      <ol class="xp-list">
        <li v-for="(e, i) in experience" :key="e.org">
          <button type="button" class="xp-row" :style="d(i + 3)" @click="openPopup('xp', e, $event)">
            <span class="xp-years">{{ e.period }}</span>
            <span class="xp-heading">
              <strong class="xp-role">{{ e.org }}</strong>
              <span class="xp-company">{{ e.role }}</span>
              <span v-if="e.highlight" class="xp-grade">{{ labels.grade }} {{ e.highlight }}</span>
            </span>
            <span class="xp-note">
              {{ e.points[0] }}
              <span class="xp-tags">{{ e.tags.join(' · ') }}</span>
            </span>
            <span class="xp-arrow"><Arrow /></span>
          </button>
        </li>
      </ol>
    </PageSection>

    <!-- 03 Werk -->
    <PageSection :index="2">
      <div class="sec-top">
        <Headline :parts="H.werk" />
        <p class="lead rise narrow" :style="d(2)">{{ stage.workLead }}</p>
      </div>
      <section v-for="group in Object.keys(labels.groups)" :key="group" class="project-group">
        <h3 class="label">{{ labels.groups[group] }}</h3>
        <div class="project-grid">
          <button v-for="w in tiles.filter(tile => tile.group === group)" :key="w.title"
            class="project-card" type="button" @click="openPopup(w.kind, w.data, $event)">
            <span v-if="w.data?.images" class="project-pair" :class="{ 'home-pair': w.kind === 'featured' }">
              <img v-for="shot in w.data.images" :key="shot.src" :src="shot.src" alt="" loading="lazy" />
            </span>
            <img v-else-if="w.image" :src="w.image" alt="" loading="lazy" />
            <span class="project-info">
              <small>{{ w.tag }} · {{ w.year }}</small>
              <strong>{{ w.title }} <Arrow /></strong>
              <span>{{ w.note }}</span>
            </span>
          </button>
        </div>
      </section>
    </PageSection>

    <!-- 04 Kijkje in de bouw -->
    <PageSection :index="3">
      <div class="sec-top">
        <Headline :parts="H.bouw" />
        <p class="lead rise narrow" :style="d(2)">{{ featured.buildIntro }}</p>
      </div>
      <div class="phones rise" :style="d(3)" tabindex="0" role="region" :aria-label="featured.screens.label">
        <figure v-for="s in featured.screens.items" :key="s.file" class="phone">
          <ZoomImage class="scr" :src="s.src" :alt="s.want" />
          <figcaption>{{ s.file }}</figcaption>
        </figure>
      </div>
      <figure class="desktop-demo">
        <ZoomImage :src="featured.image" :alt="labels.desktopAlt" />
        <figcaption>{{ labels.desktopCaption }}</figcaption>
      </figure>
      <div class="build-split">
        <div class="rise" :style="d(4)">
          <h3 class="label">{{ featured.buildLog.title }} <span v-if="featured.buildLog.placeholder" class="ph">{{ ui.placeholder }}</span></h3>
          <ol class="log">
            <li v-for="e in featured.buildLog.entries" :key="e.title">
              <div><b>{{ e.title }}</b><p>{{ e.text }}</p></div>
            </li>
          </ol>
        </div>
        <div class="rise" :style="d(5)">
          <h3 class="label">{{ labels.decisions }}</h3>
          <button v-for="n in featured.decisions" :key="n.id" type="button" class="adr-card" @click="openPopup('adr', n, $event)">
            <span class="adr-id">{{ n.label ?? n.id }} <span v-if="n.draft" class="ph">{{ ui.draft }}</span></span>
            <span class="adr-title">{{ n.title }}</span>
            <span class="adr-text">{{ n.choice }}</span>
            <span class="adr-more">{{ stage.open }} <Arrow /></span>
          </button>
          <RelayDiagram />
        </div>
      </div>
    </PageSection>

    <!-- 05 Vaardigheden -->
    <PageSection :index="4">
      <div class="craft">
        <div class="craft-left">
          <Headline :parts="H.vaardigheden" />
          <p class="lead rise" :style="d(3)">{{ stage.skillsLead }}</p>
          <div class="rise" :style="d(4)">
            <h3 class="label">{{ stage.sources }}</h3>
            <ol class="sources">
              <li v-for="(e, i) in evidence" :key="e.id">
                <button type="button" class="source" @click="openSource(e.id, $event)">
                  <span class="source-n">{{ i + 1 }}</span>
                  <span class="source-l">{{ e.label }}</span>
                  <span class="source-w">{{ e.where }}</span>
                  <Arrow />
                </button>
              </li>
            </ol>
          </div>
        </div>
        <ul class="areas">
          <li v-for="(a, i) in skills" :key="a.area" class="area rise" :style="d(i + 2)">
            <h3 class="area-h">{{ a.area }}<span>{{ a.items.length }}</span></h3>
            <div class="area-chips">
              <template v-for="(s, j) in a.items" :key="s.name">
                <button
                  v-if="s.refs.length"
                  type="button"
                  class="chip chip-btn pop"
                  :style="d(j * 0.4 + 1)"
                  :aria-label="`${s.name}, ${ui.usedIn} ${s.refs.map((r) => evidenceById[r].short).join(', ')}`"
                  @click="openPopup('skill', { ...s, area: a.area }, $event)"
                >{{ s.name }}<sup>{{ nums(s.refs) }}</sup></button>
                <span v-else class="chip chip-none pop" :style="d(j * 0.4 + 1)" :title="stage.noSource">{{ s.name }}</span>
              </template>
            </div>
          </li>
        </ul>
      </div>
    </PageSection>

    <!-- 06 Opleiding -->
    <PageSection :index="5">
      <div class="edu-banner">
        <span class="edu-art" aria-hidden="true"><span class="art-orb o1" /><span class="art-orb o2" /><span class="art-orb o3" /></span>
        <span class="edu-banner-shade" />
        <Headline :parts="H.opleiding" class="headline-light" />
      </div>
      <div class="edu-grid">
        <div>
          <h3 class="label">{{ labels.education }}</h3>
          <button v-for="(e, i) in education" :key="e.title" type="button" class="edu-row rise" :style="d(i + 3)" @click="openPopup('edu', e, $event)">
            <span class="xp-years">{{ e.period }}</span>
            <span class="edu-title">{{ e.title }}</span>
            <span class="edu-place">{{ e.org }}</span>
            <span class="xp-arrow"><Arrow /></span>
          </button>
        </div>
        <div>
          <h3 class="label">{{ ui.languages }}</h3>
          <ul>
            <li v-for="(l, i) in languages" :key="l.name" class="award-row rise" :style="d(i + 4)">
              <span class="award-title">{{ l.name }}</span>
              <span v-if="l.level" class="award-year">{{ l.level }}</span>
            </li>
          </ul>
        </div>
      </div>
    </PageSection>

    <!-- 07 Contact -->
    <PageSection :index="6" cls="sec-contact">
      <div class="contact-grid">
        <div class="contact-main">
          <p class="eyebrow rise" :style="d(0)"><span class="status-dot" /> {{ profile.status }}</p>
          <Headline :parts="H.contact" class="headline-xl" />
          <p class="lead rise measure" :style="d(3)">{{ contact.text }}</p>
          <a :href="`mailto:${profile.email}`" class="email-big rise" :style="d(4)">{{ profile.email }}<Arrow class="email-arrow" /></a>
          <div class="rise row-wrap" :style="d(5)">
            <a :href="`mailto:${profile.email}`" class="cta cta-primary">{{ stage.mailCta }} <Arrow /></a>
            <a class="cta" :href="cvHref" :hreflang="language" target="_blank" rel="noopener">{{ ui.downloadCv }} ↓</a>
          </div>
          <ul class="links rise" :style="d(6)">
            <li><a :href="`tel:${profile.phoneHref}`" class="link-item">{{ profile.phone }} <Arrow /></a></li>
            <li><a :href="profile.github.url" class="link-item" rel="me">GitHub <Arrow /></a></li>
            <li><a :href="profile.linkedin.url" class="link-item" rel="me">LinkedIn <Arrow /></a></li>
          </ul>
        </div>
        <div class="credits-panel rise" :style="d(3)" aria-hidden="true">
          <div class="credits-roll">
            <div v-for="([role, who], i) in [...credits, ...credits]" :key="i" class="credit">
              <p class="credit-role">{{ role }}</p>
              <p class="credit-who">{{ who }}</p>
            </div>
          </div>
        </div>
      </div>
    </PageSection>

    <footer class="page-footer wrap">
      <span>{{ profile.name }} · {{ profile.location }} · {{ contact.colophon }}</span>
      <button type="button" class="link-item" @click="go(0)">{{ stage.back }} <Arrow /></button>
    </footer>
  </main>
</template>
