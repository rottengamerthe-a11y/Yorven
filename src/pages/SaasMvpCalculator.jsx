import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Plus, Share2 } from 'lucide-react'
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
      'Contact & lead form',
      'Technical SEO & speed',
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
      'Core AI workflow',
      'Safety guardrails & fallbacks',
      'Usage logs & cost limits',
      'API trigger & code ownership'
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
      'Custom pipeline & tracking',
      'Invoicing & ops dashboard',
      'CSV / PDF report exports',
      'Weekly demos & code ownership'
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
      'Logins & user roles',
      'Stripe / Razorpay billing',
      'Core product workflow',
      'Admin dashboard',
      'Weekly demos & code ownership'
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
      'Listings, search & booking',
      'Checkout & seller payouts',
      'Reviews & admin panel',
      'Weekly demos & code ownership'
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
  const [stage, setStage] = useState(1)
  const [productType, setProductType] = useState('website')
  const [tier, setTier] = useState(PRODUCT_CONFIGS.website.defaultTier)
  const [copiedState, setCopiedState] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.search) return
    const params = new URLSearchParams(window.location.search)
    const rawType = params.get('type')
    const mappedType = LEGACY_TYPE_ALIASES[rawType] || rawType
    const hasValidType = Boolean(mappedType && PRODUCT_CONFIGS[mappedType])
    const nextType = hasValidType ? mappedType : 'website'
    const cfg = PRODUCT_CONFIGS[nextType]

    setProductType(nextType)

    const pTier = params.get('tier') || params.get('platform')
    const hasValidTier = Boolean(pTier && cfg.tiers.some((t) => t.id === pTier))
    if (hasValidTier) {
      setTier(pTier)
    } else {
      setTier(cfg.defaultTier)
    }

    if (hasValidType && hasValidTier) {
      setStage(3)
    } else if (hasValidType) {
      setStage(2)
    }
  }, [])

  const syncUrlParams = (nextType, nextTier) => {
    if (typeof window === 'undefined') return
    if (!nextType || !nextTier) {
      window.history.replaceState(null, '', window.location.pathname)
      return
    }
    const params = new URLSearchParams()
    params.set('type', nextType)
    params.set('tier', nextTier)
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`)
  }

  const handleSelectProduct = (nextType) => {
    const nextCfg = PRODUCT_CONFIGS[nextType]
    if (!nextCfg) return

    setProductType(nextType)
    setTier(nextCfg.defaultTier)
    setStage(2)
  }

  const handleSelectTier = (nextTier) => {
    setTier(nextTier)
    syncUrlParams(productType, nextTier)
    setStage(3)
  }

  const handleStartOver = () => {
    setStage(1)
    syncUrlParams(null, null)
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
      `- **Rough Estimate:** ${estimate.displayRange}`,
      `- **Timeline:** ${estimate.displayTimeline}`,
      `- **Related Service:** https://yorven.in${estimate.cfg.serviceLink}`,
      '',
      `## Included in your ${estimate.cfg.shortName}`,
      baseItems,
      '',
      `Generated via Yorven Project Cost Calculator: ${shareUrl}`
    ].join('\n')
  }, [estimate, shareUrl])

  const contactHref = useMemo(() => {
    const summary = `Rough ballpark via Yorven Calculator: ${estimate.cfg.label} (${estimate.tierObj.label}) — ${estimate.displayRange}, ${estimate.displayTimeline}.`
    return `/contact?type=${encodeURIComponent(estimate.cfg.contactType)}&summary=${encodeURIComponent(summary)}`
  }, [estimate])

  const handleCopy = async (kind, text) => {
    try {
      if (kind === 'link') {
        syncUrlParams(productType, tier)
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

  const stepIndicator = stage === 1 ? 'Step 1 of 2' : stage === 2 ? 'Step 2 of 2' : 'Estimate'

  return (
    <article className="service-page container saas-calc-page calc-stage-page">
      <header className="calc-stage-header">
        <h1 className="calc-stage-h1">Project Cost Calculator</h1>
        <p className="calc-stage-indicator">{stepIndicator}</p>
      </header>

      <section className="calc-stage-shell" aria-label="Interactive Project Cost Estimator">
        {stage === 1 && (
          <div key="stage-1" className="calc-stage-view">
            <h2 className="calc-stage-question">What are you building?</h2>
            <div className="calc-stage-stack">
              {PRODUCT_ORDER.map((id) => {
                const item = PRODUCT_CONFIGS[id]
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="calc-stage-row"
                    onClick={() => handleSelectProduct(item.id)}
                  >
                    <span className="calc-stage-row-title">{item.label}</span>
                    <span className="calc-stage-row-right">
                      <span className="calc-stage-row-price">From {item.startingFrom}</span>
                      <ArrowRight size={16} className="calc-stage-row-arrow" aria-hidden="true" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {stage === 2 && (
          <div key="stage-2" className="calc-stage-view">
            <div className="calc-stage-topbar">
              <button type="button" className="calc-stage-nav-btn" onClick={() => setStage(1)}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back</span>
              </button>
              <span className="calc-stage-context">{activeConfig.label}</span>
            </div>

            <h2 className="calc-stage-question">Choose your setup</h2>
            <div className="calc-stage-stack">
              {activeConfig.tiers.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="calc-stage-row"
                  onClick={() => handleSelectTier(item.id)}
                >
                  <span className="calc-stage-row-title">{item.label}</span>
                  <span className="calc-stage-row-right">
                    <span className="calc-stage-row-price">{usd.format(item.low)} – {usd.format(item.high)}</span>
                    <span className="calc-stage-row-time">{item.timeline}</span>
                    <ArrowRight size={16} className="calc-stage-row-arrow" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === 3 && (
          <div key="stage-3" className="calc-stage-view" aria-live="polite">
            <div className="calc-stage-topbar">
              <button type="button" className="calc-stage-nav-btn" onClick={() => setStage(2)}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Change setup</span>
              </button>
              <button type="button" className="calc-stage-nav-btn" onClick={handleStartOver}>
                <span>Start over</span>
              </button>
            </div>

            <p className="calc-stage-summary">
              {activeConfig.label} · {estimate.tierObj.label}
            </p>

            <div className="calc-result-card calc-stage-result">
              <div className="calc-kpi-pair">
                <div>
                  <small>Rough Estimate</small>
                  <strong className="calc-kpi-value">{estimate.displayRange}</strong>
                </div>
                <div>
                  <small>Timeline</small>
                  <strong className="calc-kpi-value">{estimate.displayTimeline}</strong>
                </div>
              </div>

              <div className="calc-included-plain calc-stage-included">
                <span className="calc-included-heading">Included</span>
                <div className="calc-included-list is-two-col">
                  {activeConfig.includedInBase.map((item) => (
                    <span key={item} className="calc-included-item">
                      <Check size={14} className="sh-check" aria-hidden="true" />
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
                    <Share2 size={14} aria-hidden="true" />
                    <span>{copiedState === 'link' ? 'Link copied' : 'Copy link'}</span>
                  </button>
                  <span aria-hidden="true">·</span>
                  <button type="button" onClick={() => handleCopy('md', markdownSummary)}>
                    <Copy size={14} aria-hidden="true" />
                    <span>{copiedState === 'md' ? 'Summary copied' : 'Copy summary'}</span>
                  </button>
                </div>
              </div>

              <p className="calc-stage-footnote">
                Rough ballpark. Final fixed quote depends on exact scope.
              </p>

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
          </div>
        )}
      </section>

      {/* Below-the-Fold FAQ Accordion (Centered max-width 640px, generous top margin) */}
      <section className="calc-stage-faq" aria-label="Project Cost Calculator FAQs">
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

      <nav className="calc-stage-foot-links" aria-label="Related resources">
        <Link to={activeConfig.serviceLink}>{activeConfig.serviceLabel}</Link>
        <Link to="/work/payper-ai">PayperAI case study</Link>
        <Link to="/insights/saas-mvp-what-to-build-first">What to build first</Link>
      </nav>
    </article>
  )
}
