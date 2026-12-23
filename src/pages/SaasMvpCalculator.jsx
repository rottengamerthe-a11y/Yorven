import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Copy, FileText, Share2 } from 'lucide-react'
import { SAAS_MVP_CALCULATOR_FAQS } from '../data/calculatorFaqs.js'

export { SAAS_MVP_CALCULATOR_FAQS }

const PRODUCT_TYPES = [
  {
    id: 'b2b-saas',
    label: 'Customer Software / SaaS App',
    desc: 'An online product customers sign up and pay to use',
    baseCost: 2500,
    baseWeeks: 3.0
  },
  {
    id: 'marketplace',
    label: 'Marketplace or Booking App',
    desc: 'Connect buyers & sellers, or let customers book services',
    baseCost: 3200,
    baseWeeks: 3.5
  },
  {
    id: 'internal-crm',
    label: 'Business & Client Portal (CRM)',
    desc: 'Track leads, invoices, staff, or daily operations in one place',
    baseCost: 2000,
    baseWeeks: 2.5
  },
  {
    id: 'ai-workflow',
    label: 'AI-Powered Business Tool',
    desc: 'Automate repetitive tasks, scan documents, or use smart AI workflows',
    baseCost: 2800,
    baseWeeks: 3.0
  }
]

const PLATFORMS = [
  {
    id: 'web',
    label: 'Web App Only',
    desc: 'Works on any phone or computer browser — fastest & most affordable',
    costAdd: 0,
    weeksAdd: 0
  },
  {
    id: 'web-mobile',
    label: 'Web + Mobile App (Android & iOS)',
    desc: 'Includes a dedicated app for Google Play & Apple App Store',
    costAdd: 3000,
    weeksAdd: 2.5
  }
]

const SCOPES = [
  {
    id: 'lean',
    label: 'Starter Version',
    desc: '1 main workflow — ideal to launch fast and validate your idea',
    costMult: 1.0,
    weeksAdd: 0
  },
  {
    id: 'standard',
    label: 'Standard Version',
    desc: '2–3 core workflows plus an admin dashboard to manage everything',
    costMult: 1.55,
    weeksAdd: 1.0
  },
  {
    id: 'full',
    label: 'Full Version',
    desc: 'Complete multi-feature platform with reports and analytics',
    costMult: 2.25,
    weeksAdd: 2.5
  }
]

const FEATURES = [
  {
    id: 'rbac',
    label: 'User Accounts & Staff Permissions',
    desc: 'Separate logins and access levels for admins, staff, and customers',
    cost: 500,
    weeks: 0.5
  },
  {
    id: 'billing',
    label: 'Online Payments & Subscriptions',
    desc: 'Accept cards, UPI, or monthly billing via Stripe or Razorpay',
    cost: 600,
    weeks: 0.5
  },
  {
    id: 'integrations',
    label: 'Connect Your Existing Tools',
    desc: 'Sync with WhatsApp, email, accounting, or other business apps',
    cost: 800,
    weeks: 0.5
  },
  {
    id: 'ai',
    label: 'AI Assistant or Smart Automation',
    desc: 'Auto-read documents, smart replies, or image/data analysis',
    cost: 1200,
    weeks: 1.0
  },
  {
    id: 'realtime',
    label: 'Live Updates & Instant Alerts',
    desc: 'Real-time notifications, live tracking, or instant status changes',
    cost: 900,
    weeks: 0.5
  },
  {
    id: 'marketing',
    label: 'Marketing Website Included',
    desc: 'A fast, Google-friendly homepage to attract and convert customers',
    cost: 750,
    weeks: 0.5
  }
]

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
})

export default function SaasMvpCalculator() {
  const [productType, setProductType] = useState('b2b-saas')
  const [platform, setPlatform] = useState('web')
  const [scope, setScope] = useState('lean')
  const [selectedFeatures, setSelectedFeatures] = useState(['rbac', 'billing'])
  const [copiedState, setCopiedState] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.search) return
    const params = new URLSearchParams(window.location.search)
    const pType = params.get('type')
    const pPlat = params.get('platform')
    const pScope = params.get('scope')
    const pFeat = params.get('features')

    if (pType && PRODUCT_TYPES.some((t) => t.id === pType)) setProductType(pType)
    if (pPlat && PLATFORMS.some((p) => p.id === pPlat)) setPlatform(pPlat)
    if (pScope && SCOPES.some((s) => s.id === pScope)) setScope(pScope)
    if (pFeat !== null) {
      const validIds = new Set(FEATURES.map((f) => f.id))
      const parsed = pFeat.split(',').map((s) => s.trim()).filter((id) => validIds.has(id))
      setSelectedFeatures(parsed)
    }
  }, [])

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) => (
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    ))
  }

  const estimate = useMemo(() => {
    const typeObj = PRODUCT_TYPES.find((t) => t.id === productType) || PRODUCT_TYPES[0]
    const platObj = PLATFORMS.find((p) => p.id === platform) || PLATFORMS[0]
    const scopeObj = SCOPES.find((s) => s.id === scope) || SCOPES[0]
    const activeFeatureObjs = FEATURES.filter((f) => selectedFeatures.includes(f.id))

    const featureCost = activeFeatureObjs.reduce((sum, f) => sum + f.cost, 0)
    const featureWeeks = activeFeatureObjs.reduce((sum, f) => sum + f.weeks, 0)

    const studioMidCost = (typeObj.baseCost * scopeObj.costMult) + platObj.costAdd + featureCost
    const studioLow = Math.round((studioMidCost * 0.88) / 100) * 100
    const studioHigh = Math.round((studioMidCost * 1.15) / 100) * 100

    const rawWeeks = typeObj.baseWeeks + scopeObj.weeksAdd + platObj.weeksAdd + featureWeeks
    const totalWeeks = Math.max(2, Math.round(rawWeeks))
    const weekLow = Math.max(2, Math.round(rawWeeks - 0.5))
    const weekHigh = Math.round(rawWeeks + 1.0)

    const agencyLow = Math.round((studioMidCost * 2.5) / 500) * 500
    const agencyHigh = Math.round((studioMidCost * 3.5) / 500) * 500
    const agencyWeekLow = Math.round(totalWeeks * 1.5)
    const agencyWeekHigh = Math.round(totalWeeks * 2.0) + 1
    const inHouseLow = Math.round((totalWeeks * 3500 + 6000) / 500) * 500
    const inHouseHigh = Math.round((totalWeeks * 5000 + 10000) / 500) * 500
    const inHouseWeekLow = Math.round(totalWeeks * 1.8) + 3
    const inHouseWeekHigh = Math.round(totalWeeks * 2.4) + 5

    const stack = ['React + Vite', 'Node.js APIs', 'PostgreSQL / Supabase']
    if (platform === 'web-mobile') stack.push('Flutter (Android & iOS)')
    if (selectedFeatures.includes('billing')) stack.push('Stripe / Razorpay Webhooks')
    if (selectedFeatures.includes('realtime')) stack.push('Redis Event Queues')
    if (selectedFeatures.includes('ai') || productType === 'ai-workflow') stack.push('LLM / Multimodal Vision Pipeline')

    const midEnd = Math.max(2, totalWeeks - 1)
    const milestones = [
      {
        window: 'Week 1',
        title: 'Architecture, Schema & Staging Setup',
        detail: `Lock ${scopeObj.label.toLowerCase()}, PostgreSQL tenant schema, auth boundaries, and live staging URL.`
      },
      {
        window: totalWeeks <= 4 ? 'Weeks 2–3' : `Weeks 2–${midEnd}`,
        title: 'Core Workflows & Weekly Demos',
        detail: `Build ${typeObj.label} interfaces, ${activeFeatureObjs.length > 0 ? activeFeatureObjs.map((f) => f.id.toUpperCase()).join(' + ') : 'primary user flow'}, and review working builds weekly.`
      },
      {
        window: `Week ${totalWeeks}`,
        title: 'QA Hardening & Full IP Handover',
        detail: 'Responsive/security QA, production launch checklist, and 100% Git repository + cloud account transfer.'
      }
    ]

    const displayRange = `${usd.format(studioLow)} – ${usd.format(studioHigh)}`
    const displayTimeline = `${weekLow} – ${weekHigh} weeks`

    return {
      typeObj,
      platObj,
      scopeObj,
      activeFeatureObjs,
      studioLow,
      studioHigh,
      agencyLow,
      agencyHigh,
      inHouseLow,
      inHouseHigh,
      weekLow,
      weekHigh,
      displayRange,
      displayTimeline,
      stack,
      milestones
    }
  }, [productType, platform, scope, selectedFeatures])

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams()
    params.set('type', productType)
    params.set('platform', platform)
    params.set('scope', scope)
    params.set('features', selectedFeatures.join(','))
    return `https://yorven.in/tools/saas-mvp-calculator?${params.toString()}`
  }, [productType, platform, scope, selectedFeatures])

  const markdownSpec = useMemo(() => {
    const feats = estimate.activeFeatureObjs.length
      ? estimate.activeFeatureObjs.map((f) => `- ${f.label}`).join('\n')
      : '- Core workflow only'
    return [
      `# SaaS MVP Scope Estimate — ${estimate.typeObj.label}`,
      '',
      `- **Platform:** ${estimate.platObj.label}`,
      `- **Complexity:** ${estimate.scopeObj.label}`,
      `- **Fixed-Scope Studio Benchmark:** ${usd.format(estimate.studioLow)} – ${usd.format(estimate.studioHigh)} (${estimate.weekLow}–${estimate.weekHigh} weeks)`,
      `- **Recommended Stack:** ${estimate.stack.join(' · ')}`,
      '',
      '## Selected Modules',
      feats,
      '',
      `Generated via Yorven SaaS MVP Calculator: ${shareUrl}`
    ].join('\n')
  }, [estimate, shareUrl])

  const contactHref = useMemo(() => {
    const summary = `Estimated via Yorven Calculator: ${estimate.typeObj.label} (${estimate.platObj.label}, ${estimate.scopeObj.label}). Benchmark: ${usd.format(estimate.studioLow)}-${usd.format(estimate.studioHigh)}, ${estimate.weekLow}-${estimate.weekHigh} weeks.`
    const typeParam = platform === 'web-mobile' ? 'Mobile Application (iOS & Android)' : 'Web Application / SaaS MVP'
    return `/contact?type=${encodeURIComponent(typeParam)}&summary=${encodeURIComponent(summary)}`
  }, [estimate, platform])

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
        <Link to="/services/saas-development" className="cs-back-link">
          <ArrowLeft size={16} /> <span>Explore SaaS MVP engineering</span>
        </Link>

        <div className="service-hero-titles">
          <div className="cs-category-row">
            <span className="cs-meta-pill">Free Engineering Tool</span>
            <span className="cs-meta-pill">Zero Login</span>
            <span className="cs-meta-pill">2026 Benchmarks</span>
          </div>
          <h1 className="service-editorial-h1">SaaS MVP Cost &amp; Timeline Calculator</h1>
          <p className="service-editorial-sub">
            Answer 4 quick questions about what you want to build to see an instant price range, launch timeline, and milestone plan—with zero sales calls or sign-up required.
          </p>
        </div>
      </header>

      <section className="saas-calc-grid" aria-label="Interactive SaaS MVP Estimator">
        {/* Left: Controls (4 Plain-English Steps) */}
        <div className="saas-calc-controls">
          <div className="calc-group">
            <span className="cs-story-num">01 / WHAT ARE YOU LOOKING TO BUILD?</span>
            <div className="calc-option-grid">
              {PRODUCT_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`calc-choice-btn ${productType === item.id ? 'is-selected' : ''}`}
                  onClick={() => setProductType(item.id)}
                  aria-pressed={productType === item.id}
                >
                  <span>{item.label}</span>
                  <span className="calc-choice-desc">{item.desc}</span>
                  <small>From {usd.format(item.baseCost)}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">02 / WHERE SHOULD PEOPLE USE IT?</span>
            <div className="calc-option-grid cols-2">
              {PLATFORMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`calc-choice-btn ${platform === item.id ? 'is-selected' : ''}`}
                  onClick={() => setPlatform(item.id)}
                  aria-pressed={platform === item.id}
                >
                  <span>{item.label}</span>
                  <span className="calc-choice-desc">{item.desc}</span>
                  <small>{item.costAdd === 0 ? 'Included baseline' : `+${usd.format(item.costAdd)} · +${item.weeksAdd} wks`}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">03 / HOW BIG IS THE FIRST VERSION?</span>
            <div className="calc-option-grid">
              {SCOPES.map((item) => {
                const deltaCost = Math.round(estimate.typeObj.baseCost * (item.costMult - 1))
                const badgeText =
                  item.costMult <= 1
                    ? 'Included baseline · +0 wks'
                    : `+${usd.format(deltaCost)} · +${item.weeksAdd} wk${item.weeksAdd === 1 ? '' : 's'}`
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`calc-choice-btn ${scope === item.id ? 'is-selected' : ''}`}
                    onClick={() => setScope(item.id)}
                    aria-pressed={scope === item.id}
                  >
                    <span>{item.label}</span>
                    <span className="calc-choice-desc">{item.desc}</span>
                    <small>{badgeText}</small>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="calc-group">
            <span className="cs-story-num">04 / WHICH EXTRA FEATURES DO YOU NEED?</span>
            <div className="calc-feature-list">
              {FEATURES.map((feat) => {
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
                    <span className="calc-feature-weight">+{usd.format(feat.cost)} · +{feat.weeks} wk{feat.weeks !== 1 ? 's' : ''}</span>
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
              <p className="calc-subnote">What the same project typically costs if you hire an hourly agency or full-time staff instead</p>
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
                      <td>{usd.format(estimate.studioLow)}–{usd.format(estimate.studioHigh)}</td>
                      <td>Week 1</td>
                      <td>You own 100% of the code</td>
                    </tr>
                    <tr>
                      <th scope="row">Typical US/EU Hourly Agency</th>
                      <td>{usd.format(estimate.agencyLow)}–{usd.format(estimate.agencyHigh)}</td>
                      <td>Weeks 4–6</td>
                      <td>Billed by the hour (costs can grow)</td>
                    </tr>
                    <tr>
                      <th scope="row">Hiring Full-Time Staff (2 Developers)</th>
                      <td>{usd.format(estimate.inHouseLow)}–{usd.format(estimate.inHouseHigh)}</td>
                      <td>Weeks 6–10+</td>
                      <td>Monthly salaries + hiring time</td>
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
                <Link to="/services/saas-development">SaaS development service</Link>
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
        <h2 className="service-section-h2">How scope, integrations, and mobile targets affect MVP cost</h2>
        <div className="service-comparison-wrap">
          <table className="service-comparison-table">
            <thead>
              <tr>
                <th scope="col">Cost Driver</th>
                <th scope="col">Lean MVP Impact</th>
                <th scope="col">Why It Affects Engineering Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Single Workflow vs. Multi-Module</th>
                <td>1.0x vs. 1.55x–2.25x (+1–2.5 wks)</td>
                <td>Each distinct user role and workflow adds UI states, validation edge cases, and API endpoints.</td>
              </tr>
              <tr>
                <th scope="row">Flutter Mobile App Target</th>
                <td>+$3,000 · +2.5 weeks</td>
                <td>Requires responsive mobile screens, offline caching, device permissions, and Play Store / App Store builds.</td>
              </tr>
              <tr>
                <th scope="row">AI &amp; Computer Vision Pipelines</th>
                <td>+$1,200 · +1.0 week</td>
                <td>Requires structured schema parsing, prompt/vision guardrails, latency tuning, and deterministic fallbacks.</td>
              </tr>
              <tr>
                <th scope="row">ERP / CRM / Billing Webhooks</th>
                <td>+$600–$800 per track</td>
                <td>Requires idempotent webhook consumers, signature verification, and retry-safe database sync.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 Buyer FAQs */}
      <section className="service-deliverables-block" aria-label="SaaS MVP Cost Calculator FAQs">
        <span className="eyebrow">FAQ</span>
        <h2 className="service-section-h2">Common SaaS MVP budgeting &amp; scoping questions</h2>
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
            <h2>Need a fixed-price written roadmap for your SaaS MVP?</h2>
            <p className="body-copy">
              Share your workflow goals and receive a clear milestone breakdown, timeline, and fixed USD quote before writing code.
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
