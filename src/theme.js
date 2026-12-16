import { ref } from 'vue'

// Licht is de standaard; de keuze blijft bewaard. ?theme=dark opent de donkere variant direct.
function initial() {
  const asked = new URLSearchParams(location.search).get('theme')
  if (asked === 'dark' || asked === 'light') return asked
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const theme = ref(initial())

function apply() {
  document.documentElement.dataset.theme = theme.value
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme.value)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.value === 'dark' ? '#131110' : '#fbfaf8')
}
apply()

export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', theme.value)
  } catch {}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !reduced) document.startViewTransition(apply)
  else apply()
}
