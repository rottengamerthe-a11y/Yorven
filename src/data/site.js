import { Code2, Layers3, Zap } from 'lucide-react'

export const services = [
  {
    slug: 'websites',
    icon: Code2,
    number: '01',
    title: 'Websites',
    contactType: 'Website / Marketing Platform',
    heroTitle: 'Custom website design and front-end development built for speed',
    heroSub: 'We design and engineer expressive marketing websites, product launch sites, and accessible design systems with React and Vite—structured for fast page loads, clear messaging, and long-term code ownership.',
    text: 'Fast, expressive sites that make a sharp first impression and turn attention into momentum.',
    deliverables: 'Strategy, content structure, design system, responsive build',
    timeline: '2–6 weeks',
    tech: 'React, Vite, semantic HTML, modern CSS',
    tags: ['Website design', 'Design systems', 'Front-end engineering'],
    whoItsFor: 'Founders, B2B software companies, and growing businesses replacing slow template sites or launching a new product presence.',
    challenge: 'Many marketing websites suffer from bloated dependencies, slow initial load times, and fragile templates that become difficult to maintain after launch. Updates turn into negotiations, and search visibility suffers when content is hidden behind client-only scripts.',
    approach: 'We design and engineer websites together in React and Vite with prerendered HTML routes, semantic landmarks, responsive layouts, and modular UI components so your team gets fast first paint and full ownership of clean source code.',
    problemsSolved: [
      'Slow template builds with heavy scripts and layout shifts on mobile devices',
      'Client-only single-page sites where key product messaging is missing from initial HTML',
      'Inconsistent typography, spacing, and UI components across product and marketing pages',
      'Vendor or CMS lock-in that makes routine copy or landing-page updates slow'
    ],
    process: [
      'Information architecture & copy hierarchy mapped to buyer questions',
      'Design system tokens, responsive layouts, and interactive prototyping',
      'Semantic React & Vite implementation with prerendered routes and metadata',
      'Cross-device QA, reduced-motion checks, and clean repository handover'
    ],
    deliverableList: [
      'Information architecture, sitemap, and content structure',
      'Custom responsive design system and typography tokens',
      'Semantic, accessible React components with clean code structure',
      'Prerendered HTML output, canonical metadata, and structured data setup',
      'Asset, font, and media optimization for fast page loads',
      'Interactive motion and scroll animations with reduced-motion support'
    ],
    faqs: [
      {
        q: 'How is a custom website different from a WordPress or Webflow template?',
        a: 'Templates often ship unused scripts, rigid layout constraints, and plugin maintenance overhead. We build a tailored React and Vite codebase with only the components your site needs, prerendered HTML for crawlers, and full source-code ownership in your repository.'
      },
      {
        q: 'Will we be able to update pages and publish content after launch?',
        a: 'Yes. We structure content into clean, documented data modules or CMS-ready sections so text, case studies, and landing-page updates stay straightforward without breaking layout tokens.'
      },
      {
        q: 'Do you handle responsive mobile design and technical SEO setup?',
        a: 'Yes. Every website build includes mobile-first layout verification, semantic heading hierarchy, canonical tags, sitemap generation, and Open Graph metadata.'
      }
    ],
    caseStudySlugs: [],
    relatedInsightSlugs: ['what-to-consider-before-commissioning-a-web-application']
  },
  {
    slug: 'digital-products',
    icon: Layers3,
    number: '02',
    title: 'Digital products',
    contactType: 'Web Application / SaaS MVP',
    heroTitle: 'Custom web applications, SaaS MVPs, and mobile apps engineered end to end',
    heroSub: 'Full-stack product engineering for SaaS platforms, web applications, and iOS & Android mobile apps. Shipped in weekly working milestones with fixed scope and 100% client code ownership.',
    text: 'Web and mobile applications shaped around the people who use them and the business behind them.',
    deliverables: 'Product framing, UX flows, interface design, full-stack engineering',
    timeline: '4–12 weeks',
    tech: 'React, Node.js, PostgreSQL, Supabase, Flutter',
    tags: ['SaaS & MVP', 'Web apps', 'Mobile apps'],
    whoItsFor: 'Startups building a v1 SaaS MVP, founders turning internal workflows into customer-facing software, and teams modernizing legacy web or mobile products.',
    challenge: 'Product teams often struggle with fragmented handoffs between UI design and backend engineering. Early-stage apps end up with tangled state management, weak tenant boundaries, and technical debt that forces a costly rewrite soon after launch.',
    approach: 'We engineer web and mobile products from user-journey framing through full-stack production code. Design and engineering work side by side with clean API contracts, relational schemas, secure authentication, and weekly staging demos.',
    problemsSolved: [
      'Over-scoped MVP roadmaps that delay launch for months without validating core user value',
      'Disconnected design mockups that break down when wired to real backend states and edge cases',
      'Spreadsheet-heavy operational workflows that need a custom multi-user web application',
      'Mobile products requiring reliable offline handling, media pipelines, or store deployment'
    ],
    process: [
      'Rapid product framing around one primary end-to-end user workflow and milestone plan',
      'Relational data modeling, authentication setup, and UI system implementation',
      'Weekly working builds in staging so you review real software before approving the next sprint',
      'Production deployment, error monitoring, and full repository + infrastructure handover'
    ],
    deliverableList: [
      'Product framing, user journey mapping, and core workflow specifications',
      'Full-stack web application and SaaS MVP development (React, Node.js, PostgreSQL / Supabase)',
      'Cross-platform mobile application engineering (Flutter for Android & iOS)',
      'Secure authentication, session handling, and role-based permissions',
      'Payment integration, API webhooks, and telemetry instrumentation',
      'Automated testing, continuous deployment, and app store release support'
    ],
    faqs: [
      {
        q: 'What should be included in a first SaaS MVP release?',
        a: 'Focus on the single end-to-end workflow that delivers core value for your primary user—backed by clean authentication, workspace isolation, and billing if needed—while deferring secondary admin tools until real users validate demand.'
      },
      {
        q: 'Do you build both web applications and mobile apps?',
        a: 'Yes. We engineer full-stack React/Node.js web applications as well as mobile applications using Flutter (as shipped on Google Play for Modern Classes Patna and built for Racer’s Vault).'
      },
      {
        q: 'Who owns the code, database, and design files after launch?',
        a: 'You retain 100% ownership of the Git repository, Figma files, cloud accounts, and production assets with no ongoing licensing or agency lock-in.'
      }
    ],
    caseStudySlugs: ['payper-ai', 'racers-vault', 'modern-classes'],
    relatedInsightSlugs: [
      'saas-mvp-what-to-build-first',
      'what-to-consider-before-commissioning-a-web-application'
    ]
  },
  {
    slug: 'systems',
    icon: Zap,
    number: '03',
    title: 'Systems & scale',
    contactType: 'Systems & Custom Infrastructure',
    heroTitle: 'Custom backend engineering, APIs, and automation architecture',
    heroSub: 'High-throughput backend services, API integrations, distributed event loops, and database architecture designed for predictable latency, data integrity, and operational reliability.',
    text: 'The quiet, dependable infrastructure that connects teams, tools and ambitious ideas.',
    deliverables: 'Technical direction, automation, APIs, platform foundations',
    timeline: '4–10 weeks',
    tech: 'Node.js, TypeScript, Redis, PostgreSQL, REST & Webhook APIs',
    tags: ['Backend & APIs', 'Automation', 'Systems architecture'],
    whoItsFor: 'Engineering-led businesses outgrowing brittle no-code zaps, monolithic bottlenecks, or unreliable third-party integrations.',
    challenge: 'As transaction volume and concurrent users grow, ad-hoc background scripts and uncoordinated queues cause latency spikes, duplicate webhook side effects, database lockups, and silent state desynchronization.',
    approach: 'We design resilient, event-driven backend systems with explicit state boundaries. From sharded Node.js event loops and Redis state layers to idempotent webhook processors and row-level database security, our systems stay predictable under load.',
    problemsSolved: [
      'Brittle automation scripts and webhooks that drop events or duplicate writes on retries',
      'Database bottlenecks, slow queries, and missing tenant-level access boundaries',
      'High-concurrency interactive platforms requiring sub-second state synchronization',
      'Disconnected internal tools or legacy APIs that need a unified, reliable integration layer'
    ],
    process: [
      'Architecture audit of bottlenecks, failure modes, and data-consistency requirements',
      'Schema, queue, and API contract design with idempotency and rate-limit safeguards',
      'Incremental backend implementation verified with automated unit and integration tests',
      'Observability, runbooks, and clean handover to your engineering or operations team'
    ],
    deliverableList: [
      'Systems architecture, relational data modeling, and bounded service design',
      'Custom REST/webhook APIs and third-party system integrations',
      'Redis caching layers, distributed locking, and sharded event-loop processing',
      'Database schema optimization, migrations, and row-level security policies',
      'Background job runners, retry policies, and failure-compensation workflows',
      'Automated test coverage, telemetry, and production deployment hardening'
    ],
    faqs: [
      {
        q: 'When should a business invest in custom backend infrastructure instead of off-the-shelf automation?',
        a: 'Off-the-shelf connectors work well for low-volume admin tasks, but custom backend engineering becomes essential when you need strict data consistency, low latency, custom rate limiting, or complex state machines across APIs.'
      },
      {
        q: 'Can you integrate with our existing database, ERP, or third-party APIs?',
        a: 'Yes. We design clean API adapters, idempotent webhook consumers, and data-sync pipelines that connect cleanly to your existing relational databases and external services.'
      },
      {
        q: 'How do you verify backend reliability before production release?',
        a: 'We pair architectural changes with automated unit and integration tests covering failure paths, invalid inputs, rate limits, and concurrency edge cases.'
      }
    ],
    caseStudySlugs: ['aurix', 'payper-ai'],
    relatedInsightSlugs: [
      'custom-software-vs-off-the-shelf',
      'saas-mvp-what-to-build-first'
    ]
  }
]

export const work = [
  {
    slug: 'payper-ai',
    label: 'Web Application',
    title: 'PayperAI',
    subtitle: 'Receivables intelligence and automated cash flow operating system',
    type: 'Receivables AI · SaaS & Fintech',
    tagline: 'Eliminate overdue receivables with predictive default risk scoring and automated recovery',
    badge: 'Live in Production',
    liveUrl: 'http://localhost:5174/',
    timeline: 'Q1 2026',
    client: 'Fintech & B2B SaaS',
    role: 'Product Strategy · Design System · Full-Stack React Architecture',
    className: 'work-payper',
    demoType: 'web-app',
    metrics: [
      { label: 'Payment Recovery', val: '94.2%', note: 'Automated on-time resolution' },
      { label: 'DSO Reduction', val: '-28%', note: 'Average days sales outstanding' },
      { label: 'Ledger Automation', val: '100%', note: 'Zero manual reconciliation' },
      { label: 'Risk Accuracy', val: '98.5%', note: 'Predictive default heuristics' }
    ],
    description: 'Receivables intelligence and automated invoice tracking that helps businesses eliminate overdue payments and optimize cash flow.',
    problem: 'Growing businesses lose control over unpaid invoices, manual follow-ups, and sudden cash-flow dips. Overdue accounts often linger 45+ days due to fragmented spreadsheets, manual email reminders, and missing bank reconciliation.',
    approach: 'We architected a unified receivables operating cockpit that continuously ingests invoices, calculates risk scores, triggers graduated automated escalations, and syncs payments in real time.',
    screens: [
      'Receivables intelligence dashboard',
      'Automated overdue ledger',
      'Cash flow & payment reconciliation',
      'Debtor risk telemetry matrix'
    ],
    stack: 'React 19 · Node.js · Supabase · Invoicing Engine · Lenis',
    liveScreenshot: '/projects/payper-ai-live.png',
    serviceSlug: 'digital-products',
    serviceLabel: 'Web & Mobile Product Engineering',
    relatedInsightSlugs: ['saas-mvp-what-to-build-first', 'custom-software-vs-off-the-shelf']
  },
  {
    slug: 'racers-vault',
    label: 'Mobile Application',
    title: "Racer's Vault",
    subtitle: 'The real-world supercar spotting platform & collectible digital garage',
    type: 'Mobile Experience · AI & Automotive',
    tagline: 'Computer vision vehicle recognition, GPS radar & collectible rarity vault',
    badge: 'Live on Mobile',
    timeline: 'Q4 2025 – Present',
    client: 'Automotive & Consumer Social',
    role: 'Mobile UI/UX Design · Flutter Engineering · Multimodal AI Pipeline',
    className: 'work-racers',
    demoType: 'mobile-app',
    image: '/projects/racers-vault/porsche-gt3r-grello.webp',
    metrics: [
      { label: 'Recognition Latency', val: '<780ms', note: 'AI multimodal vehicle ID' },
      { label: 'Rarity Tiers', val: '4 Classes', note: 'Mythic, Legendary, Ultra, Rare' },
      { label: 'Spotting Accuracy', val: '99.1%', note: 'Anti-spoof GPS + EXIF check' },
      { label: 'Community Spots', val: '12,400+', note: 'Supercar spot database' }
    ],
    detailedScreens: [
      {
        id: 'porsche',
        name: 'Porsche 911 GT3 R "Grello"',
        tier: 'Mythic',
        category: 'Track Monsters',
        location: 'Nürburg, Germany',
        xp: '+1,850 XP',
        caption: 'The legendary Manthey Racing "Grello" 911 GT3 R in person. Iconic yellow-green fluorescent livery.',
        src: '/projects/racers-vault/porsche-gt3r-grello.webp'
      },
      {
        id: 'amg',
        name: 'Mercedes-AMG GT 63 Coupe',
        tier: 'Legendary',
        category: 'Supercars',
        location: 'Hamburg, Germany',
        xp: '+950 XP',
        caption: 'New-gen AMG GT Coupe sitting pretty curbside in High-Tech Silver. Twin-turbo V8 coupe.',
        src: '/projects/racers-vault/amg-gt63-coupe.webp'
      },
      {
        id: 'yamaha',
        name: 'Yamaha YZF-R7 Chameleon',
        tier: 'Ultra Rare',
        category: 'Superbikes',
        location: 'Hamburg, Germany',
        xp: '+1,150 XP',
        caption: 'Deep purple chameleon wrap catching the evening light. Track-focused ergonomics and custom aero levers.',
        src: '/projects/racers-vault/yamaha-yzf-r7.webp'
      }
    ],
    description: 'A camera-first mobile app that identifies exotic supercars on the street in real time using multimodal AI, giving automotive enthusiasts a collectible digital garage.',
    problem: 'Car spotters capture rare vehicles but have no unified digital home to verify spots, compete on rarity leaderboards, or catalogue sightings with verified GPS and time telemetry.',
    approach: 'We designed and built a mobile application powered by on-device computer vision and GPS-locked verification. Spotters point their camera to identify vehicles, unlock rarity tiers, and build a collectible profile.',
    screens: [
      'Multimodal vehicle camera scanner',
      'Rarity tier verification matrix',
      'GPS supercar radar map',
      'Spotter XP and collectible garage'
    ],
    stack: 'Flutter · Dart · Gemini Multimodal Vision · Firebase · Mapbox',
    serviceSlug: 'digital-products',
    serviceLabel: 'Web & Mobile Product Engineering',
    relatedInsightSlugs: ['what-to-consider-before-commissioning-a-web-application']
  },
  {
    slug: 'aurix',
    label: 'Discord Platform',
    title: 'Aurix',
    subtitle: 'Event-driven Discord bot platform with real-time economy & interactive combat',
    type: 'Discord Bot · Systems & Gaming',
    tagline: 'High-throughput Discord bot: interactive PvP duels, dynamic wealth curves & raid alerts',
    badge: 'Live in 40+ Communities',
    timeline: 'Q3 2025 – Present',
    client: 'Gaming Communities & Creator Guilds',
    role: 'System Architecture · Node.js Sharding · Interactive UI Engine',
    className: 'work-aurix',
    demoType: 'discord-bot',
    metrics: [
      { label: 'Command Latency', val: '<85ms', note: 'Interactive component response' },
      { label: 'Shard Cluster', val: '16 Shards', note: 'Distributed Redis event loop' },
      { label: 'Daily Interactions', val: '240,000+', note: 'Player transactions & battles' },
      { label: 'Uptime SLA', val: '99.98%', note: 'Zero game state desynchronization' }
    ],
    detailedScreens: [
      {
        id: 'spin',
        cmd: '/spin',
        category: 'ARCADE',
        name: 'Arcade Wheel Progression',
        desc: 'High-speed arcade loops with aura payouts, rank progression, and quick-navigation Discord action rows.',
        src: '/projects/aurix/aurix-spin-complete.webp',
        buttons: [
          { label: 'Rank', style: 'secondary' },
          { label: 'Collection', style: 'secondary' },
          { label: 'Quests', style: 'secondary' }
        ]
      },
      {
        id: 'event',
        cmd: '/event claim',
        category: 'RAIDS',
        name: 'Server-Wide Champion Signal',
        desc: 'Timed cooperative combat broadcast delivering rare crate loot and community participation incentives.',
        src: '/projects/aurix/aurix-champion-signal.webp',
        buttons: [
          { label: 'Claim Loot', style: 'primary' },
          { label: 'Raid Log', style: 'secondary' }
        ]
      },
      {
        id: 'flip',
        cmd: '/flip',
        category: 'SINKS',
        name: 'Currency Sinks & Anti-Inflation',
        desc: 'Capped coin flip mechanics calibrated to dynamically absorb excess server liquidity.',
        src: '/projects/aurix/aurix-arcade-flip.webp',
        buttons: [
          { label: 'Heads', style: 'secondary' },
          { label: 'Tails', style: 'secondary' }
        ]
      },
      {
        id: 'balance',
        cmd: '/vault balance',
        category: 'ECONOMY',
        name: 'Dynamic Vault & Wallet',
        desc: 'Real-time aura balances, passive vault yield calculations, and server liquidity controls.',
        src: '/projects/aurix/aurix-balance.webp',
        buttons: [
          { label: 'Deposit', style: 'secondary' },
          { label: 'Withdraw', style: 'secondary' },
          { label: 'Yield Curve', style: 'secondary' }
        ]
      },
      {
        id: 'duel',
        cmd: '/duel invite',
        category: 'COMBAT',
        name: 'PvP Turn-Based Duel Engine',
        desc: 'Interactive duel invites with environmental hazard modifiers and responsive Discord component buttons.',
        src: '/projects/aurix/aurix-pvp-duel.webp',
        buttons: [
          { label: 'Accept', style: 'success' },
          { label: 'Decline', style: 'danger' },
          { label: 'Cancel', style: 'secondary' }
        ]
      }
    ],
    description: 'An event-driven Discord gaming and server economy platform featuring dynamic wealth balancing, cooperative raids, and interactive embeds.',
    problem: 'Online communities struggle to maintain long-term player engagement and balanced economies with repetitive, static bot commands that offer no tactical or visual depth.',
    approach: 'We built a high-throughput event engine using Discord.js, Redis, and MongoDB. The system features dynamic yield curves, multi-button interactive duel boards, server raid alerts, and algorithmic currency sinks.',
    screens: [
      'Dynamic economy & vault balances',
      'Interactive PvP duel invites',
      'Server-wide champion signal events',
      'Arcade game loops & anti-inflation sinks'
    ],
    stack: 'Discord.js · Node.js · MongoDB · Redis Sharding · EventBus',
    serviceSlug: 'systems',
    serviceLabel: 'Systems & Custom Infrastructure',
    relatedInsightSlugs: ['custom-software-vs-off-the-shelf']
  }
]

export const modernClasses = {
  slug: 'modern-classes',
  label: 'Mobile Application',
  title: 'Modern Classes — a learning app for board & competitive exams',
  displayTitle: 'Modern Classes',
  headlineAccent: 'a learning app for board & competitive exams',
  subtitle: 'A unified mobile learning platform built for Modern Classes coaching institute, delivering live classroom streaming, interactive weekly mock tests, academic doubts desk, and enrolled batch management for 10th/12th boards and state competitive exams.',
  type: 'Mobile Learning · EdTech',
  tagline: 'Live classroom streaming, interactive mock tests & academic doubts desk',
  badge: 'Live on Google Play',
  liveUrl: 'https://play.google.com/store/apps/details?id=com.modernclasses.patna.modern_classes_patna',
  qrCode: '/projects/modern-classes-qr.svg',
  timeline: '2025 – 2026',
  client: 'Modern Classes Coaching Institute',
  role: 'Mobile UI/UX Design · Flutter Engineering · Media & Testing Engine',
  serviceSlug: 'digital-products',
  serviceLabel: 'Web & Mobile Product Engineering',
  relatedInsightSlugs: ['saas-mvp-what-to-build-first'],
  className: 'work-modern',
  demoType: 'mobile-app',
  image: '/modern-classes-logo.webp',
  // 5 Real App Screenshots uploaded from production Android build
  carouselScreens: [
    {
      id: 'home',
      title: 'Academic Center',
      subtitle: 'Resume Learning & Workspaces',
      src: '/projects/modern-classes/screen-1-home.webp',
      alt: 'Modern Classes Student Academic Center and Resume Learning'
    },
    {
      id: 'courses',
      title: 'Courses & Catalog',
      subtitle: 'Board & Competitive Batches',
      src: '/projects/modern-classes/screen-2-courses.webp',
      alt: 'Academic Workspaces and Featured Batches'
    },
    {
      id: 'batches',
      title: 'My Batches',
      subtitle: 'Enrolled Schedules & Notes',
      src: '/projects/modern-classes/screen-3-batches.webp',
      alt: 'My Enrolled Batches and Curriculum Progress'
    },
    {
      id: 'test',
      title: 'Weekly Mock Test',
      subtitle: 'Timed Single-Choice Engine',
      src: '/projects/modern-classes/screen-4-test.webp',
      alt: 'Science Weekly Test with timer and single-choice questions'
    },
    {
      id: 'doubts',
      title: 'Doubts Desk',
      subtitle: 'Academic Inquiries & Review',
      src: '/projects/modern-classes/screen-5-doubts.webp',
      alt: 'Academic Doubts and Inquiries pending review'
    }
  ],
  // Truthful Case Study Narrative
  narrative: {
    problem: 'Coaching institutes struggle to manage remote students through scattered messaging channels. Sending PDFs across chats causes loss of context, manual paper-based tests delay feedback for days, and students have no structured way to submit academic doubts.',
    solution: 'We engineered a dedicated Android application for Modern Classes using Flutter. The app centralizes live classroom broadcasts, an interactive timed test engine, student doubt inquiries, and enrolled batch curriculum management in a clean mobile interface.',
    result: 'Students manage their daily learning routine in one verified app. Weekly mock tests are answered and timed digitally, doubts are logged directly with faculty, and batch schedules are accessible on Android with zero operational friction.'
  },
  // ROLE & STACK BREAKDOWN (Requirement 9)
  roleDetails: [
    {
      title: 'Mobile UI/UX Design',
      desc: 'High-contrast, distraction-free Android interfaces optimized for long study sessions across varying phone viewports.'
    },
    {
      title: 'Flutter & Dart Engineering',
      desc: 'Resilient client architecture featuring offline-first lecture caching, smooth 60fps animations, and responsive interactions.'
    },
    {
      title: 'Low-Latency Media Pipeline',
      desc: 'Adaptive-bitrate video streaming ensuring uninterrupted lecture playback even on constrained 4G mobile networks.'
    },
    {
      title: 'Automated Grading Engine',
      desc: 'Constructed an instant evaluation algorithm scoring complex multiple-choice tests with negative marking precision.'
    }
  ],
  stackItems: [
    { name: 'Flutter & Dart', category: 'Cross-platform Mobile Client' },
    { name: 'Firebase & Cloud Firestore', category: 'Realtime Data & Auth' },
    { name: 'Cloudflare Stream', category: 'Low-Latency Video Pipeline' },
    { name: 'REST APIs & Node.js', category: 'Instant Evaluation Backend' },
    { name: 'Google Play Console', category: 'Production Android Release' }
  ],
  description: 'A unified mobile learning platform built for Modern Classes coaching institute, delivering live classroom streaming, interactive weekly mock tests, academic doubts desk, and enrolled batch management for 10th/12th boards and state competitive exams.',
  problem: 'Traditional coaching institutes face significant drop-off when transitioning students to remote preparation. Fragmented messaging groups for distributing PDFs, manual test grading, and unreliable video links create friction for students and faculty alike.',
  approach: 'We architected and built a dedicated Android learning application for Modern Classes Patna from the ground up. The platform unifies live classroom streaming, a searchable lecture archive, an automated practice mock test engine with instant evaluation and bilingual solutions, structured PDF study material distribution, and a dedicated student doubts desk directly on Google Play.',
  screens: [
    'Live classroom video streaming',
    'Automated practice mock test engine',
    'Bilingual lecture notes vault (Hindi & English)',
    'Integrated student doubts desk',
    'Student telemetry dashboard'
  ],
  stack: 'Android · Flutter · Cloud Video Streaming · Automated Evaluation · REST APIs'
}

export const allProjects = [...work, modernClasses]

export const heroWords = ['Your', 'next', 'big', 'idea', 'deserves', 'better', 'engineering']

export const pageMeta = {
  '/': ['Yorven — Built for what’s next.', 'Yorven is a digital product studio for ambitious ideas.'],
  '/services': ['Engineering Services & Capabilities — Yorven', 'Core engineering disciplines: websites, digital products, and systems.'],
  '/services/websites': ['Website Design & Front-End Engineering — Yorven', 'Fast, expressive sites and design systems with React and Vite.'],
  '/services/digital-products': ['Web & Mobile Application Engineering — Yorven', 'Full-stack engineering for web applications, SaaS platforms, and mobile apps.'],
  '/services/systems': ['Systems Architecture & Infrastructure — Yorven', 'Quiet, dependable infrastructure, event engines, and automated workflows.'],
  '/work': ['Featured Products & Platforms — Yorven', 'Featured products and platforms engineered by Yorven.'],
  '/work/modern-classes': ['Modern Classes Patna Case Study — Yorven', 'A learning app for Modern Classes Patna: live classes, mock tests, and bilingual notes.'],
  '/about': ['About — Yorven', 'Yorven is an independent digital product studio.'],
  '/contact': ['Contact — Yorven', 'Start a thoughtful conversation about your next digital product.'],
  '/privacy': ['Privacy Policy — Yorven', 'Privacy practices and data governance for Yorven digital product studio.'],
  '/terms': ['Terms of Service — Yorven', 'Terms and conditions governing the use of Yorven website and development services.'],
  '/cookies': ['Cookie Policy — Yorven', 'Information on cookies and storage technologies used on yorven.in.']
}
