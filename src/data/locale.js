import { computed, readonly, ref, watch } from 'vue'
import * as nl from './cv.js'
import * as en from './cv.en.js'

function languageFromUrl() {
  return new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'nl'
}

const selected = ref(languageFromUrl())
export const language = readonly(selected)
export const content = computed(() => selected.value === 'en' ? en : nl)

// Section hashes remain the same in both languages.
export function setLanguage(next) {
  if (next === selected.value) return
  const url = new URL(location.href)
  if (next === 'en') url.searchParams.set('lang', 'en')
  else url.searchParams.delete('lang')
  history.replaceState(history.state, '', url)
  selected.value = next
}

export function syncLanguageFromUrl() {
  selected.value = languageFromUrl()
}

watch(selected, value => { document.documentElement.lang = value }, { immediate: true, flush: 'sync' })

export const copy = Object.fromEntries(
  Object.keys(nl).map(key => [key, computed(() => content.value[key])]),
)
