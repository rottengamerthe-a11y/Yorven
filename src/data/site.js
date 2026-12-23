import { Code2, Layers3, Zap } from 'lucide-react'

export const services = [
  {
    slug: 'websites',
    icon: Code2,
    number: '01',
    title: 'Websites',
    contactType: 'Website / Marketing Platform',
    heroTitle: 'Custom Product Website Development & Design Agency',
    heroSub: 'High-performance marketing websites, SaaS launch sites, and accessible React + Vite design systems engineered for sub-second UX, prerendered technical SEO, and 100% client code ownership.',
    text: 'Fast, expressive sites that make a sharp first impression and turn attention into momentum.',
    deliverables: 'Strategy, content structure, design system, responsive build',
    timeline: '2–6 weeks',
    tech: 'React, Vite, prerendered HTML, modern CSS',
    tags: ['Product website agency', 'React & Vite', 'Technical SEO'],
    whoItsFor: 'Startups, SaaS companies, and B2B teams outgrowing Wix, Webflow, or WordPress templates and needing a custom-engineered product website.',
    challenge: 'DIY website makers and bloated WordPress templates ship heavy third-party scripts, suffer from mobile layout shifts, lock you into recurring platform fees, and make custom interactive product showcases difficult to maintain.',
    approach: 'We design and engineer custom product websites together in React and Vite with static route prerendering, semantic HTML, responsive layout tokens, and clean source repositories your team owns outright.',
    problemsSolved: [
      'Slow template builds with heavy scripts and layout shifts on mobile devices',
      'Client-only single-page sites where key product messaging is missing from initial HTML',
      'Inconsistent typography, spacing, and UI components across product and marketing pages',
      'Monthly website-builder lock-in that makes custom components or technical SEO harder'
    ],
    process: [
      'Information architecture & conversion copy hierarchy mapped to buyer questions',
      'Custom design system tokens, responsive layouts, and interactive product demos',
      'Semantic React & Vite implementation with prerendered HTML, canonicals, and schema',
      'Cross-device QA, reduced-motion verification, and full Git repository handover'
    ],
    deliverableList: [
      'Information architecture, sitemap, and conversion-focused page structure',
      'Custom responsive design system and typography tokens',
      'Semantic, accessible React components with clean code structure',
      'Prerendered HTML output, canonical metadata, and structured data setup',
      'Asset, font, and media optimization for sub-second loading UX',
      'Interactive motion and scroll animations with reduced-motion support'
    ],
    comparison: {
      eyebrow: 'Why Custom Engineered',
      heading: 'Custom React & Vite Website vs. DIY Website Makers',
      columns: ['Dimension', 'Custom Engineered Website (Yorven)', 'DIY Website Makers (Wix / Webflow / WordPress Templates)'],
      rows: [
        ['Performance & Payload', 'Lean React + Vite bundle with prerendered HTML and zero unused plugins', 'Heavy theme scripts, plugin bloat, and recurring layout-shift risks'],
        ['Code & Platform Ownership', '100% yours in Git—host anywhere with zero per-site builder lock-in', 'Tied to proprietary SaaS hosting, export limits, or fragile template updates'],
        ['Technical SEO & Schema', 'Full control over canonicals, JSON-LD, sitemap.xml, and clean URLs', 'Constrained by template rules, plugin conflicts, or rigid URL routing'],
        ['Custom Product Showcases', 'Tailored interactive calculators, live UI previews, and custom motion', 'Limited to generic embed widgets or brittle third-party scripts']
      ]
    },
    faqs: [
      {
        q: 'How is a custom website different from Wix, Webflow, or a WordPress template?',
        a: 'DIY website makers bundle heavy scripts, recurring platform lock-in, and rigid layout constraints. We engineer a tailored React and Vite codebase with prerendered HTML, custom interactive components, and 100% repository ownership.'
      },
      {
        q: 'How much does a custom product website cost and how long does it take?',
        a: 'Focused marketing websites and redesigns start at $500 and typically ship in 2 to 6 weeks depending on page count and custom interactions. Every engagement begins with a fixed-scope written proposal and weekly working demos.'
      },
      {
        q: 'Will search engines and AI crawlers read our site without relying on client JavaScript?',
        a: 'Yes. Every public route is statically prerendered to full HTML at build time with self-referencing canonicals, Open Graph tags, JSON-LD structured data, and an automated XML sitemap.'
      },
      {
        q: 'Can our team update copy, case studies, or articles after launch?',
        a: 'Yes. We separate page content into clean, documented data modules so updating copy, adding case studies, or publishing Insights articles is straightforward without breaking layout tokens.'
      },
      {
        q: 'Who owns the source code, designs, and hosting accounts?',
        a: 'You own 100% of the Git repository, Figma design assets, and cloud hosting accounts upon delivery—with zero ongoing licensing fees or vendor lock-in.'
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
    specialistLinks: [
      { slug: 'saas-development', title: 'SaaS Development', summary: 'Multi-tenant SaaS MVPs, auth/RBAC, billing webhooks, and React + PostgreSQL architecture.' },
      { slug: 'mobile-app-development', title: 'Mobile App Development', summary: 'Cross-platform Flutter apps for Android and iOS with Google Play & App Store delivery.' },
      { slug: 'custom-crm-development', title: 'Custom CRM Development', summary: 'Tailored internal operations portals, receivables dashboards, and ERP/webhook integrations.' }
    ],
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
    specialistLinks: [
      { slug: 'ai-automation-systems', title: 'AI Automation Systems', summary: 'LLM & multimodal vision pipelines, Redis event loops, and deterministic backend orchestration.' },
      { slug: 'custom-crm-development', title: 'Custom CRM Development', summary: 'Bespoke CRM pipelines, automated invoicing workflows, and third-party API synchronization.' }
    ],
    relatedInsightSlugs: [
      'custom-software-vs-off-the-shelf',
      'saas-mvp-what-to-build-first'
    ]
  }
]

export const specialistServices = [
  {
    slug: 'saas-development',
    icon: Layers3,
    number: '04',
    title: 'SaaS Development',
    contactType: 'Web Application / SaaS MVP',
    heroTitle: 'SaaS MVP & Custom Web Application Development',
    heroSub: 'We partner with founders and B2B teams to architect and ship production SaaS MVPs and custom web applications—with multi-tenant data isolation, weekly working demos, fixed scope, and 100% client code ownership.',
    text: 'Production-grade SaaS MVPs and multi-tenant web applications engineered for speed to market and clean scaling.',
    deliverables: 'MVP scoping, multi-tenant architecture, full-stack React + PostgreSQL build',
    timeline: '4–8 weeks',
    tech: 'React, Node.js, Supabase, PostgreSQL, REST & Webhooks',
    tags: ['SaaS development agency', 'SaaS MVP', 'Web application engineering'],
    whoItsFor: 'SaaS founders launching a first commercial release and B2B teams replacing spreadsheets with a multi-tenant web application.',
    challenge: 'Founders often get trapped between fragile no-code prototypes that break when real customers arrive and traditional retainer agencies that bill monthly without shipping usable software.',
    approach: 'We scope one core end-to-end workflow first and engineer it on a clean modular monolith—React, Node.js, and PostgreSQL/Supabase with row-level tenant isolation, idempotent billing webhooks, and weekly staging demos.',
    problemsSolved: [
      'Over-scoped MVP roadmaps that burn budget before real users test the core workflow',
      'Multi-tenant security gaps where workspace boundaries and role-based access are bolted on late',
      'Fragile no-code SaaS prototypes that hit performance or integration ceilings after launch',
      'Opaque agency retainers with unpredictable invoices and static slide-deck status updates'
    ],
    process: [
      'Scope framing around your single primary workflow, data model, and fixed-price milestones',
      'Core workspace architecture: authentication, RBAC, PostgreSQL schema, and staging URL',
      'Weekly working builds delivering UI flows, API endpoints, and billing/webhook integration',
      'Hardening, error logging, and 100% Git repository + cloud account handover'
    ],
    deliverableList: [
      'Multi-tenant database schema with row-level security (PostgreSQL / Supabase)',
      'Authentication, role-based access control (RBAC), and workspace management',
      'Idempotent subscription billing and webhook handlers',
      'Full-stack React front-end paired with Node.js APIs and background jobs',
      'Automated test coverage and continuous preview deployments',
      'Full source code, Figma design system, and infrastructure ownership'
    ],
    comparison: {
      eyebrow: 'Delivery Comparison',
      heading: 'Custom SaaS MVP vs. No-Code Tools vs. Traditional Retainer Agencies',
      columns: ['Dimension', 'Custom SaaS MVP (Yorven)', 'No-Code Tools', 'Traditional Retainer Agencies'],
      rows: [
        ['Code & IP Ownership', '100% yours in Git with zero platform lock-in', 'Tied to proprietary visual builder runtime', 'Often delayed or coupled to agency workflows'],
        ['Pricing & Scope', 'Fixed scope and fixed milestone pricing agreed upfront', 'Low initial cost; scales poorly with complex logic', 'Open-ended hourly billing and shifting estimates'],
        ['Architecture & Scale', 'Relational PostgreSQL/Supabase, clean APIs, background jobs', 'Hits ceiling on custom queries, RBAC, and heavy jobs', 'Slow handoffs between separate design and dev teams'],
        ['Visibility', 'Working staging build reviewed every week', 'Fast mockups, brittle production edge cases', 'Monthly status decks with late integration surprises']
      ]
    },
    faqs: [
      {
        q: 'How long does it take to build and launch a SaaS MVP?',
        a: 'A focused SaaS MVP scoped around one core end-to-end workflow typically launches in 4 to 8 weeks, shipped in weekly milestone builds you can test in staging. Exact timelines are locked in a written proposal before code begins.'
      },
      {
        q: 'What does a custom SaaS MVP cost?',
        a: 'Every project receives a fixed-price USD proposal broken down by milestone before work starts, with zero surprise hourly billing. Pricing depends on workflow complexity, third-party integrations, and UI scope.'
      },
      {
        q: 'Which tech stack do you use for SaaS applications?',
        a: 'We build primarily with React, Node.js, and PostgreSQL/Supabase—proven technologies that ship quickly, enforce strict relational tenant isolation, and are straightforward for any future engineering hire to maintain.'
      },
      {
        q: 'Do we own 100% of the SaaS codebase and intellectual property?',
        a: 'Yes. All Git repositories, database schemas, Figma files, and cloud accounts belong 100% to your company upon delivery, with zero licensing fees or lock-in.'
      },
      {
        q: 'Can our SaaS scale beyond the initial MVP without a rewrite?',
        a: 'Yes. Because we design clean tenant boundaries, relational schemas, and idempotent webhooks from week one—as demonstrated in PayperAI—you iterate on the same foundation rather than throwing the v1 build away.'
      }
    ],
    caseStudySlugs: ['payper-ai', 'modern-classes'],
    relatedInsightSlugs: [
      'saas-mvp-what-to-build-first',
      'what-to-consider-before-commissioning-a-web-application'
    ]
  },
  {
    slug: 'mobile-app-development',
    icon: Layers3,
    number: '05',
    title: 'Mobile App Development',
    contactType: 'Mobile Application (iOS & Android)',
    heroTitle: 'Cross-Platform Mobile App Development (Android & iOS)',
    heroSub: 'We design and engineer cross-platform Flutter mobile applications for Android and iOS—delivering responsive native-feel UI, camera and vision workflows, offline-first sync, and Google Play & App Store release support.',
    text: 'Single-codebase Flutter mobile apps built for smooth frame rates, real-world hardware workflows, and store readiness.',
    deliverables: 'Mobile UX/UI, Flutter engineering, API backend, store release pipeline',
    timeline: '4–10 weeks',
    tech: 'Flutter, Dart, Firebase / Supabase, Gemini Vision, Mapbox',
    tags: ['Mobile app development agency', 'Flutter app agency', 'Android & iOS'],
    whoItsFor: 'Startups, consumer brands, and education or field teams launching a production Android and iOS application without funding two separate native codebases.',
    challenge: 'Maintaining separate Swift and Kotlin teams doubles engineering overhead, while wrapped webviews feel sluggish on mid-range phones and struggle with camera, GPS, and offline workflows.',
    approach: 'We engineer cross-platform mobile apps in Flutter from a single clean Dart codebase—pairing responsive layouts and real device hardware access (camera, GPS, notifications) with dependable cloud backends and store submission.',
    problemsSolved: [
      'Double cost and feature drift from maintaining separate iOS and Android codebases',
      'Lagging scroll performance and broken navigation in wrapped HTML/webview shells',
      'Unreliable video streaming, test timing, or media uploads on variable mobile networks',
      'App store review rejections caused by missing permissions, privacy disclosures, or crash edge cases'
    ],
    process: [
      'Mobile user flows, screen hierarchy, and offline/hardware requirements mapping',
      'Interactive Flutter UI build tested weekly on real Android & iOS builds',
      'Backend API integration, push notifications, media/camera pipelines, and auth',
      'Store assets, signing configuration, and Google Play / App Store release support'
    ],
    deliverableList: [
      'Flutter single-codebase mobile application targeting Android and iOS',
      'Offline-first local caching, state persistence, and background sync',
      'Camera, multimodal AI vision, GPS telemetry, and map integrations',
      'Push notifications, deep linking, and role-based user accounts',
      'Signed release builds and Google Play / App Store submission pipeline',
      'Full Git repository, Figma mobile design system, and store-account ownership'
    ],
    comparison: {
      eyebrow: 'Architecture Comparison',
      heading: 'Flutter Cross-Platform vs. Dual Native Teams vs. Wrapped Webviews',
      columns: ['Dimension', 'Flutter Cross-Platform (Yorven)', 'Dual Native Teams (Swift + Kotlin)', 'Wrapped Webviews'],
      rows: [
        ['Codebase & Maintenance', 'Single Dart codebase compiled natively for Android & iOS', 'Two separate codebases, two teams, higher parity bugs', 'Web wrapper with frequent native bridge workarounds'],
        ['UI Performance', 'Compiled Skia/Impeller rendering with smooth 60fps+ motion', 'Native performance at double engineering cost', 'DOM/CSS bottlenecks on lower-end mobile devices'],
        ['Hardware & Offline Access', 'Clean native plugins for camera, GPS, EXIF, and local storage', 'Full native access per platform', 'Limited or brittle bridge plugins for hardware sensors'],
        ['Time to Launch', 'Ships both platforms in 4–10 weeks under one fixed scope', 'Longest timeline and highest coordination overhead', 'Fast initial wrap, high polish and store-review friction']
      ]
    },
    faqs: [
      {
        q: 'Why does Yorven build mobile apps with Flutter?',
        a: 'Flutter lets us ship compiled, smooth interfaces for both Android and iOS from one codebase—cutting engineering duplication while still supporting native camera, GPS, and offline storage features, as shipped in Modern Classes and Racer’s Vault.'
      },
      {
        q: 'Have you shipped production mobile apps to app stores?',
        a: 'Yes. Modern Classes Patna is live on Google Play—built end to end with live classes, automated mock tests, bilingual notes, and a doubts desk—and Racer’s Vault pairs Flutter with Gemini multimodal vision and Mapbox.'
      },
      {
        q: 'Can our mobile app work offline or on unstable mobile connections?',
        a: 'Yes. We design local state caching, graceful retry queues, and lightweight media payloads so core screens remain responsive when connectivity drops.'
      },
      {
        q: 'Do you handle Google Play and Apple App Store publishing?',
        a: 'Yes. We prepare signed release builds, store metadata checklists, privacy compliance views, and guide submission under your own developer accounts.'
      },
      {
        q: 'How do weekly demos work for mobile app projects?',
        a: 'Every week you receive testable builds alongside a clear milestone review so you can tap through real screens on your phone before approving the next sprint.'
      }
    ],
    caseStudySlugs: ['modern-classes', 'racers-vault'],
    relatedInsightSlugs: [
      'saas-mvp-what-to-build-first',
      'what-to-consider-before-commissioning-a-web-application'
    ]
  },
  {
    slug: 'custom-crm-development',
    icon: Layers3,
    number: '06',
    title: 'Custom CRM Development',
    contactType: 'Web Application / SaaS MVP',
    heroTitle: 'Custom CRM & Internal Operations Portal Development',
    heroSub: 'We engineer bespoke CRM systems, receivables dashboards, and internal operations portals tailored to your exact business workflows—with role-based permissions, ERP/WhatsApp/webhook sync, and zero per-seat SaaS fees.',
    text: 'Internal operations portals and custom CRMs designed around how your team actually sells, bills, and delivers.',
    deliverables: 'Workflow mapping, role-based dashboards, invoicing/CRM engine, API sync',
    timeline: '4–10 weeks',
    tech: 'React, Node.js, PostgreSQL, Supabase, REST & Webhook APIs',
    tags: ['Custom CRM development', 'Operations portals', 'Internal tools'],
    whoItsFor: 'Growing B2B, service, and finance-heavy teams stuck reconciling spreadsheets alongside rigid commercial CRMs that charge per user seat.',
    challenge: 'Off-the-shelf CRMs force your team into generic deal stages while your real operations—custom approvals, receivables tracking, client portals, and multi-channel follow-ups—spill back into disconnected spreadsheets.',
    approach: 'We model your exact operational pipeline in a relational database and build a fast React + Node.js cockpit with role-based dashboards, automated escalations, and direct API/webhook sync to your existing tools.',
    problemsSolved: [
      'Rising per-seat SaaS bills as operations, finance, and support staff need portal access',
      'Manual CSV exports between CRM pipelines, invoicing ledgers, and fulfilment trackers',
      'Fragile spreadsheet tracking for overdue accounts, approvals, and client onboarding',
      'Generic SaaS fields that cannot enforce domain-specific validation or audit trails'
    ],
    process: [
      'Audit of existing spreadsheets, CRM stages, approval rules, and external APIs',
      'Relational data modeling and role-based access matrix (admins, ops, finance, clients)',
      'Weekly milestone builds wiring dashboards, automated workflows, and webhook sync',
      'Data migration assistance, team onboarding, and full source-code handover'
    ],
    deliverableList: [
      'Custom pipeline views, client records, and role-based internal dashboards',
      'Automated invoicing, receivables tracking, and graduated follow-up workflows',
      'Third-party ERP, accounting, email, WhatsApp, and webhook integrations',
      'Audit logs, row-level permissions, and CSV/report exports',
      'Clean relational PostgreSQL schema with zero per-seat licensing tax',
      'Full Git repository and cloud infrastructure ownership'
    ],
    comparison: {
      eyebrow: 'Build vs. Buy',
      heading: 'Custom CRM Built Around Your Workflow vs. Off-the-Shelf HubSpot / Salesforce',
      columns: ['Dimension', 'Custom CRM Built Around Your Workflow (Yorven)', 'Off-the-Shelf HubSpot / Salesforce'],
      rows: [
        ['Seat & Tier Costs', 'Zero per-seat SaaS tax—add operators and client portals freely', 'Escalating per-seat fees and gated workflow add-ons'],
        ['Workflow Fit', 'Built around your exact approvals, receivables, and fulfilment rules', 'Forces team into generic objects or costly admin consultants'],
        ['Data & Integrations', 'Direct PostgreSQL queries and custom ERP/WhatsApp/webhook sync', 'Connector limits, API rate caps, and sync workarounds'],
        ['Long-Term Control', '100% code and schema ownership with zero vendor lock-in', 'Subject to vendor pricing hikes and UI/plan changes']
      ]
    },
    faqs: [
      {
        q: 'When does building a custom CRM make more sense than buying HubSpot or Salesforce?',
        a: 'If standard contact and deal tracking fits your workflow, buying off-the-shelf is faster. Building custom makes sense when per-seat costs climb, your core process spans approvals or receivables (like PayperAI), or your team relies on spreadsheet workarounds.'
      },
      {
        q: 'Can a custom internal portal integrate with our existing accounting, ERP, or WhatsApp workflows?',
        a: 'Yes. We design clean REST APIs and idempotent webhook pipelines so your custom portal syncs invoices, customer updates, and notifications reliably with your existing stack.'
      },
      {
        q: 'Can we give different permissions to sales, finance, and operations teams?',
        a: 'Yes. We implement role-based access control and database-level row permissions so each department only views and modifies the records relevant to its role.'
      },
      {
        q: 'How do we migrate data out of our current spreadsheets or legacy CRM?',
        a: 'We map your existing CSV exports and legacy tables into a clean PostgreSQL schema during early milestones, validating records before switching teams over.'
      },
      {
        q: 'Do we pay recurring user-seat fees for the custom CRM?',
        a: 'No. Once built and handed over, you own the software outright and only pay standard cloud hosting costs—no per-user licensing fees.'
      }
    ],
    caseStudySlugs: ['payper-ai'],
    relatedInsightSlugs: [
      'custom-software-vs-off-the-shelf',
      'what-to-consider-before-commissioning-a-web-application'
    ]
  },
  {
    slug: 'ai-automation-systems',
    icon: Zap,
    number: '07',
    title: 'AI Automation Systems',
    contactType: 'Systems & Custom Infrastructure',
    heroTitle: 'AI Automation Systems & Custom Backend Engineering',
    heroSub: 'We engineer production AI workflows, multimodal computer-vision pipelines, structured extraction engines, and event-driven Redis backends—built with deterministic guardrails, idempotent webhooks, and predictable latency.',
    text: 'Production AI workflows and resilient event-driven backends engineered with deterministic fallbacks and clean observability.',
    deliverables: 'AI & vision pipelines, Redis event loops, API orchestration, guardrails',
    timeline: '4–10 weeks',
    tech: 'Node.js, TypeScript, Gemini Vision, Redis, PostgreSQL / MongoDB',
    tags: ['AI system development', 'AI workflow automation', 'Backend engineering'],
    whoItsFor: 'Businesses and product teams moving AI features and operational automation beyond fragile no-code prototypes into reliable production software.',
    challenge: 'Chained Zapier/no-code automations and unguarded LLM calls fail silently on malformed inputs, hit rate limits under concurrent load, duplicate webhook actions, and lack deterministic validation.',
    approach: 'We treat AI as one component inside a deterministic backend: strict schema validation, Redis-backed queues and distributed locks, idempotent webhook consumers, and measurable latency targets.',
    problemsSolved: [
      'Fragile multi-step Zapier or no-code AI chains that break silently or duplicate runs',
      'Unstructured LLM or vision outputs corrupting downstream database tables',
      'Concurrency bottlenecks and latency spikes in real-time interactive platforms',
      'Missing fallback paths, rate limiting, and audit logs for automated business actions'
    ],
    process: [
      'Workflow audit: map inputs, structured schemas, failure modes, and latency budgets',
      'Backend & queue architecture with Redis state locking and idempotent webhooks',
      'AI/vision pipeline integration with strict output validation and fallback states',
      'Automated test coverage, telemetry, and production deployment hardening'
    ],
    deliverableList: [
      'LLM and multimodal computer-vision pipelines with structured schema validation',
      'Automated risk scoring, document extraction, and escalation state machines',
      'Distributed Redis queues, sharded event loops, and atomic state locks',
      'Idempotent REST/webhook orchestration with retry and dead-letter handling',
      'Database index tuning, rate limiting, and row-level security policies',
      'Automated unit/integration tests and clean repository handover'
    ],
    comparison: {
      eyebrow: 'Reliability Comparison',
      heading: 'Custom Production AI Systems vs. Fragile Zapier / No-Code Chains',
      columns: ['Dimension', 'Custom Production AI Systems (Yorven)', 'Fragile Zapier / No-Code Chains'],
      rows: [
        ['Error Handling & Retries', 'Idempotent webhooks, typed schemas, and deterministic fallbacks', 'Silent step failures, partial runs, and duplicate writes'],
        ['Latency & Throughput', 'Redis-backed event loops engineered for low-latency scale', 'Task-queue delays and strict per-minute platform caps'],
        ['Data Security & Control', 'Runs in your cloud accounts with strict access policies', 'Payloads pass through third-party automation SaaS hops'],
        ['Unit Economics at Scale', 'Predictable compute + direct model API costs', 'Steep per-task automation pricing as volume grows']
      ]
    },
    faqs: [
      {
        q: 'What AI and backend systems has Yorven actually shipped?',
        a: 'We built PayperAI’s receivables risk scoring and automated escalation engine, Racer’s Vault’s multimodal Gemini computer-vision vehicle scanner with GPS/EXIF checks, and Aurix’s 16-shard Redis event-loop backend.'
      },
      {
        q: 'How do you prevent AI outputs from breaking our database or customer workflows?',
        a: 'We wrap model calls in strict schema validation, server-side business rules, and deterministic fallback paths so unparsed or low-confidence outputs never trigger corrupt writes.'
      },
      {
        q: 'When should we replace Zapier or Make workflows with custom backend engineering?',
        a: 'Replace no-code chains when task volume drives up costs, silent webhook drops create manual cleanup, or you need low-latency state synchronization across APIs and databases.'
      },
      {
        q: 'Can you integrate AI automation into our existing Node.js, PostgreSQL, or SaaS stack?',
        a: 'Yes. We design modular backend services and REST/webhook adapters that connect directly to your existing relational databases and third-party APIs.'
      },
      {
        q: 'How do you test and verify backend automation before launch?',
        a: 'We write automated tests covering happy paths, invalid inputs, rate limits, and retry/failure states before deploying to production.'
      }
    ],
    caseStudySlugs: ['payper-ai', 'racers-vault', 'aurix'],
    relatedInsightSlugs: [
      'custom-software-vs-off-the-shelf',
      'saas-mvp-what-to-build-first'
    ]
  }
]

export const allServices = [...services, ...specialistServices]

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
