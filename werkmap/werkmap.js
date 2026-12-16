const projects = [
  { title: 'Foto-backup', year: '2026', image: 'fotobackup', color: '#e5bc70' },
  { title: 'Roblox-games', year: '2026', image: 'games', color: '#c3ca9e' },
  { title: 'WordPress-websites', year: '2020', image: 'websites', color: '#b9c9cc' }
]
const get = id => document.getElementById(id)
let current = 0

function showCover(index) {
  current = (index + projects.length) % projects.length
  const project = projects[current]
  const number = String(current + 1).padStart(2, '0')
  get('cover').style.setProperty('--cover', project.color)
  document.querySelector('.back-one').style.backgroundColor = projects[(current + 1) % projects.length].color
  document.querySelector('.back-two').style.backgroundColor = projects[(current + 2) % projects.length].color
  get('art').src = 'assets/' + project.image + '.png'
  get('file-id').textContent = 'YSM / ' + number
  get('file-title').textContent = project.title
  get('file-year').textContent = project.year
  get('counter').textContent = number + ' / 03'
  get('cover').setAttribute('aria-label', 'Open project ' + project.title)
}

const desk = document.querySelector('.desk')
const modal = get('dossier')
const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)')
let turnAnimation

function turnPage(direction) {
  showCover(current + direction)
  if (prefersStill.matches) return
  turnAnimation?.cancel()
  turnAnimation = get('cover').animate([
    { transform: 'translate(' + direction * 11 + '%, -6%) rotate(' + (direction * 4 - 5) + 'deg)' },
    { transform: 'rotate(-5deg)' }
  ], { duration: 330, easing: 'cubic-bezier(.15,.72,.24,1)' })
}

get('prev').onclick = () => turnPage(-1)
get('next').onclick = () => turnPage(1)
desk.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  turnPage(event.key === 'ArrowLeft' ? -1 : 1)
})

function openDossier(index) {
  showCover(index)
  const project = projects[index]
  const content = get('project-' + index).content.cloneNode(true)
  content.querySelector('[data-dossier-title]').id = 'dossier-title'
  const illustration = new Image()
  illustration.src = 'assets/' + project.image + '.png'
  illustration.alt = ''
  illustration.className = 'dossier-art'
  get('dossier-content').replaceChildren(illustration, content)
  get('dossier-id').textContent = 'Projectdossier / ' + String(index + 1).padStart(2, '0')
  modal.style.setProperty('--cover', project.color)
  modal.showModal()
  modal.scrollTop = 0
  document.body.classList.add('reading')
}

get('cover').addEventListener('click', () => openDossier(current))
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => openDossier(Number(button.dataset.project)))
}
get('close').addEventListener('click', () => modal.close())
modal.addEventListener('click', event => {
  if (event.target !== modal) return
  const box = modal.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close()
})
modal.addEventListener('close', () => document.body.classList.remove('reading'))

get('print-cv').addEventListener('click', () => window.print())
let closedBeforePrinting = []
window.addEventListener('beforeprint', () => {
  closedBeforePrinting = [...document.querySelectorAll('.fold:not([open])')]
  closedBeforePrinting.forEach(section => { section.open = true })
})
window.addEventListener('afterprint', () => {
  closedBeforePrinting.forEach(section => { section.open = false })
  closedBeforePrinting = []
})
