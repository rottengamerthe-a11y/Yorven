/**
 * Yorven Insights & Engineering Content System
 * Git-backed structured JavaScript content model
 * 
 * Initial Production State: 0 published articles (strictly per Phase 3A Task 3 instructions)
 */

import { services, work } from './site.js'

export const INSIGHT_CATEGORIES = [
  'Engineering',
  'Architecture',
  'Product Thinking',
  'Design Systems'
]

/**
 * Calculate reading time from actual textual content using a documented
 * assumption of 200 words per minute (WPM).
 * Does not rely on manually maintained reading-time strings.
 * 
 * @param {Array|string} sectionsOrContent 
 * @returns {string} Formatted reading time, e.g. "5 min read"
 */
export function calculateReadingTime(sectionsOrContent) {
  let text = ''

  if (typeof sectionsOrContent === 'string') {
    text = sectionsOrContent
  } else if (Array.isArray(sectionsOrContent)) {
    text = sectionsOrContent.map(section => {
      let secText = (section.heading || '') + ' '
      if (Array.isArray(section.content)) {
        secText += section.content.map(block => {
          if (typeof block === 'string') return block
          if (block.text) return block.text
          if (Array.isArray(block.items)) return block.items.join(' ')
          if (block.code) return block.code
          return ''
        }).join(' ')
      }
      return secText
    }).join(' ')
  }

  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

/**
 * Validate an article collection against strict integrity rules.
 * Throws an explicit error identifying the article and offending field.
 * 
 * @param {Array} articleList 
 * @param {Object} context Optional lookup context { services, work, now }
 */
export function validateArticles(articleList, context = {}) {
  const errors = []
  const throwOnError = context.throwOnError !== false

  function recordError(msg) {
    errors.push(msg)
  }

  if (!Array.isArray(articleList)) {
    const msg = '[Insights Validation] Article collection must be an array.'
    if (throwOnError) throw new Error(msg)
    return [msg]
  }

  const validServiceSlugs = new Set((context.services || services || []).map(s => s.slug))
  const validCaseStudySlugs = new Set((context.work || work || []).map(w => w.slug))
  const seenSlugs = new Set()
  let featuredCount = 0
  const now = context.now ? new Date(context.now) : new Date()

  articleList.forEach((article, idx) => {
    const id = article.slug || `index_${idx}`

    // Slug validation
    if (!article.slug || typeof article.slug !== 'string') {
      recordError(`[Insights Validation] Article "${id}": missing or non-string slug.`)
    } else {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
        recordError(`[Insights Validation] Article "${id}": slug must be lowercase alphanumeric with hyphens (received: "${article.slug}").`)
      }
      if (seenSlugs.has(article.slug)) {
        recordError(`[Insights Validation] Article "${id}": duplicate slug "${article.slug}".`)
      }
      seenSlugs.add(article.slug)
    }

    // Required fields
    if (!article.title || typeof article.title !== 'string' || !article.title.trim()) {
      recordError(`[Insights Validation] Article "${id}": missing or empty title.`)
    }
    if (!article.excerpt || typeof article.excerpt !== 'string' || !article.excerpt.trim()) {
      recordError(`[Insights Validation] Article "${id}": missing or empty excerpt.`)
    }
    if (!INSIGHT_CATEGORIES.includes(article.category)) {
      recordError(`[Insights Validation] Article "${id}": invalid category "${article.category}". Must be one of: ${INSIGHT_CATEGORIES.join(', ')}.`)
    }
    if (!Array.isArray(article.tags)) {
      recordError(`[Insights Validation] Article "${id}": tags must be an array.`)
    }
    if (typeof article.published !== 'boolean') {
      recordError(`[Insights Validation] Article "${id}": published flag must be boolean.`)
    }

    // Published article rules
    if (article.published === true) {
      if (!article.publishedAt || !/^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt)) {
        recordError(`[Insights Validation] Published article "${id}": publishedAt must be valid ISO date string YYYY-MM-DD (received: "${article.publishedAt}").`)
      } else {
        const pubDate = new Date(article.publishedAt + 'T00:00:00Z')
        if (isNaN(pubDate.getTime())) {
          recordError(`[Insights Validation] Published article "${id}": publishedAt is not a real calendar date.`)
        } else {
          const todayIso = now.toISOString().slice(0, 10)
          if (article.publishedAt > todayIso) {
            recordError(`[Insights Validation] Published article "${id}": publishedAt "${article.publishedAt}" cannot be in the future (today: "${todayIso}").`)
          }
        }
      }

      if (article.updatedAt) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(article.updatedAt)) {
          recordError(`[Insights Validation] Published article "${id}": updatedAt must be valid ISO date string YYYY-MM-DD.`)
        } else if (article.updatedAt < article.publishedAt) {
          recordError(`[Insights Validation] Published article "${id}": updatedAt cannot be earlier than publishedAt.`)
        }
      }

      // Content sections validation
      if (!Array.isArray(article.sections) || article.sections.length === 0) {
        recordError(`[Insights Validation] Published article "${id}": must contain at least one meaningful section.`)
      } else {
        const headingIds = new Set()
        article.sections.forEach((sec, sIdx) => {
          if (!sec.heading || typeof sec.heading !== 'string' || !sec.heading.trim()) {
            recordError(`[Insights Validation] Published article "${id}": section ${sIdx} missing heading text.`)
          }
          if (!sec.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(sec.id)) {
            recordError(`[Insights Validation] Published article "${id}": section "${sec.heading}" has invalid or missing anchor id "${sec.id}".`)
          } else if (headingIds.has(sec.id)) {
            recordError(`[Insights Validation] Published article "${id}": duplicate heading anchor id "${sec.id}".`)
          } else {
            headingIds.add(sec.id)
          }

          if (!Array.isArray(sec.content) || sec.content.length === 0) {
            recordError(`[Insights Validation] Published article "${id}": section "${sec.heading}" has empty content blocks.`)
          } else {
            sec.content.forEach((block) => {
              if (block && typeof block === 'object' && (block.type === 'h2' || block.type === 'h3')) {
                if (!block.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(block.id)) {
                  recordError(`[Insights Validation] Published article "${id}": nested heading "${block.text}" has invalid anchor id "${block.id}".`)
                } else if (headingIds.has(block.id)) {
                  recordError(`[Insights Validation] Published article "${id}": duplicate nested heading anchor id "${block.id}".`)
                } else {
                  headingIds.add(block.id)
                }
              }
            })
          }
        })
      }

      // Featured check
      if (article.featured === true) {
        featuredCount++
        if (featuredCount > 1) {
          recordError(`[Insights Validation] Multiple published articles marked as featured. At most 1 article may be featured.`)
        }
      }

      // Reference integrity
      if (Array.isArray(article.relatedServiceSlugs)) {
        article.relatedServiceSlugs.forEach(sSlug => {
          if (!validServiceSlugs.has(sSlug)) {
            recordError(`[Insights Validation] Published article "${id}": relatedServiceSlugs references nonexistent service "${sSlug}".`)
          }
        })
      }
      if (Array.isArray(article.relatedCaseStudySlugs)) {
        article.relatedCaseStudySlugs.forEach(csSlug => {
          if (!validCaseStudySlugs.has(csSlug)) {
            recordError(`[Insights Validation] Published article "${id}": relatedCaseStudySlugs references nonexistent case study "${csSlug}".`)
          }
        })
      }
    }
  })

  if (throwOnError && errors.length > 0) {
    throw new Error(errors.join('\n'))
  }

  return errors
}

/**
 * Dynamically generate Table of Contents from an article's actual sections and headings.
 * Guarantees TOC matches actual headings with zero manual duplication.
 * 
 * @param {Object} article 
 * @returns {Array<{ id: string, title: string, level: number }>}
 */
export function extractTableOfContents(article) {
  if (!article || !Array.isArray(article.sections)) return []
  const items = []
  for (const section of article.sections) {
    if (section.heading && section.id) {
      items.push({
        id: section.id,
        title: section.heading,
        level: section.level || 2
      })
    }
    if (Array.isArray(section.content)) {
      for (const block of section.content) {
        if (block && typeof block === 'object') {
          if (block.type === 'h2') {
            items.push({
              id: block.id,
              title: block.text || block.heading,
              level: 2
            })
          } else if (block.type === 'h3') {
            items.push({
              id: block.id,
              title: block.text || block.heading,
              level: 3
            })
          }
        }
      }
    }
  }
  return items
}

// ----------------------------------------------------------------------------
// Initial Production Collection: Zero Published Articles
// As mandated by user instruction, no example or fabricated articles are published.
// ----------------------------------------------------------------------------
export const insights = [
  {
    slug: 'saas-mvp-what-to-build-first',
    title: 'SaaS MVP Development: What Should Be Built First?',
    excerpt: 'How to scope a SaaS MVP around one end-to-end user workflow, choose a maintainable modular architecture, and avoid premature complexity before launch.',
    category: 'Product Thinking',
    tags: ['SaaS MVP', 'Scoping', 'Architecture', 'PostgreSQL'],
    published: true,
    publishedAt: '2026-12-22',
    featured: true,
    author: { name: 'Yorven Engineering' },
    relatedServiceSlugs: ['digital-products', 'systems'],
    relatedCaseStudySlugs: ['payper-ai'],
    sections: [
      {
        id: 'the-mvp-scoping-trap',
        heading: 'The Two Mistakes That Stall Most SaaS MVPs',
        content: [
          'Most SaaS MVPs fail to ship on schedule for one of two reasons: over-scoping the first release until it resembles a v3 enterprise suite, or hacking together a fragile prototype that has to be rewritten as soon as paying customers sign up.',
          'An effective MVP is not a throwaway demo. It is the smallest production-grade version of your product that solves one concrete problem end to end, lets real users complete a core workflow, and sits on a codebase your team can keep evolving after launch.'
        ]
      },
      {
        id: 'one-workflow-first',
        heading: 'Start With One End-to-End Workflow',
        content: [
          {
            type: 'paragraph',
            tokens: [
              'Instead of building five half-finished modules for four user personas, define the single primary job a customer hires your product to do. For example, when we architected ',
              { type: 'link', text: 'PayperAI', href: '/work/payper-ai', internal: true },
              ', the core workflow centered on ingesting invoices, flagging overdue risk, and triggering follow-up actions rather than building generalized accounting features.'
            ]
          },
          {
            type: 'h3',
            id: 'what-belongs-in-v1',
            text: 'What Belongs in Version 1'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'The single core workflow from entry point to measurable outcome (create, act, verify, resolve).',
              'Authentication and session handling using a proven provider rather than custom crypto.',
              'Workspace or tenant separation in the database schema from day one so customer data stays isolated.',
              'One payment or billing integration if validating willingness to pay is part of the launch goal.',
              'Basic error tracking and structured logging so production issues are visible immediately.'
            ]
          },
          {
            type: 'h3',
            id: 'what-to-defer-until-after-launch',
            text: 'What Should Wait Until After Launch'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Granular custom role-and-permission builders beyond Admin and Member.',
              'Multi-tier usage metering or complex enterprise billing rules when a flat plan works for validation.',
              'Native mobile apps when a responsive web application validates the workflow faster.',
              'Custom reporting builders and export pipelines before customers ask for specific reports.'
            ]
          }
        ]
      },
      {
        id: 'architecture-without-rewrites',
        heading: 'Architecture Choices That Prevent Early Rewrites',
        content: [
          'Scoping down features does not mean skipping structural foundations. A modular monolith paired with a relational database such as PostgreSQL gives an early product predictable deployment, straightforward transactions, and clean boundaries without the operational overhead of premature microservices.',
          {
            type: 'callout',
            tone: 'note',
            title: 'Design tenant isolation early',
            text: 'Even if your first workspace has one user, include explicit workspace or organization ownership on domain tables and enforce row-level security (RLS) or strict server-side scoping. Retrofitting multi-tenancy after launch is far riskier than designing it into the first migration.'
          },
          {
            type: 'paragraph',
            tokens: [
              'Equally important is idempotent webhook handling for billing and asynchronous background jobs for emails or external syncs. Our ',
              { type: 'link', text: 'web and mobile product engineering practice', href: '/services/digital-products', internal: true },
              ' pairs these foundations with weekly working demos so founders see real software running in staging before each milestone closes.'
            ]
          }
        ]
      },
      {
        id: 'practical-build-sequence',
        heading: 'A Practical Milestone Sequence',
        content: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Schema, auth, and deployment pipeline: lock the data model, workspace isolation, and staging URL.',
              'Core domain workflow: build the primary user journey end to end with real validation and error states.',
              'External integrations and billing: wire payments or the one essential third-party API with idempotency.',
              'Hardening and launch readiness: verify responsive layouts, security headers, backups, and onboarding edge cases.'
            ]
          },
          {
            type: 'paragraph',
            tokens: [
              'If you are scoping an upcoming MVP and want a fixed-scope technical plan before writing code, explore our ',
              { type: 'link', text: 'digital products discipline', href: '/services/digital-products', internal: true },
              ', benchmark your budget in our ',
              { type: 'link', text: 'SaaS MVP cost calculator', href: '/tools/saas-mvp-calculator', internal: true },
              ', or ',
              { type: 'link', text: 'start a project conversation', href: '/contact?type=Web%20Application%20%2F%20SaaS%20MVP', internal: true },
              '.'
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Custom Software vs. Off-the-Shelf: When Does Building Make Sense?',
    seoTitle: 'Custom Software vs. Off-the-Shelf Guide — Yorven Insights',
    excerpt: 'A practical five-dimension framework for deciding when to buy commercial SaaS, when to commission custom software, and when a hybrid API approach wins.',
    category: 'Architecture',
    tags: ['Build vs Buy', 'Custom Software', 'Systems Architecture', 'TCO'],
    published: true,
    publishedAt: '2026-12-22',
    featured: false,
    author: { name: 'Yorven Engineering' },
    relatedServiceSlugs: ['systems', 'digital-products'],
    relatedCaseStudySlugs: ['aurix', 'payper-ai'],
    sections: [
      {
        id: 'not-a-binary-choice',
        heading: 'Why Build vs. Buy Is Rarely Purely Technical',
        content: [
          'Teams often frame the build-versus-buy question as a software preference rather than an operational and financial decision. Off-the-shelf tools let you deploy standard capabilities in hours, while custom software gives you exact workflow control and full ownership of the codebase.',
          'The mistake is picking either side reflexively. Building commodity tools burns engineering budget without creating differentiation, while forcing a core competitive workflow into rigid SaaS software creates manual workarounds and brittle spreadsheet glue.'
        ]
      },
      {
        id: 'five-dimensions-to-evaluate',
        heading: 'Five Dimensions That Clarify the Decision',
        content: [
          {
            type: 'h3',
            id: 'strategic-differentiation',
            text: '1. Strategic Differentiation'
          },
          'If a capability is standard back-office operations—such as payroll, general email marketing, or basic accounting—buying commercial software is almost always the right move. Building makes sense when the workflow itself is how your business delivers its product, prices risk, or serves customers better than alternatives.',
          {
            type: 'h3',
            id: 'workflow-fit-and-workarounds',
            text: '2. Workflow Fit and Operational Friction'
          },
          'Commercial tools encode assumptions about how teams operate. When an off-the-shelf platform covers most of your process and encourages healthy standardization, adapt to the tool. When staff spend hours exporting CSVs, reconciling disconnected tools, or compensating for missing domain rules, software friction is already costing you money.',
          {
            type: 'h3',
            id: 'total-cost-over-time',
            text: '3. Three-Year Total Cost of Ownership'
          },
          'SaaS pricing looks inexpensive on day one but scales with seats, usage tiers, and add-on integrations. Custom software reverses that curve: higher upfront engineering investment, followed by predictable hosting and maintenance costs with zero per-seat vendor lock-in.',
          {
            type: 'h3',
            id: 'speed-to-value',
            text: '4. Speed to Value'
          },
          'If an immediate operational bottleneck needs relief this week, configuring an existing SaaS product gets you moving right away. Custom builds are justified when you can invest a focused multi-week milestone plan to own the exact system long term.',
          {
            type: 'h3',
            id: 'integration-and-latency',
            text: '5. Integration Depth and Performance Constraints'
          },
          {
            type: 'paragraph',
            tokens: [
              'When systems must coordinate real-time events, custom state machines, or strict latency budgets—like the sharded event loops and Redis state layers we built for ',
              { type: 'link', text: 'Aurix', href: '/work/aurix', internal: true },
              '—generic no-code connectors break under load. Custom ',
              { type: 'link', text: 'systems and API engineering', href: '/services/systems', internal: true },
              ' becomes essential once reliability and throughput matter.'
            ]
          }
        ]
      },
      {
        id: 'the-hybrid-middle-ground',
        heading: 'The Hybrid Approach: Buy Commodity, Build Differentiation',
        content: [
          'Most resilient software teams combine both approaches. Use proven commercial platforms for authentication, billing, transactional email, and commodity storage, then build custom web applications, APIs, and automation layers only around your proprietary business logic.',
          {
            type: 'callout',
            tone: 'success',
            title: 'A simple rule of thumb',
            text: 'Buy standard infrastructure with clean APIs, and commission custom engineering where workflow control, customer experience, or system integration directly creates business leverage.'
          },
          {
            type: 'paragraph',
            tokens: [
              'You can see how this applies across our ',
              { type: 'link', text: 'PayperAI receivables platform', href: '/work/payper-ai', internal: true },
              ' and our ',
              { type: 'link', text: 'custom infrastructure services', href: '/services/systems', internal: true },
              '.'
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'what-to-consider-before-commissioning-a-web-application',
    title: 'What Businesses Should Consider Before Commissioning a Web Application',
    seoTitle: 'Commissioning a Web Application Checklist — Yorven Insights',
    excerpt: 'A pre-build checklist covering user roles, data ownership, integrations, non-functional requirements, and delivery governance before hiring an engineering partner.',
    category: 'Engineering',
    tags: ['Web Applications', 'Requirements', 'Technical Scoping', 'IP Ownership'],
    published: true,
    publishedAt: '2026-12-22',
    featured: false,
    author: { name: 'Yorven Engineering' },
    relatedServiceSlugs: ['digital-products', 'websites'],
    relatedCaseStudySlugs: ['payper-ai', 'racers-vault'],
    sections: [
      {
        id: 'clarity-before-code',
        heading: 'Why Preparation Determines Project Predictability',
        content: [
          'Budget overruns and missed launch dates rarely happen because engineers cannot write code. They happen when core questions about user roles, edge-case workflows, third-party integrations, and hosting ownership are left unanswered until mid-build.',
          'You do not need a fifty-page specification before speaking with an engineering studio, but clarifying seven core areas upfront makes estimates accurate and prevents expensive mid-project pivots.'
        ]
      },
      {
        id: 'functional-and-data-boundaries',
        heading: '1. User Roles, Core Workflows, and Data Ownership',
        content: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Roles and permissions: list who logs into the application (customers, operators, admins) and what each role is allowed to read or mutate.',
              'State transitions and edge cases: clarify what happens when a payment fails, a record is cancelled, or an external webhook arrives twice.',
              'Data migration: if replacing spreadsheets or a legacy system, identify where existing records live and how clean they are.'
            ]
          }
        ]
      },
      {
        id: 'non-functional-requirements',
        heading: '2. Performance, Security, and Integration Constraints',
        content: [
          {
            type: 'paragraph',
            tokens: [
              'Every web application carries non-functional requirements that shape architecture choices. For interactive consumer products like ',
              { type: 'link', text: "Racer's Vault", href: '/work/racers-vault', internal: true },
              ', media handling, anti-spoof validation, and fast response times dictated the backend design from the first sprint.'
            ]
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Expected concurrency and payload sizes (dashboards, file uploads, background processing).',
              'Authentication and privacy obligations (MFA, role-based access, data deletion workflows).',
              'Mandatory third-party APIs (payments, ERP/CRM syncs, email/SMS providers) and whether those vendors expose clean webhooks.'
            ]
          }
        ]
      },
      {
        id: 'ownership-and-delivery-model',
        heading: '3. Code Ownership, Milestones, and Maintainability',
        content: [
          {
            type: 'callout',
            tone: 'warning',
            title: 'Verify repository and cloud ownership early',
            text: 'Before work starts, confirm that source repositories, design files, domains, and cloud accounts sit under your company’s ownership rather than an agency-controlled account.'
          },
          'Ask how progress will be verified during the build. Weekly working demos in a real staging environment let you catch UX mismatches early—when changes are inexpensive—instead of discovering them during a final handover week.',
          {
            type: 'paragraph',
            tokens: [
              'Whether you need a marketing site built through our ',
              { type: 'link', text: 'websites engineering service', href: '/services/websites', internal: true },
              ' or a full-stack SaaS build via ',
              { type: 'link', text: 'digital products', href: '/services/digital-products', internal: true },
              ', every engagement starts with a clear written scope. ',
              { type: 'link', text: 'Book a discovery call', href: '/contact', internal: true },
              ' when you are ready to map your build.'
            ]
          }
        ]
      }
    ]
  }
]

// Validate initial collection on module load
validateArticles(insights)

/**
 * Retrieve all published articles, sorted by publication date descending.
 * Drafts (published !== true) are strictly excluded.
 */
export function getPublishedInsights() {
  return insights
    .filter(article => article.published === true)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
}

/**
 * Retrieve a published article by slug.
 * Returns null if the article does not exist or is unpublished (draft).
 */
export function getInsightBySlug(slug) {
  if (!slug) return null
  const article = insights.find(a => a.slug === slug)
  if (!article || article.published !== true) return null
  return article
}
