import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Copy, FileText, Plus, Share2 } from 'lucide-react'
import { SAAS_MVP_CALCULATOR_FAQS } from '../data/calculatorFaqs.js'

export { SAAS_MVP_CALCULATOR_FAQS }

export const PRODUCT_CONFIGS = {
  website: {
    id: 'website',
    label: 'Business Website',
    shortName: 'Business Website',
    startingFrom: '$500',
    defaultTier: 'business',
    serviceLink: '/services/websites',
    serviceLabel: 'Custom website service',
    contactType: 'Website Design & Development',
    includedInBase: [
      'Custom mobile-friendly design',
      'Contact & lead inquiry form',
      'Basic technical SEO & speed setup',
      'Analytics & live launch',
      '100% code ownership'
    ],
    tiers: [
      { id: 'landing', label: 'Simple Site (1–4 pages)', low: 500, high: 800, timeline: '10–15 days', inHouseWeeks: 2 },
      { id: 'business', label: 'Full Custom Website (5–10 pages)', low: 1300, high: 1700, timeline: '2–4 weeks', inHouseWeeks: 3 },
      { id: 'growth', label: 'Multi-Page Site + Blog / Store', low: 1800, high: 2500, timeline: '3–5 weeks', inHouseWeeks: 4 }
    ]
  },
  ai: {
    id: 'ai',
    label: 'AI Tool & Automation',
    shortName: 'AI Tool',
    startingFrom: '$1,000',
    defaultTier: 'dashboard',
    serviceLink: '/services/ai-automation-systems',
    serviceLabel: 'AI automation service',
    contactType: 'AI Automation System',
    includedInBase: [
      'Core AI workflow (text, PDF, or data)',
      'Safety guardrails & fallbacks',
      'Usage logs & cost limits',
      'API/webhook trigger & 100% code ownership'
    ],
    tiers: [
      { id: 'backend', label: 'Background Automation', low: 1000, high: 1500, timeline: '2–3 weeks', inHouseWeeks: 3 },
      { id: 'dashboard', label: 'Web Dashboard + AI Workflow', low: 1600, high: 2200, timeline: '3–4 weeks', inHouseWeeks: 4 },
      { id: 'mobile_ai', label: 'Web + Mobile AI App (Android & iOS)', low: 2800, high: 3600, timeline: '5–7 weeks', inHouseWeeks: 6 }
    ]
  },
  crm: {
    id: 'crm',
    label: 'Internal CRM / Client Portal',
    shortName: 'CRM',
    startingFrom: '$1,600',
    defaultTier: 'internal',
    serviceLink: '/services/custom-crm-development',
    serviceLabel: 'Custom CRM service',
    contactType: 'Custom CRM / Operations Portal',
    includedInBase: [
      'Staff logins & permissions',
      'Custom lead, client or order pipeline',
      'Invoicing & ops dashboard',
      'CSV / PDF report exports',
      'Weekly demos & 100% code ownership'
    ],
    tiers: [
      { id: 'internal', label: 'Internal Team Portal', low: 1600, high: 2200, timeline: '3–4 weeks', inHouseWeeks: 4 },
      { id: 'client_portal', label: 'Team + Customer Login Portal', low: 2300, high: 3000, timeline: '4–5 weeks', inHouseWeeks: 5 },
      { id: 'field_app', label: 'Web Portal + Field Mobile App (Android & iOS)', low: 3400, high: 4400, timeline: '6–8 weeks', inHouseWeeks: 7 }
    ]
  },
  saas: {
    id: 'saas',
    label: 'Subscription Software (SaaS)',
    shortName: 'SaaS',
    startingFrom: '$2,200',
    defaultTier: 'web',
    serviceLink: '/services/saas-development',
    serviceLabel: 'SaaS development service',
    contactType: 'Web Application / SaaS MVP',
    includedInBase: [
      'User accounts, logins & roles',
      'Stripe / Razorpay subscriptions',
      'Core product workflow',
      'Admin dashboard',
      'Weekly demos & 100% code ownership'
    ],
    tiers: [
      { id: 'web', label: 'Web App Only', low: 2200, high: 3000, timeline: '4–6 weeks', inHouseWeeks: 5 },
      { id: 'web_mobile', label: 'Web + Mobile App (Android & iOS)', low: 4000, high: 5200, timeline: '7–9 weeks', inHouseWeeks: 8 }
    ]
  },
  marketplace: {
    id: 'marketplace',
    label: 'Marketplace or Booking Platform',
    shortName: 'Marketplace',
    startingFrom: '$2,800',
    defaultTier: 'mobile_first',
    serviceLink: '/services/mobile-app-development',
    serviceLabel: 'Mobile app service',
    contactType: 'Mobile Application (iOS & Android)',
    includedInBase: [
      'Buyer & seller dashboards',
      'Listings, search & booking flow',
      'In-app checkout & seller payouts',
      'Ratings, reviews & admin panel',
      'Weekly demos & 100% code ownership'
    ],
    tiers: [
      { id: 'web', label: 'Web Platform Only', low: 2800, high: 3600, timeline: '5–7 weeks', inHouseWeeks: 6 },
      { id: 'mobile_first', label: 'Mobile App (Android & iOS) + Web Admin', low: 4200, high: 5200, timeline: '7–9 weeks', inHouseWeeks: 8 },
      { id: 'web_mobile', label: 'Full Web + Mobile App (Android & iOS)', low: 4800, high: 6000, timeline: '8–10 weeks', inHouseWeeks: 9 }
    ]
  }
}

const PRODUCT_ORDER = ['website', 'ai', 'crm', 'saas', 'marketplace']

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
  const [productType, setProductType] = useState('website')
  const [tier, setTier] = useState(PRODUCT_CONFIGS.website.defaultTier)
  const [copiedState, setCopiedState] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.search) return
    const params = new URLSearchParams(window.location.search)
    const rawType = params.get('type')
    const mappedType = LEGACY_TYPE_ALIASES[rawType] || rawType
    const nextType = mappedType && PRODUCT_CONFIGS[mappedType] ? mappedType : 'website'
    const cfg = PRODUCT_CONFIGS[nextType]

    setProductType(nextType)

    const pTier = params.get('tier') || params.get('platform')
    if (pTier && cfg.tiers.some((t) => t.id === pTier)) {
      setTier(pTier)
    } else {
      setTier(cfg.defaultTier)
    }
  }, [])

  const handleSelectProduct = (nextType) => {
    if (nextType === productType) return
    const nextCfg = PRODUCT_CONFIGS[nextType]
    if (!nextCfg) return

    setProductType(nextType)
    setTier(nextCfg.defaultTier)
  }

  const activeConfig = PRODUCT_CONFIGS[productType] || PRODUCT_CONFIGS.website

  const estimate = useMemo(() => {
    const cfg = activeConfig
    const tierObj = cfg.tiers.find((t) => t.id === tier) || cfg.tiers[0]
    const mid = (tierObj.low + tierObj.high) / 2

    const agencyLow = Math.round((mid * 2.5) / 250) * 250
    const agencyHigh = Math.round((mid * 3.5) / 250) * 250
    const inHouseLow = Math.round((tierObj.inHouseWeeks * 3500 + 6000) / 500) * 500
    const inHouseHigh = Math.round((tierObj.inHouseWeeks * 5000 + 10000) / 500) * 500

    return {
      cfg,
      tierObj,
      agencyLow,
      agencyHigh,
      inHouseLow,
      inHouseHigh,
      displayRange: `${usd.format(tierObj.low)} – ${usd.format(tierObj.high)}`,
      displayTimeline: tierObj.timeline
    }
  }, [activeConfig, tier])

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams()
    params.set('type', productType)
    params.set('tier', tier)
    return `https://yorven.in/tools/saas-mvp-calculator?${params.toString()}`
  }, [productType, tier])

  const markdownSummary = useMemo(() => {
    const baseItems = estimate.cfg.includedInBase.map((item) => `- ${item}`).join('\n')
    return [
      `# Rough Ballpark Estimate — ${estimate.cfg.label}`,
      '',
      `- **Setup:** ${estimate.tierObj.label}`,
      `- **Rough Fixed-Scope Ballpark:** ${estimate.displayRange}`,
      `- **Estimated Timeline:** ${estimate.displayTimeline}`,
      `- **Related Service:** https://yorven.in${estimate.cfg.serviceLink}`,
      '',
      `## Included in your ${estimate.cfg.shortName}`,
      baseItems,
      '',
      `Generated via Yorven Project Calculator: ${shareUrl}`
    ].join('\n')
  }, [estimate, shareUrl])

  const contactHref = useMemo(() => {
    const summary = `Rough ballpark via Yorven Calculator: ${estimate.cfg.label} (${estimate.tierObj.label}) — ${estimate.displayRange}, ${estimate.displayTimeline}.`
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
          <h1 className="service-editorial-h1">Website, App &amp; SaaS Cost Calculator</h1>
          <p className="service-editorial-sub">
            Pick your project type and size for a rough fixed-scope ballpark.
          </p>
        </div>
      </header>

      <section className="saas-calc-grid" aria-label="Interactive Project Cost Estimator">
        {/* Left: Minimal 2-Step Controls */}
        <div className="saas-calc-controls">
          <div className="calc-group">
            <span className="cs-story-num">01 / WHAT ARE YOU BUILDING?</span>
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
                    <small>From {item.startingFrom}</small>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">02 / CHOOSE YOUR SETUP</span>
            <div className={`calc-option-grid ${activeConfig.tiers.length === 2 ? 'cols-2' : ''}`}>
              {activeConfig.tiers.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`calc-choice-btn ${tier === item.id ? 'is-selected' : ''}`}
                  onClick={() => setTier(item.id)}
                  aria-pressed={tier === item.id}
                >
                  <span className="calc-choice-title">{item.label}</span>
                  <small>{usd.format(item.low)} – {usd.format(item.high)}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Ultra-Clean Hairline Results Panel */}
        <aside id="calc-results-panel" className="saas-calc-output" aria-live="polite">
          <div className="calc-result-card">
            <div className="calc-kpi-pair">
              <div>
                <small>Rough Estimate</small>
                <strong className="calc-kpi-value">{estimate.displayRange}</strong>
              </div>
              <div>
                <small>Estimated Timeline</small>
                <strong className="calc-kpi-value">{estimate.displayTimeline}</strong>
              </div>
            </div>

            <p className="calc-rate-note calc-ballpark-note">
              Rough fixed-scope ballpark. Final quote depends on your exact pages and requirements.
            </p>

            {/* Dynamic Product-Specific Base List */}
            <div className="calc-included-plain">
              <span className="calc-included-heading">Included in your {activeConfig.shortName}</span>
              <div className="calc-included-list is-two-col">
                {activeConfig.includedInBase.map((item) => (
                  <span key={item} className="calc-included-item">
                    <Check size={14} className="sh-check" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="calc-primary-cta">
              <Link to={contactHref} className="button button-green cs-cta-btn">
                Get an exact quote <ArrowUpRight size={16} />
              </Link>
              <div className="calc-text-actions">
                <button type="button" onClick={() => handleCopy('link', shareUrl)}>
                  <Share2 size={14} />
                  <span>{copiedState === 'link' ? 'Link copied' : 'Copy link'}</span>
                </button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => handleCopy('md', markdownSummary)}>
                  <Copy size={14} />
                  <span>{copiedState === 'md' ? 'Summary copied' : 'Copy summary'}</span>
                </button>
              </div>
            </div>

            {/* Single Collapsed Accordion (closed by default, in DOM for SEO) */}
            <div className="calc-accordions">
              <details className="calc-details">
                <summary>
                  <span>Compare vs. traditional agencies</span>
                  <Plus size={15} className="calc-details-icon" aria-hidden="true" />
                </summary>
                <div className="calc-details-body">
                  <div className="service-comparison-wrap">
                    <table className="service-comparison-table">
                      <thead>
                        <tr>
                          <th>Option</th>
                          <th>Est. Cost</th>
                          <th>First Version</th>
                          <th>Ownership</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Yorven (Fixed Price)</th>
                          <td data-label="Est. Cost">{estimate.displayRange}</td>
                          <td data-label="First Version">Week 1</td>
                          <td data-label="Ownership">100% yours</td>
                        </tr>
                        <tr>
                          <th scope="row">Traditional Agency</th>
                          <td data-label="Est. Cost">{usd.format(estimate.agencyLow)}–{usd.format(estimate.agencyHigh)}</td>
                          <td data-label="First Version">Weeks 4–6</td>
                          <td data-label="Ownership">Hourly billing</td>
                        </tr>
                        <tr>
                          <th scope="row">{productType === 'website' ? 'DIY Templates' : 'In-House (2 Devs)'}</th>
                          <td data-label="Est. Cost">{productType === 'website' ? 'Monthly fees' : `${usd.format(estimate.inHouseLow)}–${usd.format(estimate.inHouseHigh)}`}</td>
                          <td data-label="First Version">{productType === 'website' ? 'Template limits' : 'Weeks 6–10+'}</td>
                          <td data-label="Ownership">{productType === 'website' ? 'Platform lock-in' : 'Salaries + hiring'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            </div>
          </div>

          <div className="calc-card-foot-links">
            <Link to={activeConfig.serviceLink}>{activeConfig.serviceLabel}</Link>
            <Link to="/work/payper-ai">PayperAI case study</Link>
            <Link to="/insights/saas-mvp-what-to-build-first">What to build first</Link>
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
          <span>View Estimate</span>
          <ArrowDown size={15} />
        </button>
      </div>

      {/* Below-the-Fold Ballpark Guide Table (Static Prerendered HTML) */}
      <section className="service-deliverables-block" aria-label="Typical Project Ballparks">
        <span className="eyebrow">Benchmarks</span>
        <h2 className="service-section-h2">Typical fixed-scope ballpark ranges</h2>
        <div className="service-comparison-wrap">
          <table className="service-comparison-table">
            <thead>
              <tr>
                <th scope="col">Project Type</th>
                <th scope="col">Typical Ballpark</th>
                <th scope="col">What Is Included</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Business Website</th>
                <td data-label="Typical Ballpark">$500 – $2,500</td>
                <td data-label="What Is Included">Mobile-friendly custom design, contact form, basic technical SEO, analytics, and 100% code ownership.</td>
              </tr>
              <tr>
                <th scope="row">AI Tool &amp; Automation</th>
                <td data-label="Typical Ballpark">$1,000 – $3,600</td>
                <td data-label="What Is Included">Core AI workflow, safety guardrails &amp; fallbacks, usage logs, and API/webhook triggers.</td>
              </tr>
              <tr>
                <th scope="row">Internal CRM / Client Portal</th>
                <td data-label="Typical Ballpark">$1,600 – $4,400</td>
                <td data-label="What Is Included">Staff permissions, custom pipelines, invoicing/ops dashboard, and CSV/PDF report exports.</td>
              </tr>
              <tr>
                <th scope="row">Subscription Software (SaaS)</th>
                <td data-label="Typical Ballpark">$2,200 – $5,200</td>
                <td data-label="What Is Included">Logins &amp; roles, Stripe/Razorpay subscriptions, core workflow, admin panel, and weekly demos.</td>
              </tr>
              <tr>
                <th scope="row">Marketplace or Booking Platform</th>
                <td data-label="Typical Ballpark">$2,800 – $6,000</td>
                <td data-label="What Is Included">Buyer/seller dashboards, listings &amp; search, checkout &amp; payouts, reviews, and admin panel.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 Buyer FAQs — Minimal Single-Column Accordion */}
      <section className="service-deliverables-block" aria-label="Project Cost Calculator FAQs">
        <span className="eyebrow">FAQ</span>
        <h2 className="service-section-h2">Common budgeting &amp; scoping questions</h2>
        <div className="calc-faq-list">
          {SAAS_MVP_CALCULATOR_FAQS.map((faq, idx) => (
            <details key={idx} className="calc-faq-item">
              <summary>
                <span>{faq.q}</span>
                <Plus size={18} className="calc-acc-icon" aria-hidden="true" />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="service-page-footer">
        <div className="cs-contact-banner">
          <div>
            <h2>Need a fixed-price written plan for your project?</h2>
          </div>
          <Link to={contactHref} className="button button-green cs-cta-btn">
            <FileText size={16} /> Book a scoping call <ArrowUpRight size={16} />
          </Link>
        </div>
      </footer>
    </article>
  )
}
