/**
 * Canonical SEO Metadata & Schema.org Structured Data
 * All public routes for Yorven (https://yorven.in)
 */

import { getPublishedInsights } from './insights.js'
import { allServices } from './site.js'
import { SAAS_MVP_CALCULATOR_FAQS } from './calculatorFaqs.js'

function buildServiceFaqSchema(slug) {
  const svc = allServices.find((s) => s.slug === slug)
  if (!svc || !Array.isArray(svc.faqs) || svc.faqs.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: svc.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }
}

export const SITE_URL = 'https://yorven.in'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Yorven',
  alternateName: 'Yorven Technologies',
  url: SITE_URL,
  logo: `${SITE_URL}/yorven-logo.png`,
  email: 'projects@yorven.in',
  description: 'Yorven (Yorven Technologies) is an independent software engineering studio and digital product agency serving startups and B2B businesses globally. We specialize in SaaS MVP development, custom web and mobile app development, custom CRM and internal operations portals, AI automation systems, API integrations, and high-performance product websites—delivered with fixed scope, weekly working demos, and 100% client code ownership.',
  sameAs: [
    'https://x.com/YORVENin',
    'https://www.instagram.com/yorven.in/',
    'https://clutch.co/profile/yorven',
    'https://github.com/Yorven-Technologies',
    'https://www.crunchbase.com/organization/yorven',
    'https://www.goodfirms.co/company/yorven'
  ]
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Yorven',
  url: SITE_URL
}

export const seoRoutes = {
  '/': {
    title: 'Yorven — Custom Software, Web & SaaS Product Engineering Studio',
    description: 'Yorven designs and engineers custom websites, SaaS MVPs, mobile apps, and backend systems with fixed scopes, weekly working demos, and full client code ownership.',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      organizationSchema,
      websiteSchema
    ]
  },
  '/services': {
    title: 'Engineering Services & Digital Product Capabilities — Yorven',
    description: 'Explore Yorven’s core engineering disciplines: high-performance websites, web and mobile digital products, and resilient cloud systems built with weekly demos.',
    canonical: `${SITE_URL}/services`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Engineering Services & Capabilities — Yorven',
        description: 'Explore Yorven’s core engineering disciplines: high-performance websites, web and mobile digital products, and resilient cloud systems.',
        url: `${SITE_URL}/services`,
        isPartOf: websiteSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` }
        ]
      }
    ]
  },
  '/services/websites': {
    title: 'Product Website Design & Development Agency | Yorven',
    description: 'Custom React and Vite product websites with prerendered technical SEO, sub-second UX, and 100% code ownership—built without slow DIY builders.',
    canonical: `${SITE_URL}/services/websites`,
    ogType: 'article',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom Product Website Development & Design Agency',
        serviceType: 'Website Design and Development',
        areaServed: 'Worldwide',
        provider: organizationSchema,
        description: 'Custom React and Vite product websites with prerendered technical SEO, sub-second UX, and 100% client code ownership.',
        url: `${SITE_URL}/services/websites`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Websites', item: `${SITE_URL}/services/websites` }
        ]
      },
      buildServiceFaqSchema('websites')
    ].filter(Boolean)
  },
  '/services/saas-development': {
    title: 'SaaS MVP & Custom Web Application Development | Yorven',
    description: 'Fixed-scope SaaS MVP and multi-tenant web application development with weekly working demos, PostgreSQL isolation, and 100% client code ownership.',
    canonical: `${SITE_URL}/services/saas-development`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/proofpay-ai.webp`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SaaS MVP & Custom Web Application Development',
        serviceType: 'SaaS Software Engineering',
        areaServed: 'Worldwide',
        provider: organizationSchema,
        description: 'Multi-tenant SaaS MVP and custom web application engineering with React, Node.js, PostgreSQL/Supabase, fixed scope, and weekly working demos.',
        url: `${SITE_URL}/services/saas-development`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'SaaS Development', item: `${SITE_URL}/services/saas-development` }
        ]
      },
      buildServiceFaqSchema('saas-development')
    ].filter(Boolean)
  },
  '/services/mobile-app-development': {
    title: 'Mobile App Development Agency (Android & iOS) | Yorven',
    description: 'Cross-platform Flutter mobile app development for Android and iOS. Shipped with camera, GPS, offline sync, and Play Store / App Store release support.',
    canonical: `${SITE_URL}/services/mobile-app-development`,
    ogType: 'article',
    ogImage: `${SITE_URL}/modern-classes-logo.jpg`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Cross-Platform Mobile App Development (Android & iOS)',
        serviceType: 'Mobile Application Development',
        areaServed: 'Worldwide',
        provider: organizationSchema,
        description: 'Single-codebase Flutter mobile app development for Android and iOS with offline sync, camera/vision pipelines, and app store publishing.',
        url: `${SITE_URL}/services/mobile-app-development`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Mobile App Development', item: `${SITE_URL}/services/mobile-app-development` }
        ]
      },
      buildServiceFaqSchema('mobile-app-development')
    ].filter(Boolean)
  },
  '/services/custom-crm-development': {
    title: 'Custom CRM & Operations Portal Development | Yorven',
    description: 'Bespoke CRM development and internal operations portals with role-based dashboards, ERP/WhatsApp sync, automated invoicing, and zero per-seat SaaS fees.',
    canonical: `${SITE_URL}/services/custom-crm-development`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/proofpay-ai.webp`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom CRM & Internal Operations Portal Development',
        serviceType: 'Custom CRM Software Development',
        areaServed: 'Worldwide',
        provider: organizationSchema,
        description: 'Bespoke CRM pipelines, role-based internal operations portals, receivables tracking, and ERP/WhatsApp/webhook synchronization.',
        url: `${SITE_URL}/services/custom-crm-development`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Custom CRM Development', item: `${SITE_URL}/services/custom-crm-development` }
        ]
      },
      buildServiceFaqSchema('custom-crm-development')
    ].filter(Boolean)
  },
  '/services/ai-automation-systems': {
    title: 'AI Automation Systems & Backend Engineering | Yorven',
    description: 'Production AI workflow automation, multimodal computer vision, Redis event loops, and custom backend engineering with deterministic reliability.',
    canonical: `${SITE_URL}/services/ai-automation-systems`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/aurix/aurix-spin-complete.png`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI Automation Systems & Custom Backend Engineering',
        serviceType: 'AI & Backend Systems Engineering',
        areaServed: 'Worldwide',
        provider: organizationSchema,
        description: 'Production LLM & vision pipelines, event-driven Redis queues, REST/webhook orchestration, and deterministic backend engineering.',
        url: `${SITE_URL}/services/ai-automation-systems`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'AI Automation Systems', item: `${SITE_URL}/services/ai-automation-systems` }
        ]
      },
      buildServiceFaqSchema('ai-automation-systems')
    ].filter(Boolean)
  },
  '/services/digital-products': {
    title: 'SaaS MVP, Web App & Mobile Application Development — Yorven',
    description: 'Full-stack SaaS MVP development, custom web apps, and Flutter mobile apps with weekly milestones. Backed by PayperAI, Modern Classes & Racer’s Vault.',
    canonical: `${SITE_URL}/services/digital-products`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/proofpay-ai.webp`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SaaS MVP, Web & Mobile Application Engineering',
        serviceType: 'Custom Software and SaaS Development',
        provider: organizationSchema,
        description: 'Full-stack software engineering for SaaS MVPs, custom web applications, and iOS & Android mobile apps.',
        url: `${SITE_URL}/services/digital-products`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Digital Products', item: `${SITE_URL}/services/digital-products` }
        ]
      },
      buildServiceFaqSchema('digital-products')
    ].filter(Boolean)
  },
  '/services/systems': {
    title: 'Custom Backend, API Engineering & Systems Architecture — Yorven',
    description: 'Custom backend engineering, API integrations, Redis state layers, and event-driven systems architecture built for reliability. Proven by Aurix and PayperAI.',
    canonical: `${SITE_URL}/services/systems`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/aurix/aurix-spin-complete.png`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom Backend Engineering, APIs & Systems Architecture',
        serviceType: 'Backend and API Engineering',
        provider: organizationSchema,
        description: 'High-throughput backend architectures, custom API integrations, event-driven engines, and database optimization.',
        url: `${SITE_URL}/services/systems`,
        termsOfService: `${SITE_URL}/terms`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: 'Systems & Scale', item: `${SITE_URL}/services/systems` }
        ]
      },
      buildServiceFaqSchema('systems')
    ].filter(Boolean)
  },
  '/work': {
    title: 'Selected Work & Engineering Case Studies — Yorven',
    description: 'Explore production digital products, mobile experiences, and software systems designed and engineered end-to-end by Yorven.',
    canonical: `${SITE_URL}/work`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Selected Work & Engineering Case Studies',
        description: 'Production digital products, mobile experiences, and software systems designed and engineered by Yorven.',
        url: `${SITE_URL}/work`,
        isPartOf: websiteSchema
      }
    ]
  },
  '/work/payper-ai': {
    title: 'PayperAI — Receivables Intelligence Platform | Yorven',
    description: 'How Yorven architected a full-stack receivables intelligence platform and automated invoicing ledger to eliminate overdue cash flow delays.',
    canonical: `${SITE_URL}/work/payper-ai`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/proofpay-ai.webp`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'PayperAI Receivables Intelligence Platform',
        headline: 'PayperAI — Receivables Intelligence & Automated Cash Flow',
        description: 'Receivables intelligence and automated invoice tracking that helps businesses eliminate overdue payments and optimize cash flow.',
        url: `${SITE_URL}/work/payper-ai`,
        image: `${SITE_URL}/projects/proofpay-ai.webp`,
        creator: {
          '@type': 'Organization',
          name: 'Yorven',
          url: SITE_URL
        }
      }
    ]
  },
  '/work/racers-vault': {
    title: "Racer's Vault — AI Supercar Radar & Digital Garage | Yorven",
    description: "How Yorven engineered a camera-first mobile experience with multimodal computer vision and GPS-locked supercar spotting telemetry.",
    canonical: `${SITE_URL}/work/racers-vault`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/racers-vault/porsche-gt3r-grello.jpg`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: "Racer's Vault Mobile Experience",
        headline: "Racer's Vault — Supercar Spotting Platform & Collectible Garage",
        description: 'A camera-first mobile app that identifies exotic supercars on the street in real time using multimodal AI, giving automotive enthusiasts a collectible digital garage.',
        url: `${SITE_URL}/work/racers-vault`,
        image: `${SITE_URL}/projects/racers-vault/porsche-gt3r-grello.jpg`,
        creator: {
          '@type': 'Organization',
          name: 'Yorven',
          url: SITE_URL
        }
      }
    ]
  },
  '/work/aurix': {
    title: 'Aurix — Discord Bot & Real-Time Economy | Yorven',
    description: 'How Yorven engineered an event-driven Discord gaming platform with 16-shard clustering, dynamic economy curves, and sub-85ms latency.',
    canonical: `${SITE_URL}/work/aurix`,
    ogType: 'article',
    ogImage: `${SITE_URL}/projects/aurix/aurix-spin-complete.png`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Aurix Discord Platform',
        headline: 'Aurix — High-Throughput Discord Gaming & Economy Platform',
        description: 'An event-driven Discord gaming and server economy platform featuring dynamic wealth balancing, cooperative raids, and interactive embeds.',
        url: `${SITE_URL}/work/aurix`,
        image: `${SITE_URL}/projects/aurix/aurix-spin-complete.png`,
        creator: {
          '@type': 'Organization',
          name: 'Yorven',
          url: SITE_URL
        }
      }
    ]
  },
  '/work/modern-classes': {
    title: 'Modern Classes — Board Exam Learning App | Yorven',
    description: 'How Yorven built an Android learning app on Google Play for Modern Classes, featuring live classes and automated mock tests.',
    canonical: `${SITE_URL}/work/modern-classes`,
    ogType: 'article',
    ogImage: `${SITE_URL}/modern-classes-logo.jpg`,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: 'Modern Classes — a learning app for board & competitive exams',
        headline: 'Modern Classes — a learning app for board & competitive exams',
        description: 'A comprehensive Android learning platform for Modern Classes coaching institute, delivering live classroom broadcasts, automated mock test evaluation, bilingual notes, and a student doubts desk.',
        url: `${SITE_URL}/work/modern-classes`,
        image: `${SITE_URL}/modern-classes-logo.jpg`,
        creator: {
          '@type': 'Organization',
          name: 'Yorven',
          url: SITE_URL
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Work',
            item: `${SITE_URL}/work`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Modern Classes Patna',
            item: `${SITE_URL}/work/modern-classes`
          }
        ]
      }
    ]
  },
  '/tools/saas-mvp-calculator': {
    title: 'SaaS MVP Cost & Timeline Calculator (2026) | Yorven',
    description: 'Estimate your SaaS MVP budget, timeline, tech stack, and weekly milestone plan instantly. Zero login required—calibrated for 2026 fixed-scope builds.',
    canonical: `${SITE_URL}/tools/saas-mvp-calculator`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'SaaS MVP Cost & Timeline Calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        url: `${SITE_URL}/tools/saas-mvp-calculator`,
        description: 'Interactive SaaS MVP cost, timeline, tech stack, and milestone estimator with shareable specs.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        provider: organizationSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: SAAS_MVP_CALCULATOR_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'SaaS MVP Calculator', item: `${SITE_URL}/tools/saas-mvp-calculator` }
        ]
      }
    ]
  },
  '/about': {
    title: 'About — Engineering-Led Digital Product Studio | Yorven',
    description: 'Yorven builds software products with fixed scopes, weekly working demos, and client code ownership. Discover our philosophy and team standards.',
    canonical: `${SITE_URL}/about`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Yorven',
        description: 'Yorven builds software products with fixed scopes, weekly working demos, and client code ownership.',
        url: `${SITE_URL}/about`,
        isPartOf: websiteSchema
      }
    ]
  },
  '/contact': {
    title: 'Start a Project — Book a Free Discovery Call | Yorven',
    description: 'Schedule a free technical discovery consultation to discuss your web application, mobile product, or system architecture with Yorven.',
    canonical: `${SITE_URL}/contact`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Start a Project with Yorven',
        description: 'Schedule a free technical discovery consultation to discuss your web application, mobile product, or system architecture.',
        url: `${SITE_URL}/contact`,
        isPartOf: websiteSchema
      }
    ]
  },
  '/privacy': {
    title: 'Privacy Policy — Yorven',
    description: 'Privacy policy and data governance practices for Yorven digital product studio.',
    canonical: `${SITE_URL}/privacy`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy',
        url: `${SITE_URL}/privacy`
      }
    ]
  },
  '/terms': {
    title: 'Terms of Service — Yorven',
    description: 'Terms and conditions governing the use of Yorven website and development services.',
    canonical: `${SITE_URL}/terms`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Terms of Service',
        url: `${SITE_URL}/terms`
      }
    ]
  },
  '/cookies': {
    title: 'Cookie Policy — Yorven',
    description: 'Information on functional cookies, browser web storage, and zero-tracking practices on yorven.in.',
    canonical: `${SITE_URL}/cookies`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Cookie Policy',
        url: `${SITE_URL}/cookies`
      }
    ]
  },
  '/insights': {
    title: 'Engineering Insights & Architectural Perspectives — Yorven',
    description: 'Perspectives, architecture teardowns, and engineering notes on building resilient web applications, mobile platforms, and high-scale systems.',
    canonical: `${SITE_URL}/insights`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Yorven Insights',
        description: 'Perspectives, architecture teardowns, and engineering notes from the Yorven digital product studio.',
        url: `${SITE_URL}/insights`,
        isPartOf: websiteSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` }
        ]
      }
    ]
  }
}

// Dynamically register published article routes
try {
  getPublishedInsights().forEach(article => {
    seoRoutes[`/insights/${article.slug}`] = {
      title: article.seoTitle || `${article.title} — Yorven Insights`,
      description: article.excerpt,
      canonical: `${SITE_URL}/insights/${article.slug}`,
      ogType: 'article',
      ogImage: article.coverImage ? (article.coverImage.startsWith('http') ? article.coverImage : `${SITE_URL}${article.coverImage}`) : DEFAULT_OG_IMAGE,
      robots: 'index, follow',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt || article.publishedAt,
          mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`,
          url: `${SITE_URL}/insights/${article.slug}`,
          author: {
            '@type': 'Organization',
            name: (article.author && article.author.name) || 'Yorven',
            url: SITE_URL
          },
          publisher: organizationSchema
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
            { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/insights/${article.slug}` }
          ]
        }
      ]
    }
  })
} catch (e) {
  // Graceful fallback during early bootstrap
}

export function getRouteMeta(pathname) {
  // Normalize trailing slashes for lookup (except root '/')
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  return seoRoutes[cleanPath] || {
    title: 'Yorven — Built for what’s next.',
    description: 'Thoughtful digital products that turn ambitious ideas into useful momentum.',
    canonical: `${SITE_URL}${cleanPath}`,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'noindex, nofollow',
    schema: []
  }
}
