<script setup>
import { education, evidence, experience, featured, languages, profile, skills } from '../data/cv.js'

// Alleen zichtbaar bij afdrukken (Ctrl+P of "Download CV"): één pagina, zwart op wit, contact bovenaan.
const short = Object.fromEntries(evidence.map((e) => [e.id, e.short]))
const skillLine = (items) =>
  items.map((s) => s.name + (s.refs.length ? ` (${s.refs.map((r) => short[r]).join(', ')})` : '')).join(', ')
</script>

<template>
  <article class="print-cv" lang="nl" aria-hidden="true">
    <header>
      <h1>{{ profile.name }}</h1>
      <p>{{ profile.role }} · {{ profile.tagline }}</p>
      <p class="contact">
        {{ profile.email }} · {{ profile.phone }} · {{ profile.location }} · {{ profile.github.label }} · {{ profile.linkedin.label }}
      </p>
    </header>
    <h2>Profiel</h2>
    <p>{{ profile.summary }}</p>
    <h2>Eigen project</h2>
    <p><b>{{ featured.name }}</b> ({{ featured.period }}). {{ featured.intro }}</p>
    <p>{{ featured.stack.join(' · ') }}</p>
    <h2>Ervaring</h2>
    <p v-for="x in experience" :key="x.org">
      <b>{{ x.role }}</b>, {{ x.org }}, <i>{{ x.period }}</i>. {{ x.points.join(' ') }}
    </p>
    <h2>Vaardigheden</h2>
    <p v-for="a in skills" :key="a.area"><b>{{ a.area }}:</b> {{ skillLine(a.items) }}</p>
    <h2>Opleiding</h2>
    <p v-for="x in education" :key="x.title"><b>{{ x.title }}</b>, {{ x.org }}, <i>{{ x.period }}</i></p>
    <p>Talen: {{ languages.map((l) => l.name + (l.level ? ` (${l.level})` : '')).join(', ') }}</p>
  </article>
</template>
