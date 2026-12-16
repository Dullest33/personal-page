import { ref } from 'vue'

// Volgt het besturingssysteem, tot de bezoeker zelf kiest: die keuze blijft bewaard en wint.
// ?theme=dark of ?theme=light in de link gaat voor alles.
const system = matchMedia('(prefers-color-scheme: dark)')
const valid = (value) => (value === 'dark' || value === 'light' ? value : null)
function stored() {
  try {
    return valid(localStorage.getItem('theme'))
  } catch {
    return null
  }
}
function initial() {
  const asked = valid(new URLSearchParams(location.search).get('theme'))
  return asked ?? stored() ?? (system.matches ? 'dark' : 'light')
}

export const theme = ref(initial())

function apply() {
  document.documentElement.dataset.theme = theme.value
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme.value)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.value === 'dark' ? '#131110' : '#fbfaf8')
}
apply()

// Schakelt het systeem om terwijl de pagina open staat, dan gaat de site mee (zonder eigen keuze).
system.addEventListener('change', () => {
  if (stored() || valid(new URLSearchParams(location.search).get('theme'))) return
  theme.value = system.matches ? 'dark' : 'light'
  apply()
})

export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', theme.value)
  } catch {}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !reduced) document.startViewTransition(apply)
  else apply()
}
