import desktop from '../assets/homepc.webp'
import bar from '../assets/bar.webp'
import morrow from '../assets/morrow.webp'
import timer from '../assets/timer.webp'
import routes from '../assets/safeways-routes.png'
import navigation from '../assets/safeways-navigation.png'
import gallery from '../assets/gallery.webp'
import memories from '../assets/memories.webp'
// Alle inhoud van de site staat hier. Pas tekst aan op deze plek, niet in de componenten.
//

export const profile = {
  name: 'Yuk Sui Man',
  initials: 'YS',
  role: 'Software Engineering-student',
  tagline: 'Full-stack & mobiele ontwikkelaar',
  location: 'Beverwijk',
  status: 'Op zoek naar een stage',
  email: 'yuksui.man@outlook.com',
  phone: '+31 6 84498760',
  phoneHref: '+31684498760',
  github: { label: 'github.com/dullest33', url: 'https://github.com/dullest33' },
  linkedin: { label: 'linkedin.com/in/yuksuiman', url: 'https://www.linkedin.com/in/yuksuiman' },
  summary:
    'Ik ben Yuk Sui Man, student Software Engineering aan de HvA. Ik zoek een stage in mobiele of full-stackontwikkeling. In mijn vrije tijd bouw ik HomeRoll, een app die foto’s automatisch op je eigen computer bewaart.',
  buildsLabel: 'Ik bouw',
  roles: ['Flutter-apps', 'Electron-desktopapps', 'Node.js-servers', 'Vue-webapps'],
  portrait: { alt: 'Portret van Yuk Sui Man' },
  stats: [
    { value: '3', label: 'platformen voor één eigen app: iOS, Android en Windows', short: 'platformen, één app' },
    { value: '5', label: 'packages in mijn eigen monorepo', short: 'packages in monorepo' },
    { value: '8,5', label: 'beoordeling Android-project Forward Football', short: 'cijfer Android-project' },
  ],
}

// De rollen van de voorstelling, in volgorde. Elke sectie is één frame op de film.
// `headline` is de kop: [gewone tekst, accent in cursief]. `act` is het label boven de sectie.
export const sections = [
  { id: 'top', no: '01', nav: 'Intro', act: 'Proloog', title: 'Openingstitels', headline: ['Ik bouw complete producten,', 'van app tot server.'] },
  { id: 'ervaring', no: '02', nav: 'Ervaring', act: 'Akte I', title: 'Ervaring', headline: ['Ervaring in', 'de praktijk.'] },
  { id: 'werk', no: '03', nav: 'Werk', act: 'Akte II', title: 'Projecten', headline: ['Wat ik', 'bouw.'] },
  { id: 'bouw', no: '04', nav: 'Bouw', act: 'Akte III', title: 'Kijkje in de bouw', headline: ['Kijkje in', 'de bouw.'] },
  { id: 'vaardigheden', no: '05', nav: 'Skills', act: 'Akte IV', title: 'Vaardigheden', headline: ['Vaardigheden,', 'met bewijs.'] },
  { id: 'opleiding', no: '06', nav: 'Opleiding', act: 'Akte V', title: 'Opleiding & talen', headline: ['Opleiding &', 'talen.'] },
  { id: 'contact', no: '07', nav: 'Contact', act: 'Epiloog', title: 'Einde', headline: ['Zullen we', 'kennismaken?'] },
]

// Korte teksten van knoppen, labels en bijschriften.
export const ui = {
  sheetLabel: 'Contactafdruk',
  railLabel: 'Secties',
  toTop: 'naar boven',
  themeLight: 'Licht thema',
  themeDark: 'Donker thema',
  downloadCv: 'Download cv',
  toBuild: 'Waar ik nu aan bouw',
  toContact: 'Neem contact op',
  placeholder: 'Placeholder',
  draft: 'Concept',
  grade: 'cijfer',
  period: 'Periode',
  status: 'Status',
  stack: 'Stack',
  principles: 'Uitgangspunten',
  prev: 'Vorige schermen',
  next: 'Volgende schermen',
  context: 'Context',
  choice: 'Keuze',
  tradeoff: 'Afweging',
  skillsHint: 'Wijs een vaardigheid aan: het cijfer verwijst naar waar ik die heb gebruikt.',
  usedIn: 'gebruikt bij',
  sourcesLabel: 'Waar gebruikt',
  languages: 'Talen',
  profile: 'Profiel',
  ownProject: 'Eigen project',
  mail: 'E-mail',
  phone: 'Telefoon',
  place: 'Plaats',
  copyMail: 'Kopieer e-mail',
  copied: 'Gekopieerd',
}

export const featured = {
  image: desktop,
  images: [
    { src: gallery, alt: 'HomeRoll op Android met herinneringen en de fotogalerij' },
    { src: desktop, alt: 'HomeRoll op de computer met een actieve fotoback-up in de demo' },
  ],
  name: 'HomeRoll',
  subtitle: 'Een privacyvriendelijk alternatief voor iCloud en Google Photos',
  period: '2026 – heden',
  kind: 'In ontwikkeling · in mijn vrije tijd',
  intro:
    "Op dit moment bouw ik in mijn vrije tijd, in mijn eentje, een cross-platform fotogalerij en backup-app waarmee je je foto's en video's veilig op je eigen pc bewaart in plaats van in de cloud. Opgezet als pnpm-monorepo met vijf packages: mobiele app, desktopapp, lokale server, relay-server en gedeelde types.",
  stack: ['Flutter / Dart', 'TypeScript', 'Node.js', 'Fastify', 'Electron', 'SQLite', 'libsodium', 'TLS'],
  features: [
    {
      title: 'Mobiele app voor iOS en Android',
      text: 'Snelle galerij in Flutter met foto- en videobewerking (filters, bijsnijden, trimmen), albums, herinneringen en zoeken. Werkt ook zelfstandig, zonder pc.',
      tag: 'Flutter',
    },
    {
      title: 'On-device AI',
      text: 'Gezichtsherkenning voor mensen en huisdieren, tekstherkenning, automatische categorieën en semantisch zoeken. Alles draait lokaal op de telefoon.',
      tag: 'Privacy',
    },
    {
      title: 'Desktopapp en lokale server',
      text: 'Electron-app voor Windows met tray-icoon, auto-update en installer. Fastify en SQLite met content-addressed opslag, deduplicatie, hervatbare uploads en integriteitscontrole.',
      tag: 'Electron · Fastify',
    },
    {
      title: 'Zelf gedeployde relay-server',
      text: 'De pc houdt een uitgaande verbinding open, zodat de app overal werkt zonder port forwarding. TLS blijft end-to-end met certificate pinning: de relay ziet alleen versleutelde data.',
      tag: 'Netwerk',
    },
    {
      title: 'Koppelen en beveiliging',
      text: 'Koppelen via QR-code met kortlevende, ondertekende tokens. Elk apparaat heeft een Ed25519-sleutel en elk verzoek draagt een sessietoken.',
      tag: 'Security',
    },
    {
      title: 'Onderbouwde architectuur',
      text: 'Keuzes vastgelegd en afgewogen, zoals een blinde relay in plaats van WebRTC, zodat het bestaande HTTPS-protocol, hervatbare uploads en videostreaming intact blijven.',
      tag: 'Ontwerp',
    },
  ],
  principles: [
    "Foto's zijn onvervangbaar: hervatbare uploads, deduplicatie en integriteitscontrole zijn de basis.",
    'Opslag blijft op de hardware van de gebruiker; de relay is alleen een brug.',
    'Geen netwerkkennis nodig: geen IP-adressen, poorten of Docker voor de gebruiker.',
  ],

  // ── Kijkje in de bouw ────────────────────────────────────────────────────────────────
  buildIntro: 'HomeRoll bewaart je foto’s op je eigen apparaten. Zo werken de galerij en de back-up samen.',

  screens: {
    label: 'Schermafbeeldingen van de mobiele app, horizontaal te schuiven',
    items: [
      { file: 'Galerij', src: gallery, want: 'HomeRoll op Android met foto’s uit meerdere jaren' },
      { file: 'Herinneringen', src: memories, want: 'Een herinnering uit de fotobibliotheek' },
    ],
  },

  buildLog: {
    title: 'Bouwlog',
    file: 'bouwlog.md',
    entries: [
      {
        title: 'Monorepo opgezet',
        text: 'pnpm-monorepo met vijf packages: mobiele app, desktopapp, lokale server, relay-server en gedeelde types.',
      },
      {
        title: 'Lokale server',
        text: 'Fastify en SQLite met content-addressed opslag, deduplicatie, hervatbare uploads en integriteitscontrole.',
      },
      {
        title: 'Galerij in Flutter',
        text: 'Foto- en videobewerking, albums, herinneringen en zoeken. Werkt ook zelfstandig, zonder pc.',
      },
      {
        title: 'Koppelen via QR-code',
        text: 'Kortlevende, ondertekende tokens. Elk apparaat heeft een Ed25519-sleutel.',
      },
      {
        title: 'Relay-server gedeployd',
        text: 'De pc houdt een uitgaande verbinding open, zodat de app overal werkt zonder port forwarding.',
      },
      {
        title: 'On-device AI',
        text: 'Gezichtsherkenning, tekstherkenning, automatische categorieën en semantisch zoeken, lokaal op de telefoon.',
      },
    ],
  },

  // Beslisnotities (kort, als een ADR). Context en keuze komen uit de tekst hierboven.
  decisions: [
    {
      id: 'Netwerk',
      title: 'Hoe bereik je thuis je foto’s?',
      context:
        'De app moet overal werken zonder port forwarding, en zonder netwerkkennis van de gebruiker: geen IP-adressen, poorten of Docker.',
      choice:
        'Een blinde relay in plaats van WebRTC. De pc houdt een uitgaande verbinding open en TLS blijft end-to-end met certificate pinning, dus de relay ziet alleen versleutelde data. Het bestaande HTTPS-protocol, hervatbare uploads en videostreaming blijven zo intact.',
      tradeoff: {
        text: 'Onderweg loopt al het verkeer via een server die ik zelf moet draaien en bijhouden.',
      },
    },
    {
      id: 'Privacy',
      title: 'Waarom draait de AI op je telefoon?',
      context:
        'Gezichtsherkenning voor mensen en huisdieren, tekstherkenning, automatische categorieën en semantisch zoeken, in een app die een privacyvriendelijk alternatief voor iCloud en Google Photos wil zijn.',
      choice: 'Alles draait lokaal op de telefoon.',
      tradeoff: {
        text: 'Wat de telefoon aankan, bepaalt hoe zwaar de modellen mogen zijn.',
      },
    },
  ],

  // Het verbindingsschema bij Netwerk.
  relay: {
    title: 'Hoe de app verbindt',
    file: 'HomeRoll',
    modeLabel: 'Verbindingsmodus',
    modes: [
      {
        id: 'lan',
        label: 'Thuis',
        caption:
          'Thuis: de telefoon vindt de pc op hetzelfde wifi-netwerk en praat er rechtstreeks mee. Er komt geen externe server aan te pas.',
      },
      {
        id: 'remote',
        label: 'Onderweg',
        caption:
          'Onderweg: de pc houdt zelf een uitgaande tunnel naar de relay open. De relay koppelt de telefoon eraan en geeft alleen versleutelde bytes door.',
      },
    ],
  },
}

export const experience = [
  {
    role: 'App- en webontwikkeling',
    org: 'Persoonlijke projecten',
    period: 'Doorlopend',
    points: [
      'Ik bouw HomeRoll voor fotoback-ups, Morrow voor het plannen van taken en Bar Monitor voor het volgen van systeemprestaties op macOS.',
      'Voor HomeRoll ontwikkel ik zowel de mobiele galerij als de server die de foto’s op je eigen computer bewaart.',
    ],
    tags: ['Flutter', 'TypeScript', 'Node.js', 'SwiftUI'],
  },
  {
    role: 'Android-ontwikkelaar (themasemester)',
    org: 'Forward Football',
    ref: 'ff',
    period: 'feb 2025 – jun 2025',
    points: [
      'In teamverband bouwde ik een Android-app waarmee je UWB-trackers van sportsensoren via Bluetooth LE uitleest en beheert.',
      'We bouwden de app in Kotlin met Jetpack Compose en MVVM. Voor de communicatie met de trackers gebruikten we GATT en het TLV-protocol. Het project kreeg een 8,5.',
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'BLE', 'MVVM'],
    highlight: '8,5',
  },
  {
    role: 'Software Engineering-projecten',
    org: 'Hogeschool van Amsterdam',
    ref: 'hva',
    period: '2023 – heden',
    points: [
      'In Scrum-teams werkte ik aan prototypes in Figma, interfaces in Vue en Lit en API’s met Java en Spring Boot.',
    ],
    tags: ['Vue.js', 'Lit', 'Spring Boot', 'Scrum'],
  },
]

export const projects = [
  {
    title: 'SafeWays',
    ref: 'safeways',
    group: 'school', kind: 'School · startup',
    period: '2026',
    text: 'Samen met twee partners werkte ik aan een navigatie-app voor vrouwen. Je vergelijkt routes op reistijd, afstand en veiligheidsscore.',
    images: [
      { src: routes, alt: 'SafeWays vergelijkt drie wandelroutes door Amsterdam' },
      { src: navigation, alt: 'SafeWays toont de volgende stap tijdens het navigeren' },
    ],
    tags: ['Figma', 'Productontwerp', 'Validatie', 'Marketing'],
  },
  {
    title: 'Bar Monitor', ref: 'bar', image: bar, group: 'personal', kind: 'Persoonlijk', period: 'macOS',
    text: 'Vanuit de menubalk zie je het CPU- en geheugengebruik, de batterij en het netwerkverkeer. Het detailvenster laat zien welke apps de meeste capaciteit gebruiken.',
    tags: ['Swift', 'SwiftUI', 'AppKit'],
  },
  {
    title: 'Morrow', image: morrow, group: 'personal', kind: 'Persoonlijk', period: 'Web',
    text: 'Een planner die taken lokaal bewaart. Je kunt taken in gewone taal invoeren, prioriteiten afwegen in een matrix en met een focustimer aan de slag.',
    tags: ['TypeScript', 'Agenda', 'Lokale opslag'],
  },
  {
    title: 'Capstone Timer', ref: 'timer', image: timer, group: 'school', kind: 'School · individueel', period: 'Android',
    text: 'Ik bouwde een focustimer die vanzelf start als je je telefoon met het scherm naar beneden op tafel legt. Zodra de tijd om is, krijg je een melding.',
    contribution: 'De lichtsensor moet drie seconden lang minder dan 5 lux meten voordat de timer start. Zo begint de tijd pas te lopen als je de telefoon hebt weggelegd.',
    tags: ['Kotlin', 'Jetpack Compose', 'Lichtsensor', 'Room'],
  },
  {
    title: 'WordPress-websites',
    ref: 'wp',
    period: '2020 – heden',
    group: 'personal', kind: 'Persoonlijk',
    text: 'Responsieve websites gebouwd en geoptimaliseerd voor snelheid en SEO met WordPress en Elementor.',
    tags: ['WordPress', 'Elementor', 'SEO'],
  },
]

// Bewijs bij de vaardigheden: waar ik iets heb gebruikt. De volgorde bepaalt het voetnootcijfer.
// Koppel alleen wat elders in dit bestand al bij een baan of project staat (tags, stack of tekst).
// 'site' staat voor deze site zelf: alleen voor wat er zichtbaar mee gebouwd is.
export const evidence = [
  { id: 'foto', label: 'HomeRoll', short: 'HomeRoll', where: 'Eigen project', href: '#werk' },
  { id: 'ff', label: 'Forward Football (8,5)', short: 'Forward Football (8,5)', where: 'Android-ontwikkelaar (themasemester)', href: '#ervaring' },
  { id: 'hva', label: 'Hogeschool van Amsterdam', short: 'HvA-projecten', where: 'Software Engineering-projecten', href: '#ervaring' },
  { id: 'safeways', label: 'SafeWays (startup)', short: 'SafeWays', where: 'Schoolproject met twee partners', href: '#werk' },
  { id: 'wp', label: 'WordPress-websites', short: 'WordPress-websites', where: 'Persoonlijk en voor kleine bedrijven', href: '#werk' },
  { id: 'bar', label: 'Bar Monitor', short: 'Bar Monitor', where: 'Persoonlijk project voor macOS', href: '#werk' },
  { id: 'timer', label: 'Capstone Timer', short: 'Capstone Timer', where: 'Individueel schoolproject', href: '#werk' },
  { id: 'site', label: 'Deze site', short: 'deze site', where: 'Vue, Vite en Tailwind CSS', href: '#contact' },
]

// `refs` verwijst naar `evidence` hierboven. Een lege lijst betekent: (nog) geen bewijs in dit bestand.
export const skills = [
  {
    area: 'Talen',
    items: [
      { name: 'TypeScript', refs: ['foto', 'hva'] },
      { name: 'JavaScript', refs: ['site'] },
      { name: 'Dart', refs: ['foto'] },
      { name: 'Kotlin', refs: ['ff', 'timer'] },
      { name: 'Java', refs: ['hva'] },
      { name: 'Swift', refs: ['bar'] },
      { name: 'HTML', refs: ['site'] },
      { name: 'CSS', refs: ['site'] },
    ],
  },
  {
    area: 'Mobiel',
    items: [
      { name: 'Flutter (iOS & Android)', refs: ['foto'] },
      { name: 'Jetpack Compose', refs: ['ff', 'timer'] },
      { name: 'Room', refs: ['timer'] },
      { name: 'MVVM', refs: ['ff'] },
      { name: 'Bluetooth LE', refs: ['ff'] },
    ],
  },
  {
    area: 'Front-end & desktop',
    items: [
      { name: 'Vue.js', refs: ['hva', 'site'] },
      { name: 'Lit', refs: ['hva'] },
      { name: 'Tailwind CSS', refs: ['site'] },
      { name: 'Electron', refs: ['foto'] },
      { name: 'SwiftUI', refs: ['bar'] },
      { name: 'AppKit', refs: ['bar'] },
    ],
  },
  {
    area: 'Back-end & data',
    items: [
      { name: 'Node.js', refs: ['foto'] },
      { name: 'Fastify', refs: ['foto'] },
      { name: 'Spring Boot', refs: ['hva'] },
      { name: "REST API's", refs: [] },
      { name: 'SQLite', refs: ['foto'] },
    ],
  },
  {
    area: 'Netwerk & security',
    items: [
      { name: 'TLS & certificate pinning', refs: ['foto'] },
      { name: 'libsodium', refs: ['foto'] },
      { name: 'Ed25519', refs: ['foto'] },
      { name: 'WebSockets', refs: [] },
    ],
  },
  {
    area: 'Tools & werkwijze',
    items: [
      { name: 'Git', refs: [] },
      { name: 'GitHub', refs: [] },
      { name: 'GitLab', refs: [] },
      { name: 'pnpm-monorepo', refs: ['foto'] },
      { name: 'Scrum', refs: ['hva'] },
      { name: 'Figma', refs: ['safeways', 'hva'] },
      { name: 'WordPress', refs: ['wp'] },
    ],
  },
]

export const education = [
  {
    title: 'HBO-ICT, Software Engineering (BSc)',
    org: 'Hogeschool van Amsterdam',
    ref: 'hva',
    period: '2023 – heden',
    text: 'Full-stack ontwikkeling, software-engineeringprincipes en UI/UX-design, in projectgroepen volgens Scrum.',
  },
  {
    title: 'Havo, profiel Economie & Maatschappij',
    org: 'Kennemer College, Beverwijk',
    period: '2022',
    text: '',
  },
]

export const languages = [
  { name: 'Nederlands', level: 'Moedertaal' },
  { name: 'Engels', level: 'Vloeiend' },
  { name: 'Kantonees', level: '' },
]

export const contact = {
  text: 'Ik zoek een stage of werkplek waar ik aan echte producten kan bijdragen. Mail of bel me gerust.',
  colophon: 'Gebouwd met Vue, Vite en Tailwind CSS',
}

// Aftiteling naast het contactscherm. Alleen feiten die hierboven al staan.
export const credits = [
  ['Regie', profile.name],
  ['In de hoofdrol', featured.name],
  ['Met', 'Flutter · Electron · Node.js · Vue'],
  ['Opleiding', 'HBO-ICT, Hogeschool van Amsterdam'],
  ['Talen', languages.map((l) => l.name).join(' · ')],
  ['Locatie', profile.location],
  ['Gebouwd met', 'Vue, Vite en Tailwind CSS'],
]

// Teksten van de voorstelling zelf.
// Namen die als lichtkrant onder de intro voorbijlopen. Alleen wat hierboven al staat.
export const marquee = ['SafeWays', 'Forward Football', 'Hogeschool van Amsterdam', 'Flutter', 'Electron', 'Node.js', 'Kotlin', 'Vue.js']

export const stage = {
  leader: 'De film wordt ingeregen · klik om over te slaan',
  reel: 'Rol',
  nowShowing: 'Nu geprojecteerd',
  hint: 'Scroll · ← → · sleep de film · klik een frame',
  prev: 'Vorige rol',
  next: 'Volgende rol',
  mailCta: 'Stuur een mail',
  fig: 'Fig.',
  projecting: 'NU GEPROJECTEERD',
  toWork: 'Bekijk mijn werk',
  open: 'Lees meer',
  close: 'Sluiten',
  usedAt: 'Gebruikt bij',
  skillsUsed: 'Vaardigheden hier gebruikt',
  noSource: 'nog geen bron in dit cv',
  skillsLead: 'Klik op een vaardigheid en zie waar ik die heb gebruikt. Of klik op een bron en zie wat ik daar heb gedaan.',
  sources: 'Bronnen',
  toBuild: 'Bekijk de bouw',
  goTo: 'Ga naar',
  back: 'Terug naar het begin',
  workLead: 'Van mijn eigen fotobibliotheek tot opdrachten voor de HvA.',
  xpLead: 'Voor Forward Football bouwde ik in een team een Android-app die sporttrackers uitleest. Aan de HvA bouwde ik samen met andere studenten webapps. In mijn vrije tijd werk ik veel aan eigen projecten, zoals de foto-app HomeRoll en de planner Morrow.',
  ownProject: 'Eigen project',
  thisSite: 'Deze site',
  thisSiteText: 'Dit cv zelf: een filmrol die met de pagina meeloopt en elke sectie projecteert.',
  inProgress: 'In ontwikkeling',
}

export const labels = {
  education: 'Opleiding',
  language: 'Taal van de website', available: 'Beschikbaar voor een stage', grade: 'Projectcijfer',
  groups: { featured: 'Uitgelicht', personal: 'Persoonlijk', school: 'School' },
  desktopAlt: 'Een Pixel 7 Pro maakt via HomeRoll een back-up op een MacBook Pro',
  desktopCaption: 'HomeRoll op de computer · De Pixel 7 Pro maakt een back-up op de MacBook Pro. Nog drie foto’s te gaan in deze demo.',
  decisions: 'Beslisnotities', enlarge: 'Vergroot', zoomIn: 'Inzoomen', zoomOut: 'Uitzoomen',
  phone: 'telefoon', encrypted: 'alleen versleutelde bytes',
}
