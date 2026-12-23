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
    baseCost: 1000,
    baseWeeks: 1.5,
    defaultStep2: 'business',
    serviceLink: '/services/websites',
    serviceLabel: 'Custom website service',
    contactType: 'Website Design & Development',
    stackSummary: ['React + Vite', 'Responsive Mobile UI', 'Technical SEO & Schema'],
    includedInBase: [
      'Custom mobile-friendly design',
      'Contact & lead inquiry form',
      'Google SEO & speed setup',
      'Analytics setup',
      'Live launch & 100% code ownership'
    ],
    step2Heading: '02 / HOW MANY PAGES DO YOU NEED?',
    step2Options: [
      {
        id: 'landing',
        label: 'Single-Page Launch Site',
        desc: '1 focused page built to explain your offer and get leads',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'business',
        label: 'Full Business Website (5–8 Pages)',
        desc: 'Home, Services, About, Work & Contact pages',
        costAdd: 500,
        weeksAdd: 0.5
      },
      {
        id: 'growth',
        label: 'Multi-Page Site + Blog / CMS (10+ Pages)',
        desc: 'Includes an easy editor to publish blogs or updates yourself',
        costAdd: 1200,
        weeksAdd: 1.5
      }
    ],
    step3Options: [
      {
        id: 'store',
        label: 'Online Store / Paid Checkout',
        desc: 'Sell products or accept direct online orders',
        cost: 700,
        weeks: 0.75
      },
      {
        id: 'booking',
        label: 'WhatsApp & Calendar Booking',
        desc: 'Let visitors book calls or message you on WhatsApp',
        cost: 250,
        weeks: 0.25
      },
      {
        id: 'motion',
        label: 'Custom Animations & Interactive Visuals',
        desc: 'Polished scroll transitions and interactive sections',
        cost: 450,
        weeks: 0.5
      },
      {
        id: 'copy',
        label: 'Full Copywriting (We Write All Page Text)',
        desc: 'Conversion-focused headlines and page copy',
        cost: 400,
        weeks: 0.5
      },
      {
        id: 'lang',
        label: 'Multi-Language Support',
        desc: 'Run your website in 2+ languages',
        cost: 350,
        weeks: 0.5
      }
    ]
  },
  saas: {
    id: 'saas',
    label: 'Customer Software / SaaS App',
    desc: 'An online product customers sign up and pay to use',
    baseCost: 4000,
    baseWeeks: 4.0,
    defaultStep2: 'web',
    serviceLink: '/services/saas-development',
    serviceLabel: 'SaaS development service',
    contactType: 'Web Application / SaaS MVP',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    includedInBase: [
      'User sign-up, logins & team roles',
      'Online payments & monthly subscriptions (Stripe / Razorpay)',
      'Your main product workflow',
      'Admin dashboard',
      'Weekly working demos & 100% code ownership'
    ],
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
        costAdd: 3000,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'ai',
        label: 'AI Features (Smart Replies, Summaries or Doc Reading)',
        desc: 'Add automated summaries, smart replies, or document extraction',
        cost: 1200,
        weeks: 1.0
      },
      {
        id: 'apis',
        label: 'Connect External Apps (WhatsApp, Accounting, CRM APIs)',
        desc: 'Sync data cleanly with third-party tools your customers use',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'chat',
        label: 'Live In-App Chat or Real-Time Tracking',
        desc: 'Instant messaging, live status feeds, or real-time alerts',
        cost: 850,
        weeks: 0.5
      },
      {
        id: 'site',
        label: 'Separate Marketing Website',
        desc: 'Dedicated SEO homepage to bring in new sign-ups',
        cost: 750,
        weeks: 0.5
      }
    ]
  },
  marketplace: {
    id: 'marketplace',
    label: 'Marketplace or Booking Platform',
    desc: 'Connect buyers & sellers, or launch a dedicated Android & iOS app',
    baseCost: 4800,
    baseWeeks: 5.0,
    defaultStep2: 'mobile_first',
    serviceLink: '/services/mobile-app-development',
    serviceLabel: 'Mobile app service',
    contactType: 'Mobile Application (iOS & Android)',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    includedInBase: [
      'Separate buyer & seller accounts and dashboards',
      'Listings, search & booking/order flow',
      'In-app checkout & seller payouts',
      'Ratings, reviews & admin panel',
      'Weekly demos & 100% code ownership'
    ],
    step2Heading: '02 / WHERE WILL PEOPLE USE IT?',
    step2Options: [
      {
        id: 'web',
        label: 'Web Platform Only',
        desc: 'Mobile-friendly browser marketplace for buyers & sellers',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'mobile_first',
        label: 'Mobile App (Android & iOS) + Web Admin',
        desc: 'Dedicated Flutter app for Google Play & App Store plus admin panel',
        costAdd: 2000,
        weeksAdd: 2.0
      },
      {
        id: 'web_mobile',
        label: 'Full Web + Mobile App (Android & iOS)',
        desc: 'Complete web platform alongside Android & iOS apps',
        costAdd: 3200,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'maps',
        label: 'Maps, Nearby Search & GPS Tracking',
        desc: 'Location-based discovery, pins, or GPS check-ins',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'chat',
        label: 'Live Buyer–Seller Chat',
        desc: 'Direct in-app messaging with instant push notifications',
        cost: 850,
        weeks: 0.5
      },
      {
        id: 'ai_match',
        label: 'AI Smart Matching or Photo Scanning',
        desc: 'Personalized matching or camera-based item verification',
        cost: 1200,
        weeks: 1.0
      },
      {
        id: 'currency',
        label: 'Multi-Currency / Multi-Language Support',
        desc: 'Serve buyers and sellers across regions and currencies',
        cost: 600,
        weeks: 0.5
      },
      {
        id: 'site',
        label: 'Separate Marketing Website',
        desc: 'SEO landing site to attract buyers and onboard sellers',
        cost: 750,
        weeks: 0.5
      }
    ]
  },
  crm: {
    id: 'crm',
    label: 'Business & Client Portal (CRM)',
    desc: 'Track leads, invoices, staff, or daily operations in one place',
    baseCost: 3500,
    baseWeeks: 3.5,
    defaultStep2: 'internal',
    serviceLink: '/services/custom-crm-development',
    serviceLabel: 'Custom CRM service',
    contactType: 'Custom CRM / Operations Portal',
    stackSummary: ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase'],
    includedInBase: [
      'Staff logins & role permissions',
      'Custom lead, client or order pipeline',
      'Invoicing & daily operations dashboard',
      'Exportable CSV / PDF reports',
      'Weekly demos & 100% code ownership'
    ],
    step2Heading: '02 / WHO WILL LOG IN TO THIS PORTAL?',
    step2Options: [
      {
        id: 'internal',
        label: 'Internal Team Web Portal',
        desc: 'Built for your staff and managers on desktop or phone browsers',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'client_portal',
        label: 'Team Portal + Customer Login Portal',
        desc: 'Let your clients log in to view orders, invoices, or status',
        costAdd: 1000,
        weeksAdd: 1.0
      },
      {
        id: 'field_app',
        label: 'Web Portal + Field Staff Mobile App (Android & iOS)',
        desc: 'For on-site teams updating jobs or deliveries on mobile',
        costAdd: 2800,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'sync',
        label: 'WhatsApp, Email & Accounting Software Sync',
        desc: 'Connect your portal to WhatsApp, Gmail, QuickBooks, or Xero',
        cost: 850,
        weeks: 0.75
      },
      {
        id: 'migration',
        label: 'Import Old Data from Spreadsheets or Previous CRM',
        desc: 'Cleanly migrate your existing customer and order history',
        cost: 500,
        weeks: 0.5
      },
      {
        id: 'ai_docs',
        label: 'AI Document / Bill Reading & Auto-Fill',
        desc: 'Extract data from PDFs, bills, or emails automatically',
        cost: 1100,
        weeks: 1.0
      },
      {
        id: 'followups',
        label: 'Automated Payment Follow-Ups & Alerts',
        desc: 'Send scheduled reminders for overdue invoices or pending tasks',
        cost: 600,
        weeks: 0.5
      }
    ]
  },
  ai: {
    id: 'ai',
    label: 'AI Tool & Automation',
    desc: 'Automate repetitive tasks, scan documents, or run smart AI workflows',
    baseCost: 2200,
    baseWeeks: 2.5,
    defaultStep2: 'dashboard',
    serviceLink: '/services/ai-automation-systems',
    serviceLabel: 'AI automation service',
    contactType: 'AI Automation System',
    stackSummary: ['Node.js Workers', 'LLM / Vision Pipeline', 'PostgreSQL + Redis'],
    includedInBase: [
      'Complete core AI workflow (text, PDF, or data processing)',
      'Safety guardrails & reliable fallbacks',
      'Usage logs & cost controls',
      'Live API/webhook trigger & 100% code ownership'
    ],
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
        desc: 'Upload files, review AI outputs, and adjust rules from a web screen',
        costAdd: 900,
        weeksAdd: 1.0
      },
      {
        id: 'mobile_ai',
        label: 'Mobile + Web AI App (Android & iOS)',
        desc: 'Dedicated app for camera scanning or on-the-go field AI',
        costAdd: 2800,
        weeksAdd: 2.5
      }
    ],
    step3Options: [
      {
        id: 'vision',
        label: 'Camera / Photo Vision Scanning',
        desc: 'Inspect photos, verify items, or read labels automatically',
        cost: 1100,
        weeks: 1.0
      },
      {
        id: 'bot',
        label: 'WhatsApp or Customer Support AI Bot',
        desc: 'Answer FAQs, qualify leads, or route requests 24/7',
        cost: 850,
        weeks: 0.75
      },
      {
        id: 'sync',
        label: 'Sync Outputs to Your Existing CRM / ERP / Slack',
        desc: 'Push structured AI outputs straight into daily team tools',
        cost: 700,
        weeks: 0.5
      },
      {
        id: 'review',
        label: 'Human Approval Queue Before Actions Go Live',
        desc: 'Let staff double-check low-confidence outputs in one click',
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

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
})

export default function SaasMvpCalculator() {
  const [productType, setProductType] = useState('saas')
  const [platform, setPlatform] = useState(PRODUCT_CONFIGS.saas.defaultStep2)
  const [selectedFeatures, setSelectedFeatures] = useState([])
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
      setSelectedFeatures([])
    }
  }, [])

  const handleSelectProduct = (nextType) => {
    if (nextType === productType) return
    const nextCfg = PRODUCT_CONFIGS[nextType]
    if (!nextCfg) return

    setProductType(nextType)
    setPlatform(nextCfg.defaultStep2)
    setSelectedFeatures([])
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
    const studioLow = Math.round((studioMidCost * 0.90) / 50) * 50
    const studioHigh = Math.round((studioMidCost * 1.12) / 50) * 50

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
    if (cfg.id === 'saas' || cfg.id === 'marketplace' || selectedFeatures.includes('store')) {
      stack.push('Stripe / Razorpay Payments')
    }
    if (selectedFeatures.includes('chat')) {
      stack.push('Redis Live Events')
    }
    if (
      (selectedFeatures.includes('ai') || selectedFeatures.includes('ai_match') || selectedFeatures.includes('ai_docs') || selectedFeatures.includes('vision')) &&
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
        detail: `Build ${cfg.label} with ${activeFeatureObjs.length > 0 ? activeFeatureObjs.map((f) => f.label).slice(0, 2).join(' + ') : 'your complete base build'}, reviewed in weekly working demos.`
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
    if (selectedFeatures.length > 0) {
      params.set('features', selectedFeatures.join(','))
    }
    return `https://yorven.in/tools/saas-mvp-calculator?${params.toString()}`
  }, [productType, platform, selectedFeatures])

  const markdownSpec = useMemo(() => {
    const baseItems = estimate.cfg.includedInBase.map((item) => `- ${item}`).join('\n')
    const feats = estimate.activeFeatureObjs.length
      ? estimate.activeFeatureObjs.map((f) => `- ${f.label}`).join('\n')
      : '- None (all essentials covered in base price)'
    return [
      `# Project Scope Estimate — ${estimate.cfg.label}`,
      '',
      `- **Setup:** ${estimate.platObj.label}`,
      `- **Yorven Fixed-Scope Estimate:** ${usd.format(estimate.studioLow)} – ${usd.format(estimate.studioHigh)} (${estimate.displayTimeline})`,
      `- **Tech Stack:** ${estimate.stack.join(' · ')}`,
      `- **Related Service:** https://yorven.in${estimate.cfg.serviceLink}`,
      '',
      '## Already Included in Base Price',
      baseItems,
      '',
      '## Optional Extras Selected',
      feats,
      '',
      `Generated via Yorven Project Calculator: ${shareUrl}`
    ].join('\n')
  }, [estimate, shareUrl])

  const contactHref = useMemo(() => {
    const featSummary = estimate.activeFeatureObjs.length > 0
      ? ` Extras: ${estimate.activeFeatureObjs.map((f) => f.label).join(', ')}.`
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
            Pick what you want to build, choose your setup, and add any optional extras—every base price already covers all essentials with zero hidden fees.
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
                      ? 'Included'
                      : `+${usd.format(item.costAdd)} · +${item.weeksAdd} wk${item.weeksAdd === 1 ? '' : 's'}`}
                  </small>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">03 / OPTIONAL EXTRAS — SKIP IF NOT NEEDED</span>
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
              <span className="calc-included-title">Already Included in Your Base Price</span>
              <div className="calc-included-list">
                {activeConfig.includedInBase.map((item) => (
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
                      <th>First Working Version</th>
                      <th>Ownership &amp; Billing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Yorven (Fixed Price)</th>
                      <td data-label="Est. Cost">{usd.format(estimate.studioLow)}–{usd.format(estimate.studioHigh)}</td>
                      <td data-label="First Working Version">Week 1</td>
                      <td data-label="Ownership & Billing">You own 100% of the code</td>
                    </tr>
                    <tr>
                      <th scope="row">Typical Hourly Agency</th>
                      <td data-label="Est. Cost">{usd.format(estimate.agencyLow)}–{usd.format(estimate.agencyHigh)}</td>
                      <td data-label="First Working Version">Weeks 4–6</td>
                      <td data-label="Ownership & Billing">Billed by the hour (costs can grow)</td>
                    </tr>
                    <tr>
                      <th scope="row">{productType === 'website' ? 'DIY Templates (Wix / Webflow)' : 'Hiring Full-Time Staff (2 Developers)'}</th>
                      <td data-label="Est. Cost">{productType === 'website' ? 'Ongoing monthly fees' : `${usd.format(estimate.inHouseLow)}–${usd.format(estimate.inHouseHigh)}`}</td>
                      <td data-label="First Working Version">{productType === 'website' ? 'Harder to customize & rank' : 'Weeks 6–10+'}</td>
                      <td data-label="Ownership & Billing">{productType === 'website' ? 'Template limits & monthly subscriptions' : 'Monthly salaries + weeks spent hiring'}</td>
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
        <h2 className="service-section-h2">How complete base builds and optional extras shape cost</h2>
        <div className="service-comparison-wrap">
          <table className="service-comparison-table">
            <thead>
              <tr>
                <th scope="col">Cost Driver</th>
                <th scope="col">Typical Impact</th>
                <th scope="col">What Is Already Included vs. Optional</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Business Website vs. SaaS Web App</th>
                <td data-label="Typical Impact">From $1,000 vs. $4,000+</td>
                <td data-label="Included vs. Optional">Websites include SEO, forms &amp; analytics; SaaS base builds include logins, Stripe/Razorpay billing &amp; admin.</td>
              </tr>
              <tr>
                <th scope="row">Web Browser vs. Android &amp; iOS Mobile App</th>
                <td data-label="Typical Impact">+$2,000–$3,200 · +2.0–3.0 wks</td>
                <td data-label="Included vs. Optional">Mobile apps require compiled Flutter screens, offline caching, device permissions, and store releases.</td>
              </tr>
              <tr>
                <th scope="row">Marketplace &amp; Custom CRM Bases</th>
                <td data-label="Typical Impact">$4,800 vs. $3,500 base</td>
                <td data-label="Included vs. Optional">Marketplaces include buyer/seller payouts &amp; reviews; CRMs include pipelines, invoicing &amp; CSV/PDF exports.</td>
              </tr>
              <tr>
                <th scope="row">Optional AI &amp; Vision Add-Ons</th>
                <td data-label="Typical Impact">+$1,100–$1,200 · +1.0 wk</td>
                <td data-label="Included vs. Optional">Requires structured schema parsing, prompt/vision guardrails, latency tuning, and deterministic fallbacks.</td>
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
