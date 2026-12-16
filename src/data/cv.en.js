import * as nl from './cv.js'

const withCopy = (items, translations) => items.map((item, index) => ({ ...item, ...translations[index] }))
const amsterdam = 'Amsterdam University of Applied Sciences'

export const profile = {
  ...nl.profile,
  role: 'Software Engineering student',
  tagline: 'Full-stack & mobile developer',
  status: 'Looking for an internship',
  summary: 'I study Software Engineering at Amsterdam University of Applied Sciences and am looking for an internship in mobile or full-stack development. In my spare time I build HomeRoll, an app that automatically backs up photos to your own computer.',
  buildsLabel: 'I build',
  roles: ['Flutter apps', 'Electron desktop apps', 'Node.js servers', 'Vue web apps'],
  portrait: { alt: 'Portrait of Yuk Sui Man' },
  stats: withCopy(nl.profile.stats, [
    { label: 'platforms for one app: iOS, Android and Windows', short: 'platforms, one app' },
    { label: 'packages in my monorepo', short: 'packages in the monorepo' },
    { value: '8.5', label: 'grade for the Forward Football Android project', short: 'Android project grade' },
  ]),
}

export const sections = withCopy(nl.sections, [
  { nav: 'Intro', headline: ['I build complete products,', 'from app to server.'] },
  { nav: 'Experience', headline: ['Hands-on', 'experience.'] },
  { nav: 'Projects', headline: ['What I', 'build.'] },
  { nav: 'Build', headline: ['Under', 'the hood.'] },
  { nav: 'Skills', headline: ['Skills,', 'with evidence.'] },
  { nav: 'Education', headline: ['Education &', 'languages.'] },
  { nav: 'Contact', headline: ['Let’s get', 'in touch.'] },
])

export const ui = {
  railLabel: 'Sections', toTop: 'back to top', downloadCv: 'CV (Dutch)', toContact: 'Get in touch',
  placeholder: 'Placeholder', draft: 'Draft', grade: 'grade', stack: 'Stack', principles: 'Design principles',
  context: 'Context', choice: 'Decision', tradeoff: 'Trade-off', usedIn: 'used in',
  languages: 'Languages', ownProject: 'Personal project',
}

export const featured = {
  ...nl.featured,
  images: withCopy(nl.featured.images, [
    { alt: 'HomeRoll on Android showing memories and the photo gallery' },
    { alt: 'HomeRoll desktop demo showing a photo backup in progress' },
  ]),
  subtitle: 'A privacy-friendly alternative to iCloud and Google Photos',
  period: '2026 – present',
  kind: 'In development · side project',
  intro: 'I’m building HomeRoll on my own. It’s a cross-platform gallery and backup app that stores photos and videos on your own PC. The pnpm monorepo has five packages: a mobile app, a desktop app, a local server, a relay server and shared types.',
  features: withCopy(nl.featured.features, [
    { title: 'Mobile app for iOS and Android', text: 'A Flutter gallery with photo and video editing (filters, cropping and trimming), albums, memories and search. It also works without a PC.' },
    { text: 'Face recognition for people and pets, text recognition, automatic categories and semantic search all run on the phone.' },
    { title: 'Desktop app and local server', text: 'An Electron app for Windows with a tray icon, auto-update and installer. Fastify and SQLite support content-addressed storage, deduplication, resumable uploads and integrity checks.' },
    { title: 'Self-hosted relay server', tag: 'Networking', text: 'The PC keeps an outbound connection open, so the app works remotely without port forwarding. TLS stays end to end with certificate pinning, so the relay only sees encrypted data.' },
    { title: 'Pairing and security', text: 'Devices pair via QR codes with short-lived signed tokens. Each device has an Ed25519 key and every request carries a session token.' },
    { title: 'Architecture decisions', tag: 'Design', text: 'I documented the trade-offs behind each choice. An encrypted relay preserves the existing HTTPS protocol, resumable uploads and video streaming.' },
  ]),
  principles: [
    'Photos are irreplaceable. Resumable uploads, deduplication and integrity checks are essential.',
    'Your photos stay on your own hardware. The relay just connects the devices.',
    'Setup requires no networking knowledge: no IP addresses, ports or Docker.',
  ],
  buildIntro: 'HomeRoll stores photos on your own devices. Here’s how the gallery and backup work together.',
  screens: {
    label: 'Mobile app screenshots, scroll horizontally',
    items: withCopy(nl.featured.screens.items, [
      { file: 'Gallery', want: 'HomeRoll on Android with photos from several years' },
      { file: 'Memories', want: 'A memory from the photo library' },
    ]),
  },
  buildLog: {
    title: 'Build log',
    entries: withCopy(nl.featured.buildLog.entries, [
      { title: 'Monorepo setup', text: 'A pnpm monorepo with five packages: mobile app, desktop app, local server, relay server and shared types.' },
      { title: 'Local server', text: 'Fastify and SQLite with content-addressed storage, deduplication, resumable uploads and integrity checks.' },
      { title: 'Flutter gallery', text: 'Photo and video editing, albums, memories and search, all usable without a PC.' },
      { title: 'QR code pairing', text: 'Short-lived signed tokens and an Ed25519 key for each device.' },
      { title: 'Relay server deployment', text: 'The PC keeps an outbound connection open, so the app works remotely without port forwarding.' },
      { text: 'Face recognition, text recognition, automatic categories and semantic search all run on the phone.' },
    ]),
  },
  decisions: withCopy(nl.featured.decisions, [
    {
      label: 'Networking', title: 'How do you access your photos away from home?',
      context: 'The app needs to work from anywhere without port forwarding. Users shouldn’t have to configure IP addresses, ports or Docker.',
      choice: 'I chose an encrypted relay over WebRTC. The PC opens an outbound connection and TLS stays end to end with certificate pinning. The relay forwards encrypted bytes, and the existing HTTPS protocol still supports resumable uploads and video streaming.',
      tradeoff: { text: 'Remote traffic goes through a server I have to run and maintain.' },
    },
    {
      label: 'Privacy', title: 'Why does the AI run on the phone?',
      context: 'HomeRoll offers face recognition for people and pets, text recognition, automatic categories and semantic search while keeping the photo library private.',
      choice: 'All processing happens locally on the phone.',
      tradeoff: { text: 'The phone’s capabilities determine how large the models can be.' },
    },
  ]),
  relay: {
    ...nl.featured.relay,
    title: 'How the app connects', modeLabel: 'Connection mode',
    modes: withCopy(nl.featured.relay.modes, [
      { label: 'At home', caption: 'At home, the phone finds the PC on the same Wi-Fi network and connects directly without an external server.' },
      { label: 'Away from home', caption: 'The PC keeps an outbound tunnel open. The relay connects the phone to it and forwards only encrypted bytes.' },
    ]),
  },
}

export const experience = withCopy(nl.experience, [
  { role: 'App and web development', org: 'Personal projects', period: 'Ongoing', points: [
    'I build HomeRoll for photo backups, Morrow for planning tasks and Bar Monitor for monitoring system performance on macOS.',
    'For HomeRoll I develop both the mobile gallery and the server that saves photos to your own computer.',
  ] },
  { role: 'Android developer (semester project)', period: 'Feb 2025 – Jun 2025', highlight: '8.5', points: [
    'As part of a team, I built an Android app that reads and manages the UWB trackers of sports sensors over Bluetooth LE.',
    'We built it in Kotlin with Jetpack Compose and MVVM. We used GATT and the TLV protocol to communicate with the trackers. The project received an 8.5.',
  ] },
  { role: 'Software Engineering projects', org: amsterdam, period: '2023 – present', points: [
    'I worked in Scrum teams on Figma prototypes, Vue and Lit interfaces, and APIs in Java and Spring Boot.',
  ] },
])

export const projects = withCopy(nl.projects, [
  {
    kind: 'School · startup', text: 'I worked with two partners on a navigation app for women. It compares routes by travel time, distance and safety score.',
    images: withCopy(nl.projects[0].images, [
      { alt: 'SafeWays compares three walking routes in Amsterdam' },
      { alt: 'SafeWays shows the next step while navigating' },
    ]),
    tags: ['Figma', 'Product design', 'Validation', 'Marketing'],
  },
  { kind: 'Personal', text: 'Monitor CPU and memory usage, battery and network activity from the macOS menu bar. The detail panel shows which apps use the most resources.' },
  { kind: 'Personal', text: 'A planner that stores tasks locally. Add tasks in plain language, compare priorities in a matrix and use a focus timer.', tags: ['TypeScript', 'Calendar', 'Local storage'] },
  { kind: 'School · individual', text: 'I built a focus timer that starts automatically when you place your phone face down. It sends a notification when time is up.',
    contribution: 'The light sensor must register less than 5 lux for three seconds before the timer starts.', tags: ['Kotlin', 'Jetpack Compose', 'Light sensor', 'Room'] },
  { title: 'WordPress websites', kind: 'Personal', period: '2020 – present', text: 'I built responsive WordPress sites with Elementor and optimized them for speed and SEO.' },
])

export const evidence = withCopy(nl.evidence, [
  { where: 'Personal project' },
  { label: 'Forward Football (8.5)', short: 'Forward Football (8.5)', where: 'Android developer (semester project)' },
  { label: amsterdam, short: 'University projects', where: 'Software Engineering projects' },
  { where: 'School project with two partners' },
  { label: 'WordPress websites', short: 'WordPress websites', where: 'Personal and small business projects' },
  { where: 'Personal project for macOS' },
  { where: 'Individual school project' },
  { label: 'This site', short: 'this site', where: 'Vue, Vite and Tailwind CSS' },
])

const skillNames = { "REST API's": 'REST APIs', 'pnpm-monorepo': 'pnpm monorepo' }
const skillAreas = ['Languages', 'Mobile', 'Front end & desktop', 'Back end & data', 'Networking & security', 'Tools & workflow']
export const skills = nl.skills.map(({ items }, index) => ({
  area: skillAreas[index],
  items: items.map(skill => ({ ...skill, name: skillNames[skill.name] ?? skill.name })),
}))

export const education = withCopy(nl.education, [
  { title: 'ICT, Software Engineering (BSc)', org: amsterdam, period: '2023 – present', text: 'Full-stack development, software engineering principles and UI/UX design in Scrum project teams.' },
  { title: 'HAVO, Economics & Society', text: '' },
])
export const languages = [
  { name: 'Dutch', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Cantonese', level: '' },
]
export const contact = {
  text: 'I’m looking for an internship where I can help build products people use. Feel free to email or call me.',
  colophon: 'Built with Vue, Vite and Tailwind CSS',
}
export const credits = [
  ['Directed by', profile.name], ['Starring', featured.name], ['With', 'Flutter · Electron · Node.js · Vue'],
  ['Education', amsterdam], ['Languages', 'Dutch · English · Cantonese'], ['Location', profile.location],
  ['Built with', 'Vue, Vite and Tailwind CSS'],
]
export const stage = {
  mailCta: 'Send an email', toWork: 'View my work', open: 'Read more', close: 'Close',
  usedAt: 'Used in', skillsUsed: 'Skills used here', noSource: 'No example linked in this portfolio yet',
  skillsLead: 'Select a skill to see where I used it, or select a project to see what I did there.',
  sources: 'Sources', toBuild: 'See how it’s built', goTo: 'Go to', back: 'Back to the start',
  workLead: 'From my own photo library to projects at university.',
  xpLead: 'For Forward Football, I built an Android app in a team that reads sports trackers. At university, I built web apps with other students. In my spare time I work on projects such as the HomeRoll photo app and the Morrow planner.',
  ownProject: 'Personal project', thisSite: 'This site',
  thisSiteText: 'An interactive portfolio with a film reel that moves with the page and projects each section.',
}

export const labels = {
  education: 'Education',
  language: 'Site language', available: 'Available for an internship', grade: 'Project grade',
  groups: { featured: 'Featured', personal: 'Personal', school: 'School' },
  desktopAlt: 'A Pixel 7 Pro backs up to a MacBook Pro using HomeRoll',
  desktopCaption: 'HomeRoll on desktop · A Pixel 7 Pro backs up to a MacBook Pro. Three photos are left in this demo.',
  decisions: 'Architecture decisions', enlarge: 'Enlarge', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
  phone: 'phone', encrypted: 'encrypted bytes only',
}
