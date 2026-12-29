// All project copy for the portfolio. Placeholders are in [BRACKETS].
const GH = 'https://github.com/vishalsoni7'
export const ATM_APP_URL = import.meta.env.VITE_ATM_APP_URL || '[ATM STATUS LIVE URL]'

// The longer write-up shown only on a project's own page, under its section.
export interface CaseStudy {
  problem: string[]
  // Every other part is optional: a page shows only the parts that are written.
  steps?: { title: string; text: string }[]
  decisions?: { title: string; text: string }[]
  challenges?: { title: string; text: string }[]
  gallery?: { src: string; width: number; height: number; alt: string; caption: string }[]
  galleryNote?: string
  facts?: { label: string; value: string }[]
  next?: string[]
}

export interface Flagship {
  id: 'atm' | 'deploy' | 'backpeek'
  fig: string
  name: string
  blurb: string
  points: string[]
  stack: string[]
  codeUrl?: string
  liveUrl?: string
  downloadUrl?: string
  note?: string
  caseStudy?: CaseStudy
  // Its own page at /projects/<slug>/ (see projects/<slug>/index.html for the head tags)
  // ogImage: a link-preview picture of its own (1200 × 630, in public/og/); else the site's
  page: { path: string; title: string; description: string; ogImage?: string; ogImageAlt?: string }
}

export const flagships: Flagship[] = [
  {
    id: 'backpeek',
    fig: 'FIG. 01 — MAC APP · OPEN SOURCE · 2026',
    name: 'BackPeek',
    blurb:
      'Opens the iPhone backups on your Mac, even encrypted ones, and shows the photos and videos inside like the Photos app does. Free, offline and read-only.',
    points: [
      'Photos-style library: Years, Months, albums, favorites and photos from other apps',
      'Smooth scrolling through 50,000+ photos with a virtualized grid',
      'Works fully offline and never uploads or changes the backup',
    ],
    stack: ['React', 'TypeScript', 'macOS'],
    codeUrl: `${GH}/backpeek`,
    downloadUrl: `${GH}/backpeek/releases/latest`,
    note: 'FREE · v0.1.0 · APPLE SILICON + INTEL',

    page: {
      path: '/projects/backpeek/',
      title: 'BackPeek — browse photos inside iPhone backups on a Mac | Vishal Soni',
      description:
        'BackPeek is a free, open-source Mac app that shows the photos and videos inside your iPhone backups, even encrypted ones. Offline and read-only, built by Vishal Soni.',
      ogImage: '/og/backpeek.png',
      ogImageAlt: 'BackPeek, a free Mac app for browsing the photos inside iPhone backups',
    },
    caseStudy: {
      problem: [
        'A Mac keeps each iPhone backup as tens of thousands of files with scrambled names, and often encrypts them. Apple offers no way to look at the photos inside without restoring a whole phone.',
        'BackPeek started when I needed photos from an old 55 GB backup of my own. It became a free app so anyone can get theirs back.',
      ],
      steps: [
        {
          title: 'Find',
          text: 'Lists the backups Finder made on this Mac, with the device, date and size.',
        },
        {
          title: 'Unlock',
          text: 'Asks for the password of an encrypted backup once. Nothing is uploaded or saved.',
        },
        {
          title: 'Index',
          text: "Reads the backup's file list and the iPhone's own Photos library, so dates, albums and Live Photos match the phone.",
        },
        {
          title: 'Browse',
          text: 'A Photos-style grid with Years, Months, All Photos and a full-screen viewer.',
        },
        {
          title: 'Share',
          text: 'Share, copy, drag out or export, without ever changing the backup.',
        },
      ],
      decisions: [
        {
          title: 'Read-only, always',
          text: 'The backup is never written to. Deleting from it could break the restore it exists for, so BackPeek exports instead.',
        },
        {
          title: 'A Mac app, not a website',
          text: 'Backups are huge and private. An app reads them where they are, offline, so no photo ever leaves the Mac.',
        },
        {
          title: 'Draw only what is on screen',
          text: 'The grid is virtualized: only the visible rows exist, so 50,000 photos scroll as smoothly as 50.',
        },
        {
          title: 'Feel like Photos',
          text: 'Years and Months, a filmstrip, trackpad swipes and the macOS Share menu, so there is nothing new to learn.',
        },
      ],
      challenges: [
        {
          title: 'A swipe that feels native',
          text: 'My first swipe was worked out by hand from trackpad events, and it stuttered. Now the photos sit side by side and macOS scrolls and snaps them itself, with its own momentum.',
        },
        {
          title: 'Thumbnails for tens of thousands of photos',
          text: 'It reuses the small previews iOS already keeps, makes the rest newest-first as you scroll, and caches them for next time.',
        },
        {
          title: 'Shipping for free',
          text: 'Apple charges $99 a year to sign apps. BackPeek ships unsigned builds for Apple Silicon and Intel from GitHub Actions, with clear steps for the first-launch warning.',
        },
      ],
      gallery: [
        {
          src: '/images/backpeek/home.webp',
          width: 1600,
          height: 1000,
          alt: 'BackPeek home screen listing two iPhone backups, one marked encrypted',
          caption: 'Pick any backup on the Mac, even encrypted ones',
        },
        {
          src: '/images/backpeek/viewer.webp',
          width: 1600,
          height: 1000,
          alt: 'BackPeek viewer showing one photo with a filmstrip below and a panel of camera details',
          caption: 'Swipe through photos; see the camera, lens and place',
        },
        {
          src: '/images/backpeek/select.webp',
          width: 1600,
          height: 1000,
          alt: 'BackPeek grid with several photos selected and Share, Copy and Export buttons',
          caption: 'Select photos to share, copy, drag out or export',
        },
      ],
      galleryNote: 'Screenshots use sample photos',
      facts: [
        { label: 'RELEASE', value: 'v0.1.0 · December 2026' },
        { label: 'RUNS ON', value: 'macOS 11+ · Apple Silicon and Intel' },
        { label: 'LICENSE', value: 'MIT · free and open source' },
        { label: 'PRIVACY', value: 'Offline · read-only · nothing uploaded' },
      ],
      next: [
        'A map of where photos were taken',
        'Remember the backup password in the macOS Keychain (optional)',
        'A Windows version',
      ],
    },
  },
  {
    id: 'atm',
    fig: 'FIG. 02 — LIVE PILOT · BHILWARA · 2026',
    name: 'ATM Status',
    blurb:
      'Tells people whether a nearby ATM is working before they walk there. Anyone can report a status in two taps, no signup, and the map updates for everyone.',
    points: [
      'Nearby search on PostGIS via Supabase RPC functions',
      'City data seeded from OpenStreetMap with a CSV → SQL pipeline',
      'Auto-flags ATMs as “possibly removed” from repeated reports',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Leaflet', 'Supabase', 'PostGIS'],
    codeUrl: `${GH}/atm-status`,
    liveUrl: ATM_APP_URL,

    page: {
      path: '/projects/atm-status/',
      title: 'ATM Status — find a working ATM near you | Vishal Soni',
      description:
        'ATM Status tells people whether a nearby ATM is working before they walk there. Try the live demo, built by Vishal Soni with React, TypeScript and Supabase.',
      ogImage: '/og/atm-status.png',
      ogImageAlt: 'ATM Status, a map that shows whether nearby ATMs are working',
    },
    caseStudy: {
      problem: [
        'I kept struggling to withdraw cash: I would walk to an ATM, find it was not working, and have to go looking for another. There was no quick way to know which ones worked before leaving home.',
        'ATM Status lets people tell each other. Anyone standing at an ATM can report whether it works, and the map shows it to everyone nearby.',
      ],
      steps: [
        {
          title: 'Locate',
          text: 'Finds the ATMs near you on a map, or near any place you search for.',
        },
        {
          title: 'Check',
          text: 'Each ATM shows Working, Not working or Unknown, from recent reports.',
        },
        { title: 'Report', text: 'At the ATM, report its status in two taps, with no sign-up.' },
        {
          title: 'Update',
          text: 'The map updates for everyone. A report counts for 10 hours, then the ATM goes back to Unknown.',
        },
      ],
      decisions: [
        {
          title: 'No sign-up',
          text: 'Reporting has to take seconds while you stand at the ATM. An account would mean fewer reports.',
        },
        {
          title: 'Trust rules in the database',
          text: 'One report per phone per ATM every 10 minutes, only from within about 150 m, and IP addresses kept only as one-way hashes.',
        },
        {
          title: 'Start from OpenStreetMap',
          text: 'ATM locations across India are loaded from OpenStreetMap. People can add missing ones, which stay Unconfirmed until someone else confirms them.',
        },
        {
          title: 'Free to run',
          text: 'Supabase, MapTiler and Vercel free tiers, with an automatic OpenStreetMap backup if the map service fails.',
        },
      ],
      challenges: [
        {
          title: 'Old and fake reports',
          text: 'Statuses expire after 10 hours. Two people saying an ATM is not there hide it, or mark an OpenStreetMap ATM as possibly removed until someone reports it working.',
        },
        {
          title: 'Fast nearby search',
          text: 'Nearby ATMs are found inside the database with PostGIS, through functions the app calls. The app never reads tables directly.',
        },
        {
          title: 'Keeping a free database awake',
          text: 'Supabase pauses free projects after 7 days without requests, so a scheduled GitHub Action makes one small read every 3 days.',
        },
      ],
      gallery: [
        {
          src: '/images/atm/nearby.webp',
          width: 449,
          height: 868,
          alt: 'ATM Status on a phone: a map of Bhilwara above a list of nearby ATMs, each with its status',
          caption: 'Nearby ATMs around Bhilwara, with each one’s status',
        },
        {
          src: '/images/atm/detail.webp',
          width: 449,
          height: 868,
          alt: 'ATM Status detail page for a Bank of Baroda ATM showing its status, directions, a report button and recent reports',
          caption: 'One ATM: its status, recent reports and a two-tap report button',
        },
      ],
      galleryNote: 'Screenshots of the live app, December 2026',
      facts: [
        { label: 'STATUS', value: 'Live · piloting in Bhilwara' },
        { label: 'COVERAGE', value: 'ATM locations across India, from OpenStreetMap' },
        { label: 'COST', value: 'Free · no sign-up' },
        { label: 'CODE', value: 'Open source on GitHub' },
      ],
    },
  },
  {
    id: 'deploy',
    fig: 'FIG. 03 — DEV TOOLING · 2026',
    name: 'Deploy Tracker',
    // Stack from the deploy-tracker README: Python stdlib, git, GitHub (gh CLI / Actions) and Jira.
    blurb:
      'For teams that merge to staging but ship to production by cherry-picking. Shows every merged branch and which ones still haven’t reached production, so release day is a checklist, not guesswork.',
    points: [
      'Lists every branch merged into staging',
      'Flags what still needs cherry-picking to production',
      'One view to check before every release',
    ],
    stack: ['Python', 'GitHub API', 'Jira API'],
    note: 'PRIVATE REPO · DEMO ON REQUEST',

    page: {
      path: '/projects/deploy-tracker/',
      title: 'Deploy Tracker — merged but not in production | Vishal Soni',
      description:
        'Deploy Tracker shows which merged branches have not reached production yet, for teams that release by cherry-picking. Try the demo, built by Vishal Soni.',
      ogImage: '/og/deploy-tracker.png',
      ogImageAlt:
        'Deploy Tracker, a board of merged branches and which ones still need cherry-picking to production',
    },
    caseStudy: {
      problem: [
        'At work, features merge into a staging branch, but production only gets the commits we cherry-pick into it. Features went missing from deployments, commits were lost track of, some features shipped only partly, and releases kept slipping.',
        'Deploy Tracker joins GitHub and Jira in one view: everything merged to staging, and what has actually reached production.',
      ],
      steps: [
        {
          title: 'Collect',
          text: 'Reads the branches and commits merged into staging, from GitHub.',
        },
        {
          title: 'Compare',
          text: 'Checks which of them have reached production and which have not.',
        },
        {
          title: 'Link',
          text: 'Matches each branch to its Jira ticket, so you see the feature, not just the commit.',
        },
        {
          title: 'Release',
          text: 'Lists what is still pending, so release day is a checklist, not guesswork.',
        },
      ],
      decisions: [
        {
          title: 'Use the tools the team already has',
          text: 'It reads GitHub and Jira, so nobody has to change how they work or update another tool.',
        },
        {
          title: 'Small and scriptable',
          text: 'Plain Python with git and the GitHub command line, so it runs anywhere, including in GitHub Actions.',
        },
      ],
      facts: [
        { label: 'CODE', value: 'Private repo · demo on request' },
        { label: 'WORKS WITH', value: 'GitHub · Jira' },
      ],
    },
  },
]

export interface Part {
  code: string
  name: string
  description: string
  stack: string
  codeUrl: string
  liveUrl?: string
}

export const parts: Part[] = [
  {
    code: 'P-04',
    name: 'CV Builder',
    description:
      'Build résumés in a validated form with a live preview, save them to your account and download them as PDF.',
    stack: 'React · MUI · Express · MongoDB',
    codeUrl: `${GH}/cv-builder-FE`,
  },
  {
    code: 'P-05',
    name: 'GharBanao',
    description: 'Vendors, purchases, bill photos and payments for a house build, with reports.',
    stack: 'React · Recharts · Express · MongoDB',
    codeUrl: `${GH}/ghar-banao`,
    liveUrl: 'https://gharbanao-chi.vercel.app',
  },
  {
    code: 'P-06',
    name: 'Chatbot Flow Builder',
    description: 'Drag-and-drop chatbot flows with node settings, validation and autosave.',
    stack: 'React · TypeScript · React Flow',
    codeUrl: `${GH}/bitespeed-flow`,
  },
  {
    code: 'P-07',
    name: 'Text Highlighter',
    description: 'Save highlights from any page and manage them from the popup.',
    stack: 'React · TypeScript · Chrome APIs',
    codeUrl: `${GH}/web-text-heighlight`,
  },
]

// Sample data for the Deploy Tracker demo. 0 = shipped, 1 = needs cherry-pick, 2 = staging only
export const demoBranches: Array<{ name: string; state: 0 | 1 | 2 }> = [
  { name: 'feature/search-filters', state: 0 },
  { name: 'fix/payment-retry', state: 1 },
  { name: 'feature/dark-mode', state: 1 },
  { name: 'fix/date-picker-tz', state: 0 },
  { name: 'chore/upgrade-vite', state: 2 },
]

// Sample pins for the Bhilwara pilot fallback (x/y are % of the map panel). st: 0 working, 1 not working, 2 no reports
export const pilotPins = [
  { x: 18, y: 30, st: 0, name: 'Station Road', bank: 'SBI' },
  { x: 34, y: 58, st: 0, name: 'Azad Chowk', bank: 'PNB' },
  { x: 52, y: 24, st: 1, name: 'Pur Road', bank: 'HDFC' },
  { x: 66, y: 64, st: 0, name: 'Subhash Nagar', bank: 'ICICI' },
  { x: 78, y: 36, st: 2, name: 'Bapu Nagar', bank: 'Axis' },
  { x: 42, y: 78, st: 1, name: 'Sanganeri Gate', bank: 'BoB' },
  { x: 24, y: 72, st: 0, name: 'RC Vyas Colony', bank: 'SBI' },
  { x: 86, y: 70, st: 0, name: 'Shastri Nagar', bank: 'Canara' },
  { x: 60, y: 46, st: 0, name: 'Collectorate', bank: 'SBI' },
] as const

export const GITHUB_URL = GH

export const projectCta = {
  code: 'CODE ↗',
  live: 'TRY THE PILOT ↗',
  download: 'DOWNLOAD FOR MAC ↗',
  page: 'PROJECT PAGE →',
}

export const projectPage = { back: '← BACK TO THE FULL SHEET' }

// Copy for the nearby-ATM demo (NearbyAtmsPreview).
export const atmDemo = {
  idle: {
    label: 'LIVE DEMO · USES YOUR LOCATION ONCE',
    title: 'Which ATMs near you are working?',
    text: 'Try the core of the app right here. Your location stays in your browser and is never stored.',
    find: '◎ FIND ATMS NEAR ME',
    pilot: 'or explore the Bhilwara pilot',
  },
  locating: 'LOCATING YOU…',
  loading: 'LOOKING FOR ATMS…',
  empty: 'No ATMs found within 100 km of you.',
  errors: {
    lookup:
      'Couldn’t reach the ATM map service. It’s a free public service and is sometimes overloaded, so try again in a moment.',
    unavailable:
      'Your browser couldn’t find your location. Check that Location Services is on for this browser.',
    timeout: 'Finding your location took too long.',
  },
  retry: 'TRY AGAIN',
  startOver: '↺ START OVER',
  selected: 'SELECTED ATM',
  selectedSample: 'SELECTED ATM · SAMPLE',
  report: 'REPORT IN THE APP ↗',
  nearTag: 'NEAR YOU',
  nearLabel: 'Within',
  pilotTag: 'PILOT CITY · SAMPLE DATA',
  pilotLabel: 'Bhilwara, Rajasthan',
  you: 'You are here',
  status: { working: 'Working', not_working: 'Not working', unknown: 'Unknown' },
  legend: { working: 'Working', not_working: 'Not working', unknown: 'Unknown' },
  noReports: 'No reports yet',
  noReportsToday: 'No reports today',
  lastReport: 'Last report',
  captions: {
    idle: 'Hit the button to see the ATMs nearest to you',
    live: 'Real ATMs and live reports from the ATM Status database. A report counts for 10 hours · hover or tap a pin',
    osm: 'ATM Status covers India only. These are real ATM locations from OpenStreetMap, without live statuses.',
    pilot: 'Sample statuses for the Bhilwara pilot · hover or tap a pin',
    denied: 'Location was blocked, so these are sample statuses for the Bhilwara pilot.',
    unsupported:
      'Location isn’t available here, so these are sample statuses for the Bhilwara pilot.',
  },
}

// Copy for the Deploy Tracker demo (DeployDemo). Branches above are sample data.
export const deployDemo = {
  header: 'STAGING → PRODUCTION',
  pending: (n: number) => `${n} PENDING`,
  allClear: 'ALL CLEAR ✓',
  status: ['Shipped to prod', 'Needs cherry-pick', 'Staging only'],
  actions: { pick: 'MARK PICKED →', undo: 'UNDO', none: '—' },
  caption: '↑ Click a branch to mark it cherry-picked (demo)',
}

// Copy for the annotated BackPeek screenshot (BackPeekShot). x/y are % of the image.
export const backpeekShot = {
  header: 'FIG. 01-A · LIBRARY VIEW',
  sample: 'SAMPLE PHOTOS',
  src: '/images/backpeek/library.webp',
  width: 1600,
  height: 1000,
  alt: 'BackPeek showing an iPhone backup as a photo library: a sidebar of albums and media types, and photos grouped by month',
  callouts: [
    {
      x: 10.5,
      y: 30.6,
      text: 'Albums, favorites, media types and photos from WhatsApp, Telegram and more',
    },
    { x: 50.6, y: 3.2, text: 'Years · Months · All Photos, like Photos on iPhone' },
    { x: 33, y: 17, text: 'Grouped by the real capture date from the backup' },
    { x: 80, y: 39.5, text: 'Videos and Live Photos play in the viewer' },
    { x: 88.8, y: 3.2, text: 'Export, share, copy or drag photos out' },
  ],
  caption: 'Runs offline on your Mac · screenshot uses sample photos',
}

// Headings of the case study on a project page (CaseStudy component).
export const caseStudyCopy = {
  problem: 'THE PROBLEM',
  steps: 'HOW IT WORKS',
  decisions: 'KEY DECISIONS',
  challenges: 'WHAT WAS HARD',
  gallery: 'MORE VIEWS',
  facts: 'STATUS',
  next: 'NEXT',
}
