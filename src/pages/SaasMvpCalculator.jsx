import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Copy, FileText, Share2 } from 'lucide-react'
import { SAAS_MVP_CALCULATOR_FAQS } from '../data/calculatorFaqs.js'

export { SAAS_MVP_CALCULATOR_FAQS }

export const PRODUCT_CONFIGS = {
  website: {
    id: 'website',
    label: 'Business Website',
    desc: 'Company site, landing page, or online store',
    baseTitle: 'Complete Website Base Build',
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
      'Basic Google SEO & speed setup',
      'Analytics setup',
      'Live launch & 100% code ownership'
    ],
    step2Heading: '02 / HOW MANY PAGES DO YOU NEED?',
    step2Options: [
      {
        id: 'landing',
        label: 'Single-Page Launch Site',
        desc: '1 focused page built to capture leads',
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
        desc: 'Publish blogs and updates yourself anytime',
        costAdd: 1200,
        weeksAdd: 1.5
      }
    ],
    step3Options: [
      {
        id: 'store',
        label: 'Online Store / Paid Checkout',
        desc: 'Accept direct online product orders and cards',
        cost: 700,
        weeks: 0.75
      },
      {
        id: 'booking',
        label: 'WhatsApp & Calendar Booking',
        desc: 'Let visitors book calls or message WhatsApp',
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
        desc: 'Clear headlines and conversion-focused page copy',
        cost: 400,
        weeks: 0.5
      },
      {
        id: 'lang',
        label: 'Multi-Language Support',
        desc: 'Serve visitors in 2 or more languages',
        cost: 350,
        weeks: 0.5
      }
    ]
  },
  saas: {
    id: 'saas',
    label: 'Subscription Software (SaaS)',
    desc: 'Web or mobile product customers pay to use',
    baseTitle: 'Complete SaaS Base Build',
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
        desc: 'Runs in any phone or desktop browser',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'web_mobile',
        label: 'Web + Mobile App (Android & iOS)',
        desc: 'Adds Google Play & Apple App Store apps',
        costAdd: 3000,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'ai',
        label: 'AI Features (Smart Replies, Summaries or Doc Reading)',
        desc: 'Automated summaries, smart replies, or PDF extraction',
        cost: 1200,
        weeks: 1.0
      },
      {
        id: 'apis',
        label: 'Connect External Apps (WhatsApp, Accounting, CRM APIs)',
        desc: 'Sync data with tools your customers already use',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'chat',
        label: 'Live In-App Chat or Real-Time Tracking',
        desc: 'Instant messaging, live feeds, or status alerts',
        cost: 850,
        weeks: 0.5
      },
      {
        id: 'site',
        label: 'Separate Marketing Website',
        desc: 'Dedicated SEO homepage to drive new sign-ups',
        cost: 750,
        weeks: 0.5
      }
    ]
  },
  marketplace: {
    id: 'marketplace',
    label: 'Marketplace or Booking Platform',
    desc: 'Connect buyers and sellers, or book services',
    baseTitle: 'Complete Marketplace Base Build',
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
        desc: 'Flutter Play & App Store apps + admin',
        costAdd: 2000,
        weeksAdd: 2.0
      },
      {
        id: 'web_mobile',
        label: 'Full Web + Mobile App (Android & iOS)',
        desc: 'Full browser marketplace plus Android & iOS apps',
        costAdd: 3200,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'maps',
        label: 'Maps, Nearby Search & GPS Tracking',
        desc: 'Location discovery, map pins, or GPS check-ins',
        cost: 800,
        weeks: 0.5
      },
      {
        id: 'chat',
        label: 'Live Buyer–Seller Chat',
        desc: 'Direct in-app messaging with push notifications',
        cost: 850,
        weeks: 0.5
      },
      {
        id: 'ai_match',
        label: 'AI Smart Matching or Photo Scanning',
        desc: 'Smart matching or camera-based item verification',
        cost: 1200,
        weeks: 1.0
      },
      {
        id: 'currency',
        label: 'Multi-Currency / Multi-Language Support',
        desc: 'Serve buyers and sellers across multiple regions',
        cost: 600,
        weeks: 0.5
      },
      {
        id: 'site',
        label: 'Separate Marketing Website',
        desc: 'SEO landing site to attract new users',
        cost: 750,
        weeks: 0.5
      }
    ]
  },
  crm: {
    id: 'crm',
    label: 'Internal CRM / Client Portal',
    desc: 'Manage leads, invoices, jobs, and staff',
    baseTitle: 'Complete CRM Portal Base Build',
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
        desc: 'Built for staff on desktop or phone browsers',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'client_portal',
        label: 'Team Portal + Customer Login Portal',
        desc: 'Clients log in to track orders or invoices',
        costAdd: 1000,
        weeksAdd: 1.0
      },
      {
        id: 'field_app',
        label: 'Web Portal + Field Staff Mobile App (Android & iOS)',
        desc: 'On-site teams update jobs from mobile apps',
        costAdd: 2800,
        weeksAdd: 3.0
      }
    ],
    step3Options: [
      {
        id: 'sync',
        label: 'WhatsApp, Email & Accounting Software Sync',
        desc: 'Connect WhatsApp, Gmail, QuickBooks, or Xero',
        cost: 850,
        weeks: 0.75
      },
      {
        id: 'migration',
        label: 'Import Old Data from Spreadsheets or Previous CRM',
        desc: 'Cleanly migrate existing customer and order history',
        cost: 500,
        weeks: 0.5
      },
      {
        id: 'ai_docs',
        label: 'AI Document / Bill Reading & Auto-Fill',
        desc: 'Extract data from PDFs and bills automatically',
        cost: 1100,
        weeks: 1.0
      },
      {
        id: 'followups',
        label: 'Automated Payment Follow-Ups & Alerts',
        desc: 'Send scheduled reminders for overdue invoices',
        cost: 600,
        weeks: 0.5
      }
    ]
  },
  ai: {
    id: 'ai',
    label: 'AI Tool & Automation',
    desc: 'Automate documents, support, or repetitive ops',
    baseTitle: 'Complete AI System Base Build',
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
        desc: 'Runs behind the scenes via email or webhooks',
        costAdd: 0,
        weeksAdd: 0
      },
      {
        id: 'dashboard',
        label: 'Web Dashboard + AI Workflow',
        desc: 'Upload files, review outputs, and adjust rules',
        costAdd: 900,
        weeksAdd: 1.0
      },
      {
        id: 'mobile_ai',
        label: 'Mobile + Web AI App (Android & iOS)',
        desc: 'Dedicated app for camera or field AI',
        costAdd: 2800,
        weeksAdd: 2.5
      }
    ],
    step3Options: [
      {
        id: 'vision',
        label: 'Camera / Photo Vision Scanning',
        desc: 'Inspect photos, verify items, or read labels',
        cost: 1100,
        weeks: 1.0
      },
      {
        id: 'bot',
        label: 'WhatsApp or Customer Support AI Bot',
        desc: 'Answer FAQs and qualify leads 24/7',
        cost: 850,
        weeks: 0.75
      },
      {
        id: 'sync',
        label: 'Sync Outputs to Your Existing CRM / ERP / Slack',
        desc: 'Push structured AI results into team tools',
        cost: 700,
        weeks: 0.5
      },
      {
        id: 'review',
        label: 'Human Approval Queue Before Actions Go Live',
        desc: 'Let staff approve uncertain outputs in 1 click',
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
      studioMidCost,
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
      ? estimate.activeFeatureObjs.map((f) => `- ${f.label} (+${usd.format(f.cost)})`).join('\n')
      : '- None (all essentials covered in base price)'
    return [
      `# Project Scope Estimate — ${estimate.cfg.label}`,
      '',
      `- **Base Build:** ${estimate.cfg.baseTitle} (${usd.format(estimate.cfg.baseCost)})`,
      `- **Setup:** ${estimate.platObj.label} (${estimate.platObj.costAdd === 0 ? 'Included' : `+${usd.format(estimate.platObj.costAdd)}`})`,
      `- **Estimated Midpoint:** ${usd.format(estimate.studioMidCost)}`,
      `- **Yorven Fixed-Scope Range (-10% / +12%):** ${usd.format(estimate.studioLow)} – ${usd.format(estimate.studioHigh)} (${estimate.displayTimeline})`,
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

  const scrollToBreakdown = () => {
    if (typeof document === 'undefined') return
    const target = document.getElementById('calc-results-panel')
    if (!target) return
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -88, duration: 0.7 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
            Pick what you want to build, choose your setup, and add any optional extras—every base price already covers all essentials.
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
                    <span className="calc-choice-title">{item.label}</span>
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
                  <span className="calc-choice-title">{item.label}</span>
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
                  <button
                    key={feat.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    className={`calc-feature-btn ${checked ? 'is-checked' : ''}`}
                    onClick={() => toggleFeature(feat.id)}
                  >
                    <span className={`calc-check-box ${checked ? 'is-checked' : ''}`} aria-hidden="true">
                      {checked && <Check size={14} strokeWidth={2.75} />}
                    </span>
                    <span className="calc-feature-text">
                      <span className="calc-feature-name">{feat.label}</span>
                      <span className="calc-choice-desc">{feat.desc}</span>
                    </span>
                    <span className="calc-feature-weight">
                      +{usd.format(feat.cost)} · +{feat.weeks} wk{feat.weeks !== 1 ? 's' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Output Panel */}
        <aside id="calc-results-panel" className="saas-calc-output" aria-live="polite">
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

            {/* Itemized Price Breakdown */}
            <div className="calc-breakdown-box">
              <span className="calc-breakdown-title">How Your Estimate Is Calculated</span>
              <ul className="calc-breakdown-list">
                <li>
                  <span>{activeConfig.baseTitle} ({activeConfig.baseWeeks} wks)</span>
                  <strong>{usd.format(activeConfig.baseCost)}</strong>
                </li>
                <li>
                  <span>
                    {estimate.platObj.label}
                    {estimate.platObj.weeksAdd > 0 ? ` (+${estimate.platObj.weeksAdd} wks)` : ''}
                  </span>
                  <strong>
                    {estimate.platObj.costAdd === 0
                      ? 'Included ($0)'
                      : `+${usd.format(estimate.platObj.costAdd)}`}
                  </strong>
                </li>
                {estimate.activeFeatureObjs.map((feat) => (
                  <li key={feat.id}>
                    <span>{feat.label} (+{feat.weeks} wk{feat.weeks !== 1 ? 's' : ''})</span>
                    <strong>+{usd.format(feat.cost)}</strong>
                  </li>
                ))}
                <li className="calc-breakdown-total">
                  <span>Estimated Midpoint ({usd.format(estimate.studioMidCost)}) → Fixed-Scope Range (-10% / +12%)</span>
                  <strong>{estimate.displayRange}</strong>
                </li>
              </ul>
            </div>

            <div className="calc-included-strip">
              <span className="calc-included-title">Already Included in Your Base Price</span>
              <div className="calc-included-list">
                {activeConfig.includedInBase.map((item) => (
                  <span key={item} className="calc-included-item">
                    <Check size={14} className="sh-check" />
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
                  ? 'Same website with a traditional agency vs. DIY templates'
                  : 'Same project with an hourly agency or full-time staff'}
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

      {/* Sticky Mobile Summary Bar (<= 980px only) */}
      <div className="calc-mobile-sticky-bar" role="region" aria-label="Live Estimate Summary">
        <div className="calc-mobile-sticky-meta">
          <strong>{estimate.displayRange}</strong>
          <span>{estimate.displayTimeline}</span>
        </div>
        <button
          type="button"
          className="button button-green calc-mobile-sticky-btn"
          onClick={scrollToBreakdown}
        >
          <span>View Breakdown</span>
          <ArrowDown size={15} />
        </button>
      </div>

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
