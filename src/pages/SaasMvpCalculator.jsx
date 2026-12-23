import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Copy, FileText, Share2 } from 'lucide-react'
import { SAAS_MVP_CALCULATOR_FAQS } from '../data/calculatorFaqs.js'

export { SAAS_MVP_CALCULATOR_FAQS }

export const PRODUCT_CONFIGS = {
  website: {
    id: 'website',
    label: 'Business or Product Website',
    desc: 'A fast, custom website that builds trust and turns visitors into leads',
    baseCost: 750,
    baseWeeks: 1.0,
    defaultStep2: 'business',
    defaultFeatures: ['seo', 'leads'],
    serviceLink: '/services/websites',
    serviceLabel: 'Custom website service',
    contactType: 'Website Design & Development',
    stackSummary: ['React + Vite', 'Responsive Mobile UI', 'Technical SEO & Schema'],
    step2Heading: '02 / HOW BIG IS YOUR WEBSITE?',
    step2Options: [
      {
        id: 'landing',
        label: 'Single-Page Launch Site',
        desc: '1 focused page built to explain your offer and capture leads',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'business',
        label: 'Full Business Website (5–8 Pages)',
        desc: 'Home, Services, About, Work & Contact pages custom-built for speed',
        costAdd: 650,
        weeksAdd: 0.75
      },
      {
        id: 'growth',
        label: 'Growth Website + Blog / CMS (10+ Pages)',
        desc: 'Multi-page site with an easy editor to publish blogs or case studies',
        costAdd: 1400,
        weeksAdd: 1.5
      }
    ],
    step3Options: [
      {
        id: 'seo',
        label: 'Google SEO & Speed Setup',
        desc: 'Sitemap, search metadata, schema & fast page loads',
        cost: 300,
        weeks: 0.25
      },
      {
        id: 'leads',
        label: 'Lead Forms, WhatsApp & Calendar Booking',
        desc: 'Send inquiries straight to email, WhatsApp, or your calendar',
        cost: 250,
        weeks: 0.25
      },
      {
        id: 'checkout',
        label: 'Online Payments or Booking Checkout',
        desc: 'Accept direct orders, cards, UPI, or paid bookings',
        cost: 650,
        weeks: 0.75
      },
      {
        id: 'motion',
        label: 'Custom Animations & Interactive Sections',
        desc: 'Polished scroll transitions and interactive visuals',
        cost: 450,
        weeks: 0.5
      },
      {
        id: 'copy',
        label: 'Copywriting & Messaging Polish',
        desc: 'Clear headlines and conversion-focused page copy',
        cost: 350,
        weeks: 0.5
      },
      {
        id: 'analytics',
        label: 'Analytics & Ad Conversion Tracking',
        desc: 'Google Analytics, Search Console & ad pixel setup',
        cost: 200,
        weeks: 0.25
      }
    ]
  },
  saas: {
    id: 'saas',
    label: 'Customer Software / SaaS App',
    desc: 'An online product customers sign up and pay to use',
    baseCost: 2200,
    baseWeeks: 2.5,
    defaultStep2: 'web',
    defaultFeatures: ['auth', 'admin'],
    serviceLink: '/services/saas-development',
    serviceLabel: 'SaaS development service',
    contactType: 'Web Application / SaaS MVP',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    step2Heading: '02 / WHERE WILL PEOPLE USE IT?',
    step2Options: [
      {
        id: 'web',
        label: 'Web App Only',
        desc: 'Works in any phone or computer browser — fastest & most affordable',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'web_mobile',
        label: 'Web + Mobile App (Android & iOS)',
        desc: 'Includes a dedicated app for Google Play & Apple App Store',
        costAdd: 3200,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'auth',
        label: 'User Accounts, Logins & Team Roles',
        desc: 'Sign-ups, logins, and separate access for admins, staff & customers',
        cost: 700,
        weeks: 0.5
      },
      {
        id: 'billing',
        label: 'Online Payments & Monthly Subscriptions',
        desc: 'Accept cards, UPI, or recurring billing via Stripe or Razorpay',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'admin',
        label: 'Admin Dashboard & Analytics',
        desc: 'Manage users, activity, and key metrics from one screen',
        cost: 900,
        weeks: 0.75
      },
      {
        id: 'apis',
        label: 'Connect External Tools & APIs',
        desc: 'Sync with email, WhatsApp, CRM, accounting, or other apps',
        cost: 900,
        weeks: 0.75
      },
      {
        id: 'ai',
        label: 'AI Assistant or Smart Automation',
        desc: 'Auto-read documents, smart replies, or AI-powered workflows',
        cost: 1400,
        weeks: 1.0
      },
      {
        id: 'realtime',
        label: 'Live Notifications & Real-Time Updates',
        desc: 'Instant alerts, live tracking, or real-time status changes',
        cost: 900,
        weeks: 0.5
      },
      {
        id: 'site',
        label: 'Marketing Website Included',
        desc: 'A fast, Google-friendly homepage to bring in sign-ups',
        cost: 750,
        weeks: 0.5
      }
    ]
  },
  marketplace: {
    id: 'marketplace',
    label: 'Marketplace or Mobile App',
    desc: 'Connect buyers & sellers, or launch a dedicated Android & iOS app',
    baseCost: 2600,
    baseWeeks: 3.0,
    defaultStep2: 'mobile_first',
    defaultFeatures: ['dashboards', 'payouts'],
    serviceLink: '/services/mobile-app-development',
    serviceLabel: 'Mobile app service',
    contactType: 'Mobile Application (iOS & Android)',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    step2Heading: '02 / WHERE WILL PEOPLE USE IT?',
    step2Options: [
      {
        id: 'web',
        label: 'Web Platform Only',
        desc: 'Mobile-friendly browser platform for buyers & sellers',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'mobile_first',
        label: 'Mobile App (Android & iOS) + Admin Panel',
        desc: 'Dedicated Flutter app for Google Play & App Store plus web admin',
        costAdd: 2400,
        weeksAdd: 2.5
      },
      {
        id: 'web_mobile',
        label: 'Full Web + Mobile App (Android & iOS)',
        desc: 'Complete web platform alongside Android & iOS apps',
        costAdd: 3600,
        weeksAdd: 3.5
      }
    ],
    step3Options: [
      {
        id: 'dashboards',
        label: 'Separate Buyer & Seller Dashboards',
        desc: 'Dedicated profiles, listings & order management for both sides',
        cost: 1000,
        weeks: 1.0
      },
      {
        id: 'payouts',
        label: 'In-App Payments & Seller Payouts',
        desc: 'Secure checkout, commissions, and automated payouts',
        cost: 1000,
        weeks: 0.75
      },
      {
        id: 'chat',
        label: 'Live Chat & Instant Booking Alerts',
        desc: 'In-app messaging and push notifications for bookings',
        cost: 900,
        weeks: 0.75
      },
      {
        id: 'maps',
        label: 'Maps, Location & GPS Verification',
        desc: 'Nearby search, live pins, or GPS-verified check-ins',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'reviews',
        label: 'Reviews, Ratings & Verified Profiles',
        desc: 'Trust badges, customer ratings, and moderation controls',
        cost: 600,
        weeks: 0.5
      },
      {
        id: 'ai_match',
        label: 'AI Search, Matching or Photo Scanning',
        desc: 'Smart recommendations or camera-based item recognition',
        cost: 1300,
        weeks: 1.0
      }
    ]
  },
  crm: {
    id: 'crm',
    label: 'Business & Client Portal (CRM)',
    desc: 'Track leads, invoices, staff, or daily operations in one place',
    baseCost: 1800,
    baseWeeks: 2.0,
    defaultStep2: 'internal',
    defaultFeatures: ['roles', 'reports'],
    serviceLink: '/services/custom-crm-development',
    serviceLabel: 'Custom CRM service',
    contactType: 'Custom CRM / Operations Portal',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    step2Heading: '02 / WHO WILL LOG IN TO THIS PORTAL?',
    step2Options: [
      {
        id: 'internal',
        label: 'Internal Team Web Portal Only',
        desc: 'Built for your staff and managers on desktop or phone browsers',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'client_portal',
        label: 'Team Portal + Client Login Portal',
        desc: 'Let your clients log in to view orders, invoices, or status',
        costAdd: 1100,
        weeksAdd: 1.0
      },
      {
        id: 'field_app',
        label: 'Web Portal + Field Staff Mobile App (Android & iOS)',
        desc: 'For on-site teams updating jobs, deliveries, or visits on mobile',
        costAdd: 3000,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'roles',
        label: 'Staff Roles, Permissions & Approvals',
        desc: 'Control who can view, edit, or approve jobs and quotes',
        cost: 650,
        weeks: 0.5
      },
      {
        id: 'invoicing',
        label: 'Automated Invoicing & Payment Reminders',
        desc: 'Generate invoices and follow up on overdue accounts automatically',
        cost: 850,
        weeks: 0.75
      },
      {
        id: 'sync',
        label: 'WhatsApp, Email & Accounting Tool Sync',
        desc: 'Connect your portal to WhatsApp, Gmail, or accounting software',
        cost: 900,
        weeks: 0.75
      },
      {
        id: 'reports',
        label: 'Live KPI Dashboards & Exportable Reports',
        desc: 'Track sales, team output, and cash flow with CSV/PDF export',
        cost: 800,
        weeks: 0.75
      },
      {
        id: 'migration',
        label: 'Spreadsheet or Old CRM Data Migration',
        desc: 'Cleanly import your existing customer and order records',
        cost: 500,
        weeks: 0.5
      },
      {
        id: 'ai_docs',
        label: 'AI Document Reading & Smart Summaries',
        desc: 'Extract data from bills, PDFs, or emails automatically',
        cost: 1200,
        weeks: 1.0
      }
    ]
  },
  ai: {
    id: 'ai',
    label: 'AI Tool & Automation',
    desc: 'Automate repetitive tasks, scan documents, or run smart AI workflows',
    baseCost: 1500,
    baseWeeks: 2.0,
    defaultStep2: 'dashboard',
    defaultFeatures: ['docs', 'connect'],
    serviceLink: '/services/ai-automation-systems',
    serviceLabel: 'AI automation service',
    contactType: 'AI Automation System',
    stackSummary: ['Node.js Workers', 'LLM / Vision Pipeline', 'PostgreSQL + Redis'],
    step2Heading: '02 / HOW SHOULD YOUR TEAM USE THE AI?',
    step2Options: [
      {
        id: 'backend',
        label: 'Background Automation Only',
        desc: 'Runs automatically behind the scenes via email, WhatsApp, or webhooks',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'dashboard',
        label: 'Web Dashboard + AI Workflow',
        desc: 'Upload files, review AI results, and adjust rules from a web screen',
        costAdd: 1100,
        weeksAdd: 1.0
      },
      {
        id: 'mobile_ai',
        label: 'Mobile + Web AI App (Camera, Voice or Field Use)',
        desc: 'Dedicated Android/iOS + web app for photo scanning or field AI',
        costAdd: 3200,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'docs',
        label: 'Document, Invoice or PDF Data Extraction',
        desc: 'Turn messy PDFs, receipts, or forms into clean structured data',
        cost: 800,
        weeks: 0.75
      },
      {
        id: 'vision',
        label: 'Image or Camera Vision Analysis',
        desc: 'Identify objects, inspect photos, or verify visual proof automatically',
        cost: 1200,
        weeks: 1.0
      },
      {
        id: 'assistant',
        label: 'AI Customer Support or WhatsApp Assistant',
        desc: 'Answer FAQs, qualify leads, or route requests 24/7',
        cost: 900,
        weeks: 0.75
      },
      {
        id: 'connect',
        label: 'Connect to Your CRM, Slack or Database',
        desc: 'Push AI outputs straight into the tools your team already uses',
        cost: 750,
        weeks: 0.5
      },
      {
        id: 'review',
        label: 'Human Review & Approval Queue',
        desc: 'Let staff double-check low-confidence outputs before anything goes live',
        cost: 650,
        weeks: 0.5
      },
      {
        id: 'guardrails',
        label: 'Usage Tracking, Logs & Cost Guardrails',
        desc: 'Monitor accuracy, set token limits, and keep AI bills predictable',
        cost: 550,
        weeks: 0.5
      }
    ]
  }
}

const PRODUCT_ORDER = ['website', 'saas', 'marketplace', 'crm', 'ai']

const LEGACY_TYPE_ALIASES = {
  'b2b-saas': 'saas',
  'internal-crm': 'crm',
  'ai-workflow': 'ai'
}

const INCLUDED_ALWAYS = [
  'Mobile-friendly design',
  'Live production launch',
  'Weekly working demos',
  '100% code ownership'
]

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
})

export default function SaasMvpCalculator() {
  const [productType, setProductType] = useState('saas')
  const [platform, setPlatform] = useState(PRODUCT_CONFIGS.saas.defaultStep2)
  const [selectedFeatures, setSelectedFeatures] = useState(PRODUCT_CONFIGS.saas.defaultFeatures)
  const [copiedState, setCopiedState] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.search) return
    const params = new URLSearchParams(window.location.search)
    const rawType = params.get('type')
    const mappedType = LEGACY_TYPE_ALIASES[rawType] || rawType
    const nextType = mappedType && PRODUCT_CONFIGS[mappedType] ? mappedType : 'saas'
    const cfg = PRODUCT_CONFIGS[nextType]

    setProductType(nextType)

    const pPlat = params.get('platform')
    if (pPlat && cfg.step2Options.some((o) => o.id === pPlat)) {
      setPlatform(pPlat)
    } else {
      setPlatform(cfg.defaultStep2)
    }

    const pFeat = params.get('features')
    if (pFeat !== null) {
      const validIds = new Set(cfg.step3Options.map((f) => f.id))
      const parsed = pFeat.split(',').map((s) => s.trim()).filter((id) => validIds.has(id))
      setSelectedFeatures(parsed)
    } else {
      setSelectedFeatures(cfg.defaultFeatures)
    }
  }, [])

  const handleSelectProduct = (nextType) => {
    if (nextType === productType) return
    const nextCfg = PRODUCT_CONFIGS[nextType]
    if (!nextCfg) return

    setProductType(nextType)
    setPlatform(nextCfg.defaultStep2)
    setSelectedFeatures(nextCfg.defaultFeatures)
  }

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) => (
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    ))
  }

  const activeConfig = PRODUCT_CONFIGS[productType] || PRODUCT_CONFIGS.saas

  const estimate = useMemo(() => {
    const cfg = activeConfig
    const platObj = cfg.step2Options.find((p) => p.id === platform) || cfg.step2Options[0]
    const activeFeatureObjs = cfg.step3Options.filter((f) => selectedFeatures.includes(f.id))

    const featureCost = activeFeatureObjs.reduce((sum, f) => sum + f.cost, 0)
    const featureWeeks = activeFeatureObjs.reduce((sum, f) => sum + f.weeks, 0)

    const studioMidCost = cfg.baseCost + platObj.costAdd + featureCost
    const studioLow = Math.round((studioMidCost * 0.88) / 50) * 50
    const studioHigh = Math.round((studioMidCost * 1.15) / 50) * 50

    const rawWeeks = cfg.baseWeeks + platObj.weeksAdd + featureWeeks
    const totalWeeks = Math.max(1, Math.round(rawWeeks))
    const weekLow = Math.max(1, Math.round(rawWeeks - 0.5))
    const weekHigh = Math.max(weekLow + 1, Math.round(rawWeeks + 1.0))

    const agencyLow = Math.round((studioMidCost * 2.5) / 250) * 250
    const agencyHigh = Math.round((studioMidCost * 3.5) / 250) * 250
    const inHouseLow = Math.round((totalWeeks * 3500 + 6000) / 500) * 500
    const inHouseHigh = Math.round((totalWeeks * 5000 + 10000) / 500) * 500

    const stack = [...cfg.stackSummary]
    if (
      (platform === 'web_mobile' || platform === 'mobile_first' || platform === 'field_app' || platform === 'mobile_ai') &&
      !stack.includes('Flutter (Android & iOS)')
    ) {
      stack.push('Flutter (Android & iOS)')
    }
    if (selectedFeatures.includes('billing') || selectedFeatures.includes('payouts') || selectedFeatures.includes('checkout')) {
      stack.push('Stripe / Razorpay Payments')
    }
    if (selectedFeatures.includes('realtime') || selectedFeatures.includes('chat')) {
      stack.push('Redis Live Events')
    }
    if (
      (selectedFeatures.includes('ai') || selectedFeatures.includes('ai_match') || selectedFeatures.includes('ai_docs')) &&
      !stack.includes('LLM / Vision Pipeline')
    ) {
      stack.push('LLM / Vision Pipeline')
    }

    const midEnd = Math.max(2, totalWeeks - 1)
    const milestones = [
      {
        window: 'Week 1',
        title: cfg.id === 'website' ? 'Design Direction & Live Staging Link' : 'Architecture, Data Model & Staging Setup',
        detail: cfg.id === 'website'
          ? `Lock ${platObj.label.toLowerCase()}, mobile layout, and interactive staging preview.`
          : `Lock ${platObj.label.toLowerCase()}, database schema, user permissions, and live staging URL.`
      },
      {
        window: totalWeeks <= 2 ? 'Week 1–2' : totalWeeks <= 4 ? 'Weeks 2–3' : `Weeks 2–${midEnd}`,
        title: 'Core Build & Weekly Demos',
        detail: `Build ${cfg.label} with ${activeFeatureObjs.length > 0 ? activeFeatureObjs.map((f) => f.label).slice(0, 2).join(' + ') : 'your primary workflow'}, reviewed in weekly working demos.`
      },
      {
        window: `Week ${totalWeeks}`,
        title: 'QA Polish & Full Ownership Handover',
        detail: 'Cross-device testing, launch checklist, and 100% source code + cloud account transfer.'
      }
    ]

    return {
      cfg,
      platObj,
      activeFeatureObjs,
      studioLow,
      studioHigh,
      agencyLow,
      agencyHigh,
      inHouseLow,
      inHouseHigh,
      weekLow,
      weekHigh,
      displayRange: `${usd.format(studioLow)} – ${usd.format(studioHigh)}`,
      displayTimeline: `${weekLow} – ${weekHigh} ${weekHigh === 1 ? 'week' : 'weeks'}`,
      stack,
      milestones
    }
  }, [activeConfig, platform, selectedFeatures])

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams()
    params.set('type', productType)
    params.set('platform', platform)
    params.set('features', selectedFeatures.join(','))
    return `https://yorven.in/tools/saas-mvp-calculator?${params.toString()}`
  }, [productType, platform, selectedFeatures])

  const markdownSpec = useMemo(() => {
    const feats = estimate.activeFeatureObjs.length
      ? estimate.activeFeatureObjs.map((f) => `- ${f.label}`).join('\n')
      : '- Core baseline scope'
    return [
      `# Project Scope Estimate — ${estimate.cfg.label}`,
      '',
      `- **Setup:** ${estimate.platObj.label}`,
      `- **Yorven Fixed-Scope Estimate:** ${usd.format(estimate.studioLow)} – ${usd.format(estimate.studioHigh)} (${estimate.displayTimeline})`,
      `- **Tech Stack:** ${estimate.stack.join(' · ')}`,
      `- **Related Service:** https://yorven.in${estimate.cfg.serviceLink}`,
      '',
      '## Core Features Selected',
      feats,
      '',
      `Generated via Yorven Project Calculator: ${shareUrl}`
    ].join('\n')
  }, [estimate, shareUrl])

  const contactHref = useMemo(() => {
    const featSummary = estimate.activeFeatureObjs.length > 0
      ? ` Features: ${estimate.activeFeatureObjs.map((f) => f.label).join(', ')}.`
      : ''
    const summary = `Estimated via Yorven Calculator: ${estimate.cfg.label} (${estimate.platObj.label}).${featSummary} Benchmark: ${usd.format(estimate.studioLow)}-${usd.format(estimate.studioHigh)}, ${estimate.displayTimeline}.`
    return `/contact?type=${encodeURIComponent(estimate.cfg.contactType)}&summary=${encodeURIComponent(summary)}`
  }, [estimate])

  const handleCopy = async (kind, text) => {
    try {
      if (kind === 'link' && typeof window !== 'undefined') {
        const urlObj = new URL(shareUrl)
        window.history.replaceState(null, '', `${urlObj.pathname}${urlObj.search}`)
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text)
      }
      setCopiedState(kind)
      setTimeout(() => setCopiedState(''), 2400)
    } catch {
      setCopiedState(kind)
      setTimeout(() => setCopiedState(''), 2400)
    }
  }

  return (
    <article className="service-page container saas-calc-page">
      <header className="service-page-header">
        <Link to={activeConfig.serviceLink} className="cs-back-link">
          <ArrowLeft size={16} /> <span>Explore {activeConfig.serviceLabel}</span>
        </Link>

        <div className="service-hero-titles">
          <div className="cs-category-row">
            <span className="cs-meta-pill">Free Project Estimator</span>
            <span className="cs-meta-pill">Zero Login</span>
            <span className="cs-meta-pill">2026 Fixed-Price Benchmarks</span>
          </div>
          <h1 className="service-editorial-h1">Website, App &amp; SaaS Cost Calculator</h1>
          <p className="service-editorial-sub">
            3 quick steps: pick what you want to build, choose the setup, and check the features you need to see a transparent price range and launch timeline.
          </p>
        </div>
      </header>

      <section className="saas-calc-grid" aria-label="Interactive Project Cost Estimator">
        {/* Left: Dynamic 3-Step Controls */}
        <div className="saas-calc-controls">
          <div className="calc-group">
            <span className="cs-story-num">01 / WHAT ARE YOU LOOKING TO BUILD?</span>
            <div className="calc-option-grid">
              {PRODUCT_ORDER.map((id) => {
                const item = PRODUCT_CONFIGS[id]
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`calc-choice-btn ${productType === item.id ? 'is-selected' : ''}`}
                    onClick={() => handleSelectProduct(item.id)}
                    aria-pressed={productType === item.id}
                  >
                    <span>{item.label}</span>
                    <span className="calc-choice-desc">{item.desc}</span>
                    <small>From {usd.format(item.baseCost)}</small>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">{activeConfig.step2Heading}</span>
            <div className={`calc-option-grid ${activeConfig.step2Options.length === 2 ? 'cols-2' : ''}`}>
              {activeConfig.step2Options.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`calc-choice-btn ${platform === item.id ? 'is-selected' : ''}`}
                  onClick={() => setPlatform(item.id)}
                  aria-pressed={platform === item.id}
                >
                  <span>{item.label}</span>
                  <span className="calc-choice-desc">{item.desc}</span>
                  <small>
                    {item.costAdd === 0
                      ? 'Included baseline'
                      : `+${usd.format(item.costAdd)} · +${item.weeksAdd} wk${item.weeksAdd === 1 ? '' : 's'}`}
                  </small>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">03 / CORE FEATURES YOU NEED</span>
            <div className="calc-feature-list">
              {activeConfig.step3Options.map((feat) => {
                const checked = selectedFeatures.includes(feat.id)
                return (
                  <label key={feat.id} className={`calc-feature-row ${checked ? 'is-checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFeature(feat.id)}
                    />
                    <span className="calc-feature-text">
                      <span className="calc-feature-name">{feat.label}</span>
                      <span className="calc-choice-desc">{feat.desc}</span>
                    </span>
                    <span className="calc-feature-weight">
                      +{usd.format(feat.cost)} · +{feat.weeks} wk{feat.weeks !== 1 ? 's' : ''}
                    </span>
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Output Panel */}
        <aside className="saas-calc-output" aria-live="polite">
          <div className="calc-result-card">
            <span className="eyebrow">Yorven Fixed-Scope Estimate</span>
            <div className="calc-kpi-pair">
              <div>
                <small>Estimated Budget (USD)</small>
                <strong className="calc-kpi-value">{estimate.displayRange}</strong>
              </div>
              <div>
                <small>Estimated Timeline</small>
                <strong className="calc-kpi-value">{estimate.displayTimeline}</strong>
              </div>
            </div>
            <p className="calc-disclaimer">
              Directional planning estimate based on fixed-scope milestones—never hourly surprises.
            </p>

            <div className="calc-included-strip">
              <span className="calc-included-title">Included Free in Every Build</span>
              <div className="calc-included-list">
                {INCLUDED_ALWAYS.map((item) => (
                  <span key={item} className="calc-included-item">
                    <Check size={13} className="sh-check" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="calc-subblock">
              <h3>How We Build It (Tech Stack)</h3>
              <p className="calc-subnote">Modern, reliable tools with zero lock-in</p>
              <div className="caps-row">
                {estimate.stack.map((tech) => (
                  <span key={tech} className="caps-pill glass-pill">{tech}</span>
                ))}
              </div>
            </div>

            <div className="calc-subblock">
              <h3>Milestone Breakdown</h3>
              <ul className="sh-deliv-list">
                {estimate.milestones.map((ms) => (
                  <li key={ms.window}>
                    <Check size={14} className="sh-check" />
                    <span><b>{ms.window} — {ms.title}:</b> {ms.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="calc-subblock">
              <h3>How Yorven Compares</h3>
              <p className="calc-subnote">
                {productType === 'website'
                  ? 'What the same website typically costs with a traditional agency vs. DIY templates'
                  : 'What the same project typically costs if you hire an hourly agency or full-time staff instead'}
              </p>
              <div className="service-comparison-wrap">
                <table className="service-comparison-table">
                  <thead>
                    <tr>
                      <th>Option</th>
                      <th>Est. Cost</th>
                      <th>First Working Demo</th>
                      <th>Ownership &amp; Billing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Yorven (Fixed Price)</th>
                      <td>{usd.format(estimate.studioLow)}–{usd.format(estimate.studioHigh)}</td>
                      <td>Week 1</td>
                      <td>You own 100% of the code</td>
                    </tr>
                    <tr>
                      <th scope="row">Typical Hourly Agency</th>
                      <td>{usd.format(estimate.agencyLow)}–{usd.format(estimate.agencyHigh)}</td>
                      <td>Weeks 4–6</td>
                      <td>Billed by the hour (costs can grow)</td>
                    </tr>
                    <tr>
                      <th scope="row">{productType === 'website' ? 'DIY Templates (Wix / Webflow)' : 'Hiring Full-Time Staff (2 Developers)'}</th>
                      <td>{productType === 'website' ? 'Lower upfront, ongoing monthly fees' : `${usd.format(estimate.inHouseLow)}–${usd.format(estimate.inHouseHigh)}`}</td>
                      <td>{productType === 'website' ? 'Slow to customize & scale' : 'Weeks 6–10+'}</td>
                      <td>{productType === 'website' ? 'Template limits & monthly subscriptions' : 'Monthly payroll + weeks spent hiring'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="calc-utility-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => handleCopy('link', shareUrl)}
              >
                <Share2 size={15} />
                <span>{copiedState === 'link' ? 'Shareable link copied' : 'Copy shareable link'}</span>
              </button>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => handleCopy('md', markdownSpec)}
              >
                <Copy size={15} />
                <span>{copiedState === 'md' ? 'Markdown spec copied' : 'Copy Markdown spec'}</span>
              </button>
            </div>

            <div className="calc-primary-cta">
              <Link to={contactHref} className="button button-green cs-cta-btn">
                Lock this scope with Yorven <ArrowUpRight size={16} />
              </Link>
              <div className="calc-inline-links">
                <Link to={activeConfig.serviceLink}>{activeConfig.serviceLabel}</Link>
                <Link to="/work/payper-ai">PayperAI case study</Link>
                <Link to="/insights/saas-mvp-what-to-build-first">What to build first</Link>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {/* Below-the-Fold Methodology Table (Static Prerendered HTML) */}
      <section className="service-deliverables-block" aria-label="Transparent Estimation Methodology">
        <span className="eyebrow">Methodology</span>
        <h2 className="service-section-h2">How platform choice and core features affect project cost</h2>
        <div className="service-comparison-wrap">
          <table className="service-comparison-table">
            <thead>
              <tr>
                <th scope="col">Cost Driver</th>
                <th scope="col">Typical Impact</th>
                <th scope="col">Why It Affects Engineering Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Business Website vs. Custom Web App</th>
                <td>From $750 vs. $2,200+</td>
                <td>Websites focus on responsive pages and SEO; web apps add user logins, databases, and workflows.</td>
              </tr>
              <tr>
                <th scope="row">Web Browser vs. Android &amp; iOS Mobile App</th>
                <td>+$2,400–$3,600 · +2.5–3.5 wks</td>
                <td>Mobile apps require compiled Flutter screens, offline caching, device permissions, and store releases.</td>
              </tr>
              <tr>
                <th scope="row">Accounts, Payments &amp; Admin Dashboards</th>
                <td>+$650–$1,000 per module</td>
                <td>Each workflow adds role permissions, idempotent payment webhooks, and validation edge cases.</td>
              </tr>
              <tr>
                <th scope="row">AI &amp; Automation Pipelines</th>
                <td>+$800–$1,400 · +0.75–1.0 wk</td>
                <td>Requires structured schema parsing, prompt/vision guardrails, latency tuning, and deterministic fallbacks.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 Buyer FAQs */}
      <section className="service-deliverables-block" aria-label="Project Cost Calculator FAQs">
        <span className="eyebrow">FAQ</span>
        <h2 className="service-section-h2">Common budgeting &amp; scoping questions</h2>
        <div className="service-deliverables-grid">
          {SAAS_MVP_CALCULATOR_FAQS.map((faq, idx) => (
            <div key={idx} className="service-deliv-card">
              <h3 className="sec-title" style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{faq.q}</h3>
              <p className="sd-text">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="service-page-footer">
        <div className="cs-contact-banner">
          <div>
            <h2>Need a fixed-price written plan for your project?</h2>
            <p className="body-copy">
              Share your goals and receive a clear milestone breakdown, timeline, and fixed USD quote before writing code.
            </p>
          </div>
          <Link to={contactHref} className="button button-green cs-cta-btn">
            <FileText size={16} /> Book a scoping call <ArrowUpRight size={16} />
          </Link>
        </div>
      </footer>
    </article>
  )
}
