import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Activity, ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock, Cpu, ExternalLink, FileCheck, FileText, HelpCircle, Layers, LayoutDashboard, List, Lock, Menu, Plus, Search, ShieldCheck, Sparkles, Terminal, Tv, X, Zap } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { pageMeta, services, specialistServices, allServices, work, allProjects } from './data/site'
import SaasMvpCalculator from './pages/SaasMvpCalculator'
import { insights, getPublishedInsights, getInsightBySlug, INSIGHT_CATEGORIES, extractTableOfContents, calculateReadingTime } from './data/insights'
import { InsightCard } from './components/insights/InsightCard'
import { ArticleProse } from './components/insights/ArticleProse'
import { TableOfContents } from './components/insights/TableOfContents'
import { assembleParticles } from './components/particleAssemble'
import './tokens.css'
import './styles.css'
import { ButtonRounded } from './components/ui/button-rounded'
import { CountryCombobox } from './components/ui/country-combobox'
import { FormSelect } from './components/ui/form-select'
import { Hero, Proof, Problem, Solution, HowItWorks, Faq, FinalCta, MobileScreenshotCarousel } from './landing/Landing'
import { ReelFluxCarousel } from './components/ReelFluxCarousel'
import { dispatchLead } from './services/leadDispatcher'
import SlideCommit from './components/SlideCommit'
import SEOHead from './components/seo/SEOHead'
import { SafeImage } from './components/ui/SafeImage'
import { PrivacyPolicy, TermsOfService, CookiePolicy } from './components/legal/LegalPages'
import { Analytics } from '@vercel/analytics/react'
import { AuthProvider } from './dashboard/context/AuthContext'
import { LiquidGlass } from './components/LiquidGlass'

const DashboardLayout = React.lazy(() => import('./dashboard/components/DashboardLayout').then(m => ({ default: m.DashboardLayout })))
const DashboardLogin = React.lazy(() => import('./dashboard/pages/DashboardLogin').then(m => ({ default: m.DashboardLogin })))
const DashboardEnroll = React.lazy(() => import('./dashboard/pages/DashboardEnroll').then(m => ({ default: m.DashboardEnroll })))
const DashboardMfa = React.lazy(() => import('./dashboard/pages/DashboardMfa').then(m => ({ default: m.DashboardMfa })))
const DashboardOverview = React.lazy(() => import('./dashboard/pages/DashboardOverview').then(m => ({ default: m.DashboardOverview })))
const DashboardPages = React.lazy(() => import('./dashboard/pages/DashboardPages').then(m => ({ default: m.DashboardPages })))
const DashboardMetrics = React.lazy(() => import('./dashboard/pages/DashboardMetrics').then(m => ({ default: m.DashboardMetrics })))
const DashboardStatus = React.lazy(() => import('./dashboard/pages/DashboardStatus').then(m => ({ default: m.DashboardStatus })))
const GlassLab = React.lazy(() => import('./pages/GlassLab'))

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

gsap.registerPlugin(ScrollTrigger)

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPathRef = useRef(pathname)

  useIsomorphicLayoutEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (hash) {
      const targetId = hash.slice(1)
      const isRouteTransition = prevPathRef.current !== pathname
      prevPathRef.current = pathname

      const applyScroll = (immediate) => {
        const el = document.getElementById(targetId) || (targetId === 'work' ? document.getElementById('featured-products') : null)
        if (!el) return false

        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96)
        if (immediate) {
          window.scrollTo(0, top)
        } else {
          window.scrollTo({ top, behavior: 'smooth' })
        }
        return true
      }

      // Synchronously position scroll before browser paint on route transitions
      if (!applyScroll(isRouteTransition)) {
        let attempts = 0
        const interval = setInterval(() => {
          attempts++
          if (applyScroll(isRouteTransition) || attempts >= 20) {
            clearInterval(interval)
          }
        }, 30)
        return () => clearInterval(interval)
      }
    } else {
      prevPathRef.current = pathname
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

// SEO metadata is handled by SEOHead

function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement
    const onScroll = () => {
      root.classList.toggle('nav-scrolled', window.scrollY > 24)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      root.classList.remove('nav-scrolled')
    }
  }, [])
}

function scramble(element) {
  const label = element.dataset.scrambleLabel
  if (!label || element.dataset.scrambling === 'true') return
  element.dataset.scrambling = 'true'
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const proxy = { progress: 0 }
  const restore = () => {
    element.textContent = label
    element.dataset.scrambling = 'false'
  }
  gsap.to(proxy, {
    progress: 1,
    duration: 0.45,
    ease: 'power2.out',
    onUpdate: () => {
      const settled = Math.floor(proxy.progress * label.length)
      element.textContent = label.split('').map((character, index) => index < settled ? character : glyphs[Math.floor(Math.random() * glyphs.length)]).join('')
    },
    onComplete: restore,
    onInterrupt: restore
  })
}

function splitWords(element) {
  if (element.dataset.splitWords === 'true') return
  const words = element.textContent.trim().split(/\s+/)
  element.setAttribute('aria-label', element.textContent.trim())
  element.textContent = ''
  words.forEach((word, index) => {
    const span = document.createElement('span')
    span.className = 'motion-word'
    span.setAttribute('aria-hidden', 'true')
    span.textContent = word
    element.appendChild(span)
    if (index < words.length - 1) element.appendChild(document.createTextNode(' '))
  })
  element.dataset.splitWords = 'true'
}

function MarqueeRow({ items, reverse = false }) {
  const rowRef = useRef(null)
  const trackRef = useRef(null)
  const content = [...items, ...items, ...items, ...items]
  useEffect(() => {
    const row = rowRef.current
    const track = trackRef.current
    if (!row || !track) return undefined
    const measure = () => {
      const distance = Math.ceil(track.getBoundingClientRect().width)
      row.style.setProperty('--marquee-distance', `${distance}px`)
      row.style.setProperty('--marquee-duration', `${Math.max(distance / 50, 1)}s`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    measure()
    return () => observer.disconnect()
  }, [])
  const renderTrack = (hidden = false) => <div ref={hidden ? undefined : trackRef} className="marquee-track" aria-hidden={hidden || undefined}>{content.map((item, index) => <React.Fragment key={`${item}-${index}`}><span>{item}</span>{index < content.length - 1 && <b className="marquee-spark" aria-hidden="true" />}</React.Fragment>)}</div>
  return <div ref={rowRef} className={`marquee-row ${reverse ? 'marquee-row-reverse' : 'marquee-row-forward'}`}>{renderTrack()}{renderTrack(true)}</div>
}

export function YorvenWordmark({ className, width = 360, height = 72 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 72"
      role="img"
      aria-labelledby="yorven-wordmark-title"
      width={width}
      height={height}
      style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
    >
      <title id="yorven-wordmark-title">Yorven</title>
      <text
        x="180"
        y="52"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'Plus Jakarta Sans', 'Outfit', 'Manrope', system-ui, -apple-system, sans-serif"
        fontSize="46"
        fontWeight="900"
        letterSpacing="5"
      >
        YORVEN
      </text>
    </svg>
  )
}

export const NavThemeContext = React.createContext('dark')

function StickyBottomCta({ label = 'Start a project', to = '/contact', href }) {
  const [visible, setVisible] = useState(false)
  const ctaRef = useRef(null)
  const navTheme = React.useContext(NavThemeContext)

  useEffect(() => {
    // Show after scrolling 400px
    const handleScroll = () => {
      if (typeof window !== 'undefined' && window.scrollY > 400) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    // Hide when footer is in view (IntersectionObserver)
    const footer = document.querySelector('.footer')
    if (!footer) return () => window.removeEventListener('scroll', handleScroll)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(false)
        } else {
          // Only re-show if we're scrolled past 400px
          if (window.scrollY > 400) setVisible(true)
        }
      },
      { threshold: 0.01 }
    )
    io.observe(footer)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={ctaRef} className={`sticky-bottom-cta sticky-theme-${navTheme} ${visible ? 'is-visible' : ''}`} role="region" aria-label="Quick mobile action">
      <LiquidGlass
        as="div"
        variant="frost"
        shape="pill"
        scale={-20}
        chroma={0}
        className="sticky-cta-inner"
      >
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="button button-lime sticky-btn">
            {label}
          </a>
        ) : (
          <Link to={to} className="button button-lime sticky-btn">
            {label}
          </Link>
        )}
      </LiquidGlass>
    </div>
  )
}

function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const [navTheme, setNavTheme] = useState('dark')
  const currentThemeRef = useRef('dark')
  const lastSwitchTimeRef = useRef(0)
  const menuRef = useRef(null)
  const triggerRef = useRef(null)
  const location = useLocation()
  const close = () => { setOpen(false); triggerRef.current?.focus() }

  const activeRoute = location.pathname.startsWith('/services')
    ? 'services'
    : location.pathname.startsWith('/work')
    ? 'work'
    : location.pathname.startsWith('/tools')
    ? 'calculator'
    : location.pathname.startsWith('/insights')
    ? 'insights'
    : location.pathname.startsWith('/about')
    ? 'about'
    : null

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const lightSelector = '.lp-light, [data-theme="light"], [data-theme="cream"], .surface-light'

    const checkNavTheme = () => {
      try {
        const now = performance.now()
        const current = currentThemeRef.current
        const navY = 48
        const hysteresis = 16 // > 12px hysteresis

        // Find elements under center x at nav height
        const centerX = window.innerWidth / 2
        const elements = document.elementsFromPoint(centerX, navY) || []
        const sectionUnder = elements.find(el => !el.closest('.nav-wrap'))

        let targetTheme = 'dark'
        if (sectionUnder) {
          const lightContainer = sectionUnder.closest(lightSelector)
          if (lightContainer) {
            const rect = lightContainer.getBoundingClientRect()
            if (current === 'dark') {
              // Switch to light only if well inside the light section (hysteresis)
              if (rect.top <= navY - hysteresis && rect.bottom >= navY + hysteresis) {
                targetTheme = 'light'
              }
            } else {
              // Stay in light unless clearly outside (hysteresis)
              if (rect.top <= navY + hysteresis && rect.bottom >= navY - hysteresis) {
                targetTheme = 'light'
              }
            }
          }
        }

        // Apply 150ms rate limit on theme flipping
        if (targetTheme !== currentThemeRef.current) {
          if (now - lastSwitchTimeRef.current >= 150) {
            lastSwitchTimeRef.current = now
            currentThemeRef.current = targetTheme
            setNavTheme(targetTheme)
          }
        }
      } catch (_) {}
    }

    checkNavTheme()

    let rafId = null
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        checkNavTheme()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined
    const menu = menuRef.current
    const focusable = menu ? menu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])') : []
    const firstEl = focusable[0]
    const lastEl = focusable[focusable.length - 1]

    const onKey = (event) => {
      if (event.key === 'Escape') {
        close()
      } else if (event.key === 'Tab' && focusable.length > 0) {
        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault()
          lastEl?.focus()
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault()
          firstEl?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('menu-open')
    const savedScrollY = window.scrollY
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
    // Give focus to first item after opening
    setTimeout(() => firstEl?.focus(), 50)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.left = ''
      document.body.style.right = ''
      document.body.style.width = ''
      window.scrollTo(0, savedScrollY)
    }
  }, [open])

  return (
    <NavThemeContext.Provider value={navTheme}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className={`nav-backdrop ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <header className="nav-wrap">
        <nav
          className="nav container"
          aria-label="Primary navigation"
        >
          <Link
            className="logo"
            to="/"
            onClick={() => {
              setOpen(false)
              if (window.location.pathname === '/' && !window.location.hash) {
                if (window.__lenis) {
                  window.__lenis.scrollTo(0, { duration: 0.7 })
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }
            }}
            aria-label="Yorven Home"
          >
            <YorvenWordmark className="logo-svg" width={112} height={24} />
          </Link>
        <div
          ref={menuRef}
          id="primary-menu"
          className={`nav-links ${open ? 'is-open' : ''}`}
          role={open ? "dialog" : undefined}
          aria-modal={open ? "true" : undefined}
          aria-label="Navigation menu"
        >
          <div className="nav-drawer-header">
            <span className="nav-drawer-title">Navigation</span>
            <button
              type="button"
              className="nav-drawer-close"
              onClick={close}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>
          <div className="nav-highlight-group">
            <NavLink to="/services" onClick={() => setOpen(false)}>
              Services
            </NavLink>
            <NavLink to="/work" onClick={() => setOpen(false)}>
              Work
            </NavLink>
            <NavLink to="/tools/saas-mvp-calculator" onClick={() => setOpen(false)}>
              Calculator
            </NavLink>
            <NavLink to="/insights" onClick={() => setOpen(false)}>Insights</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
          </div>
          <ButtonRounded
            variant="accent"
            size="sm"
            to="/contact"
            arrow="none"
            className="nav-contact-btn"
            onClick={() => setOpen(false)}
          >
            Start a project
          </ButtonRounded>
        </div>
        <button
          ref={triggerRef}
          className="menu-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
      <main id="main-content">{children || <Outlet />}</main>
      <Footer />
    </NavThemeContext.Provider>
  )
}

function Footer() {
  const whatsapp = import.meta.env.VITE_WHATSAPP_URL
  return <footer className="footer">
    <div className="container footer-grid">
      <div>
        <Link className="logo" to="/" aria-label="Yorven Home">
          <YorvenWordmark className="logo-svg" width={112} height={24} />
        </Link>
        <p className="footer-note">Fixed-price websites and custom software<br />by Anshuman Sharma.</p>
      </div>
      <div>
        <p className="eyebrow">Services</p>
        <Link to="/services">Services Hub</Link>
        <Link to="/services/websites">Websites</Link>
        <Link to="/services/saas-development">SaaS Development</Link>
        <Link to="/services/mobile-app-development">Mobile Apps</Link>
        <Link to="/services/custom-crm-development">Custom CRM</Link>
        <Link to="/services/ai-automation-systems">AI Automation</Link>
        <Link to="/services/digital-products">Digital Products</Link>
        <Link to="/services/systems">Systems &amp; Scale</Link>
      </div>
      <div>
        <p className="eyebrow">Studio</p>
        <Link to="/tools/saas-mvp-calculator">Cost Calculator</Link>
        <Link to="/work">Work</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div>
        <p className="eyebrow">Connect</p>
        <a href="mailto:projects@yorven.in">projects@yorven.in</a>
        {whatsapp && <a href={whatsapp}>WhatsApp</a>}
        <a href="https://x.com/YORVENin?s=20" target="_blank" rel="noreferrer">X / Twitter</a>
        <a href="https://www.instagram.com/yorven.in/" target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© {new Date().getFullYear()} Yorven</span>
      <div>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/cookies">Cookies</Link>
      </div>
    </div>
  </footer>
}

function ServiceCards() {
  const pillars = [
    {
      title: 'Websites',
      desc: 'Fast, clean sites built for mobile and Google search. From $500.',
      to: '/services/websites',
    },
    {
      title: 'Web & Mobile Apps',
      desc: 'SaaS products, custom CRMs, and Android/iOS apps. From $1,600.',
      to: '/services/digital-products',
    },
    {
      title: 'Backend & AI Tools',
      desc: 'Custom APIs, database systems, and practical AI workflows. From $1,000.',
      to: '/services/systems',
    },
  ]

  return (
    <div className="lp-services-row-3">
      {pillars.map((item) => (
        <Link key={item.to} to={item.to} className="lp-service-tile">
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <span className="lp-service-cta">Explore</span>
        </Link>
      ))}
    </div>
  )
}

function Home() {
  useScrollMotion()
  return (
    <div className="home-page-wrap">
      <Hero />
      <ReelFluxCarousel />
      <Solution servicesSlot={<ServiceCards />} />
      <HowItWorks />
      <Faq />
      <FinalCta />
    </div>
  )
}




function WorkVisualContent({ item }) {
  if (item.slug === 'payper-ai') {
    return (
      <div className="payper-mockup" aria-hidden="true">
        <div className="mockup-header">
          <div className="mockup-brand">
            <span className="mockup-cmd-icon">⌘</span>
            <strong>payper<span className="brand-accent">.ai</span></strong>
          </div>
          <span className="mockup-badge ai-badge">
            <Sparkles size={11} /> Receivables AI
          </span>
        </div>
        <div className="mockup-metrics">
          <div className="mockup-metric-card">
            <small>Active tracked</small>
            <div className="mockup-metric-val">$104,200</div>
            <span className="mockup-metric-sub green-sub">+24% recovered</span>
          </div>
          <div className="mockup-metric-card">
            <small>Overdue risk</small>
            <div className="mockup-metric-val overdue-val">$14,200</div>
            <span className="mockup-metric-sub orange-sub">3 flagged</span>
          </div>
        </div>
        <div className="mockup-ledger">
          <div className="ledger-row alert-row">
            <div className="ledger-cell-top">
              <strong className="ledger-name">Apex Logistics Ltd</strong>
              <span className="ledger-id">INV-2026-041</span>
            </div>
            <div className="ledger-cell-bottom">
              <span className="ledger-amount">$8,500</span>
              <span className="ledger-pill overdue">16d Overdue</span>
            </div>
          </div>
          <div className="ledger-row">
            <div className="ledger-cell-top">
              <strong className="ledger-name">Kinetix Cloud Corp</strong>
              <span className="ledger-id">INV-2026-039</span>
            </div>
            <div className="ledger-cell-bottom">
              <span className="ledger-amount">$14,200</span>
              <span className="ledger-pill pending">Due in 3d</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (item.slug === 'racers-vault') {
    return (
      <div className="racers-mockup" aria-hidden="true">
        <div className="racers-phone-frame">
          <div className="phone-screen-wrap">
            <SafeImage
              src="/projects/racers-vault/porsche-gt3r-grello.webp"
              alt="Porsche 911 GT3 R Grello in Racers Vault"
              className="racers-screen-main"
              width="576"
              height="930"
              aspectRatio="576 / 930"
            />
            <SafeImage
              src="/projects/racers-vault/amg-gt63-coupe.webp"
              alt="Mercedes-AMG GT 63 Coupe in Racers Vault"
              className="racers-screen-alt"
              width="576"
              height="930"
              aspectRatio="576 / 930"
            />
          </div>
        </div>
      </div>
    )
  }

  if (item.slug === 'aurix') {
    return (
      <div className="aurix-mockup" aria-hidden="true">
        <div className="aurix-discord-card">
          <div className="discord-client-top">
            <div className="discord-bot-meta">
              <SafeImage
                src="/projects/aurix/aurix-flame-avatar.webp"
                alt="Aurix Bot"
                className="discord-avatar"
                width="32"
                height="32"
                aspectRatio="1 / 1"
              />
              <div className="discord-bot-identity">
                <span className="discord-bot-name">Aurix</span>
                <span className="discord-app-tag">APP</span>
                <span className="discord-time">Today at 1:05 PM</span>
              </div>
            </div>
          </div>

          <div className="discord-embed-wrap">
            <div className="discord-embed-bar" />
            <div className="discord-embed-content">
              <div className="discord-embed-title">
                <span className="discord-sparkle">✨</span> Server Event: Champion Signal
              </div>
              <p className="discord-embed-desc">
                A combat signal locks onto the server and pays out players who answer before it expires.
                <br /><code className="discord-cmd">/event action:claim</code>
              </p>

              <div className="discord-activity-row">
                <span className="discord-dot-blue">🔹</span>
                <strong>Activity:</strong> Answer the champion signal with the right opener.
              </div>

              {/* 3 Columns on desktop, 1 stacked column on mobile with text wrapping */}
              <div className="discord-cols-grid">
                <div className="discord-col">
                  <div className="discord-col-header">
                    <span className="discord-bullet-orange">◆</span> <strong>Reward</strong>
                  </div>
                  <div className="discord-col-val">6,200 aura + 1,250 XP</div>
                </div>

                <div className="discord-col">
                  <div className="discord-col-header">
                    <span className="discord-bullet-sparkle">✦</span> <strong>Unique Bonus</strong>
                  </div>
                  <div className="discord-col-val">
                    <span>rare crate ×1</span>
                    <span>Adrenaline Tonic ×1</span>
                  </div>
                </div>

                <div className="discord-col">
                  <div className="discord-col-header">
                    <span className="discord-bullet-blue">❖</span> <strong>Window</strong>
                  </div>
                  <div className="discord-col-val discord-window-val">20m 0s</div>
                </div>
              </div>

              <div className="discord-btn-row">
                <span className="discord-pill-btn btn-blurple">⚔️ Claim Loot</span>
                <span className="discord-pill-btn btn-dark">📜 Raid Log</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (item.slug === 'modern-classes') {
    return (
      <div className="modern-card-mockup" aria-hidden="true">
        <div className="m-card-brand-row">
          <SafeImage
            src="/modern-classes-logo.webp"
            alt="Modern Classes Patna"
            className="m-card-logo"
            width="48"
            height="48"
            aspectRatio="1 / 1"
          />
          <div className="m-card-brand-text">
            <strong>Modern Classes Patna</strong>
            <span>Official Android App · Google Play</span>
          </div>
        </div>
        <div className="m-card-badges-row">
          <span className="m-card-badge">Live Classes</span>
          <span className="m-card-badge">Automated Tests</span>
          <span className="m-card-badge">Bilingual Notes</span>
        </div>
      </div>
    )
  }

  return null
}

function WorkCard({ item }) {
  return (
    <Link className="work-card parallax-card" to={'/work/' + item.slug} aria-label={`${item.title} - ${item.type}`}>
      <article className="work-card-inner">
        <div className="work-meta">
          <div>
            <h3>{item.title}</h3>
            <p>{item.type}</p>
          </div>
        </div>
        <div className={'work-visual ' + item.className}>
          <div className="visual-content">
            <WorkVisualContent item={item} />
          </div>
        </div>
      </article>
    </Link>
  )
}

function Work() { 
  return (
    <PageShell eyebrow="Selected work" title={<>Featured Products &amp;{' '}<br /><span>Platforms</span></>}>
      <div className="work-grid work-page-grid">{allProjects.map((item) => <WorkCard key={item.slug} item={item} />)}</div>
    </PageShell>
  ) 
}

/* --- High-Fidelity Product Showcase: Racers Vault --- */
function RacersVaultShowcase({ item }) {
  const screens = item.detailedScreens || []
  const [activeIdx, setActiveIdx] = useState(0)
  const active = screens[activeIdx] || screens[0]

  return (
    <div className="cs-showcase-container">
      {/* Clean Screen Selector Tabs */}
      <div className="cs-minimal-tabs" role="tablist" aria-label="Vehicle spot screens">
        {screens.map((s, idx) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={idx === activeIdx}
            className={'cs-min-tab ' + (idx === activeIdx ? 'active' : '')}
            onClick={() => setActiveIdx(idx)}
          >
            <span>0{idx + 1}</span> {s.name}
          </button>
        ))}
      </div>

      <div className="cs-hero-stage">
        {/* Phone Frame */}
        <div
          className="cs-phone-focal"
          onClick={() => setActiveIdx((activeIdx + 1) % screens.length)}
          title="Click to view next spot"
        >
          <div className="phone-device-chassis">
            <div className="phone-notch-bar">
              <span className="phone-island-pill" />
            </div>
            <div className="phone-viewport">
              <SafeImage
                src={active.src}
                alt={active.name}
                className="phone-screen-render"
                width="576"
                height="930"
                aspectRatio="576 / 930"
              />
            </div>
            <div className="phone-home-indicator" />
          </div>
          <span className="phone-click-hint">Click to switch spot ↗</span>
        </div>

        {/* Telemetry Breakdown */}
        <div className="cs-telemetry-story">
          <div className="telemetry-pill-row">
            <span className="cs-clean-pill tag-tier">{active.tier} Tier</span>
            <span className="cs-clean-pill">{active.category}</span>
            <span className="cs-clean-pill tag-xp">{active.xp}</span>
          </div>

          <h2 className="telemetry-headline">{active.name}</h2>
          <p className="telemetry-sub">📍 {active.location}</p>

          <p className="telemetry-body">{active.caption}</p>

          <div className="telemetry-highlights">
            <div>
              <small>VISION LATENCY</small>
              <strong>&lt;780ms</strong>
            </div>
            <div>
              <small>GPS RADAR</small>
              <strong>±3m Accuracy</strong>
            </div>
            <div>
              <small>VERIFICATION</small>
              <strong>Anti-Spoof EXIF</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Up Spot Strip */}
      <div className="cs-gallery-strip">
        <span className="strip-title">Verified Community Spots</span>
        <div className="strip-grid">
          {screens.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={'strip-card ' + (idx === activeIdx ? 'active' : '')}
              onClick={() => setActiveIdx(idx)}
            >
              <SafeImage
                src={s.src}
                alt={s.name}
                width="576"
                height="930"
                aspectRatio="576 / 930"
              />
              <div className="strip-card-info">
                <strong>{s.name}</strong>
                <small>{s.category} · {s.tier}</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* --- High-Fidelity Product Showcase: Aurix Discord Platform --- */
function AurixShowcase({ item }) {
  const screens = item.detailedScreens || []
  const [activeIdx, setActiveIdx] = useState(0)
  const active = screens[activeIdx] || screens[0]

  return (
    <div className="cs-showcase-container">
      {/* Clean Command Tabs */}
      <div className="cs-minimal-tabs" role="tablist" aria-label="Bot command tabs">
        {screens.map((s, idx) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={idx === activeIdx}
            className={'cs-min-tab aurix-tab ' + (idx === activeIdx ? 'active' : '')}
            onClick={() => setActiveIdx(idx)}
          >
            {s.cmd}
          </button>
        ))}
      </div>

      <div className="cs-hero-stage aurix-stage">
        {/* Discord Client Window */}
        <div className="discord-client-window">
          <div className="discord-frame-header">
            <div className="df-channel">
              <span className="df-hash">#</span>
              <strong>aurix-lounge</strong>
            </div>
            <span className="df-status">16 worker processes active</span>
          </div>

          <div className="discord-frame-body">
            <div className="df-message-row">
              <div className="df-bot-avatar">
                <SafeImage
                  src="/projects/aurix/aurix-flame-avatar.webp"
                  alt="Aurix"
                  className="df-bot-avatar-img"
                  width="460"
                  height="460"
                  aspectRatio="1 / 1"
                />
              </div>
              <div className="df-message-content">
                <div className="df-message-header">
                  <strong>Aurix</strong>
                  <span className="df-app-badge">APP</span>
                  <span className="df-timestamp">Today at 1:05 PM</span>
                </div>
                <div className="df-embed-image-box">
                  <SafeImage
                    src={active.src}
                    alt={active.name}
                    className="df-embed-img"
                    width="647"
                    height="680"
                    aspectRatio="647 / 680"
                  />
                </div>
                {active.buttons && (
                  <div className="df-action-row" aria-label="Interactive bot action buttons">
                    {active.buttons.map((b, bIdx) => (
                      <span key={bIdx} className={'df-btn df-btn-' + b.style}>
                        {b.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* System Architecture Info */}
        <div className="cs-telemetry-story">
          <div className="telemetry-pill-row">
            <span className="cs-clean-pill tag-cmd">{active.cmd}</span>
            <span className="cs-clean-pill">{active.category}</span>
          </div>

          <h2 className="telemetry-headline">{active.name}</h2>
          <p className="telemetry-sub">⚡ Shard Cluster #03 · Dynamic Wealth Engine</p>

          <p className="telemetry-body">{active.desc}</p>

          <div className="telemetry-highlights">
            <div>
              <small>DISPATCH LATENCY</small>
              <strong>&lt;85ms</strong>
            </div>
            <div>
              <small>CONCURRENCY</small>
              <strong>16 worker processes</strong>
            </div>
            <div>
              <small>INFLATION DRIFT</small>
              <strong>0.00% Net</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Up Command Strip */}
      <div className="cs-gallery-strip">
        <span className="strip-title">Production Interaction Modules</span>
        <div className="strip-grid five-up">
          {screens.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={'strip-card aurix-card ' + (idx === activeIdx ? 'active' : '')}
              onClick={() => setActiveIdx(idx)}
            >
              <SafeImage
                src={s.src}
                alt={s.name}
                width="647"
                height="680"
                aspectRatio="647 / 680"
              />
              <div className="strip-card-info">
                <strong>{s.cmd}</strong>
                <small>{s.category}</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* --- High-Fidelity Product Showcase: PayperAI SaaS Platform --- */
function PayperAIShowcase({ item }) {
  return (
    <div className="cs-showcase-container payper-showcase-container">
      {/* Sleek Browser Window Frame */}
      <div className="cs-browser-frame">
        <div className="browser-chrome-bar">
          <div className="browser-dots">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
          <div className="browser-url-bar">
            <span className="url-lock">🔒</span> payper.ai/receivables
          </div>
          <a
            href="http://localhost:5174/"
            target="_blank"
            rel="noreferrer"
            className="browser-open-btn"
          >
            Open Live App <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Real Live Application Screenshot */}
        <div className="browser-screenshot-viewport">
          <SafeImage
            src="/projects/payper-ai-live.png"
            alt="PayperAI Live Application (payper.ai)"
            className="cs-browser-live-img"
            width="1440"
            height="900"
            aspectRatio="16 / 10"
          />
        </div>
      </div>

      {/* Live Financial Telemetry Banner */}
      <div className="payper-live-kpi-row">
        <div className="kpi-banner-tile">
          <small>OUTSTANDING TRACKED</small>
          <strong>$34,500</strong>
          <span className="kpi-trend neutral">4 Active Accounts</span>
        </div>
        <div className="kpi-banner-tile">
          <small>AUTO-RECOVERED</small>
          <strong className="text-lime">$104,200</strong>
          <span className="kpi-trend up">+24% on-time settlement</span>
        </div>
        <div className="kpi-banner-tile">
          <small>OVERDUE AT RISK</small>
          <strong className="text-danger">$25,800</strong>
          <span className="kpi-trend down">3 Accounts flagged</span>
        </div>
        <div className="kpi-banner-tile">
          <small>AVERAGE DSO</small>
          <strong>21 Days</strong>
          <span className="kpi-trend up">-9d velocity gain</span>
        </div>
      </div>
    </div>
  )
}

/* --- Modern Classes Bespoke Case Study (Phase 4 Overhaul) --- */
function ModernClassesCaseStudy({ item, nextItem }) {
  const [activeScreen, setActiveScreen] = useState(0)
  const screens = item.carouselScreens || []
  const current = screens[activeScreen] || screens[0]

  const nextScreen = () => setActiveScreen((prev) => (prev + 1) % screens.length)
  const prevScreen = () => setActiveScreen((prev) => (prev - 1 + screens.length) % screens.length)

  return (
    <div className="mc-page-wrapper section-glow-wrap" data-theme="teal">
      <div className="section-glows" aria-hidden="true">
        <div className="section-glow section-glow-1" style={{ '--accent-glow': '#316ab1' }} />
        <div className="section-glow section-glow-2" style={{ '--accent-glow-secondary': '#0ad2a0' }} />
        <div className="section-glow section-glow-3" style={{ '--accent-glow-tertiary': '#7fe3c6' }} />
      </div>

      <article className="mc-editorial-page container">
      {/* Back Link */}
      <div className="mc-page-top">
        <Link to="/work" className="cs-back-link">
          <ArrowLeft size={16} /> <span>Back to all work</span>
        </Link>
      </div>

      <header className="mc-hero-grid mc-case-study-hero">
        <div className="mc-hero-editorial">
          {/* Main Headline */}
          <h1 className="mc-hero-h1">
            Modern Classes, <span>a learning app for board &amp; competitive exams</span>
          </h1>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noreferrer" className="cs-live-btn">
              Visit live site <ArrowUpRight size={15} />
            </a>
          )}
          <p className="svc-hero-meta">
            Android Application · Flutter
          </p>

          {/* Action Row */}
          <div className="mc-action-row">
            <div className="mc-action-buttons">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-lime mc-play-btn"
              >
                View on Google Play <ArrowUpRight size={16} />
              </a>
              <a href="#how-we-built-it" className="mc-secondary-link">
                See how we built it <ArrowDown size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Desktop Interactive Showcase & Mobile Scroll-Snap Carousel */}
        <div className="mc-phone-showcase">
          {/* Desktop Single-Device View (hidden on mobile via CSS) */}
          <div className="mc-desktop-phone-view">
            <div
              className="mc-phone-device"
              onClick={nextScreen}
              style={{ cursor: 'pointer' }}
              title="Click to view next screenshot"
            >
              <div className="mc-phone-viewport">
                {/* Native Status Bar & Dynamic Island */}
                <div className="mc-phone-status-bar" aria-hidden="true">
                  <span className="mc-phone-time">9:41</span>
                  <div className="mc-phone-island" />
                  <div className="mc-phone-status-icons">
                    <span className="mc-status-network">5G</span>
                    <span className="mc-status-battery" />
                  </div>
                </div>
                <div className="mc-phone-content-wrap">
                  {current && (
                    <SafeImage
                      src={current.src}
                      alt={current.alt || current.title}
                      className="mc-phone-img"
                      width="576"
                      height="1024"
                      loading="lazy"
                      aspectRatio="576 / 1024"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Carousel Controls & Caption */}
            <div className="mc-phone-controls">
              <button
                type="button"
                className="mc-nav-arrow"
                onClick={prevScreen}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="mc-phone-caption">
                <strong>{current?.title}</strong>
                <span>{current?.subtitle}</span>
              </div>
              <button
                type="button"
                className="mc-nav-arrow"
                onClick={nextScreen}
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Mobile Native Scroll-Snap Carousel (visible only on mobile) */}
          <MobileScreenshotCarousel screens={screens} />
        </div>
      </header>

      {/* Highlights Strip */}
      <section className="cs-highlights-strip" aria-label="Key capabilities">
        {(item.screens || ['Live Classes', 'Mock Tests', 'Study Vault', 'Doubts Desk']).slice(0, 4).map((hl, idx) => (
          <div key={idx} className="cs-highlight-item">
            <Check size={15} className="sh-check" aria-hidden="true" />
            <span>{hl}</span>
          </div>
        ))}
      </section>

      {/* Concise Narrative */}
      <section id="how-we-built-it" className="cs-minimal-narrative" aria-label="Architecture and Outcomes">
        <div className="cs-narrative-block">
          <h2>The problem</h2>
          <p>{item.narrative?.problem || item.problem}</p>
        </div>
        <div className="cs-narrative-block">
          <h2>How we engineered it</h2>
          <p>{item.narrative?.solution || item.approach}</p>
        </div>
        {item.narrative?.result && (
          <div className="cs-narrative-block">
            <h2>Outcome</h2>
            <p>{item.narrative.result}</p>
          </div>
        )}
      </section>

      {/* Visual Tour */}
      <section id="screenshots" className="mc-section">
        <h2 className="svc-section-h2" style={{ marginBottom: '28px' }}>Core student workflows</h2>

        <div className="mc-gallery-grid">
          {screens.map((scr, idx) => (
            <div key={scr.id} className="mc-gallery-card">
              <div className="mc-gallery-frame">
                <SafeImage
                  src={scr.src}
                  alt={scr.alt || scr.title}
                  width="576"
                  height="1024"
                  className="mc-gallery-img"
                  aspectRatio="576 / 1024"
                />
              </div>
              <div className="mc-gallery-meta">
                <span className="mc-gallery-badge">0{idx + 1} · {scr.title}</span>
                <p>{scr.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Service, Next Project & Contact CTA */}
      <footer className="cs-editorial-footer">
        {item.serviceSlug && (
          <section className="svc-section svc-related-links" aria-label="Related service and guides">
            <div className="svc-link-group">
              <span className="svc-link-label">Related service &amp; guides</span>
              <div className="svc-link-row">
                <Link to={`/services/${item.serviceSlug}`} className="svc-inline-link">
                  <span>Explore {item.serviceLabel || item.serviceSlug}</span>
                </Link>
                {getPublishedInsights()
                  .filter((a) => (item.relatedInsightSlugs || []).includes(a.slug))
                  .map((a) => (
                    <Link key={a.slug} to={`/insights/${a.slug}`} className="svc-inline-link">
                      <span>{a.title}</span>
                    </Link>
                  ))}
              </div>
            </div>
          </section>
        )}

        <div className="cs-next-row">
          <span className="next-label">Next Project</span>
          <Link to={'/work/' + nextItem.slug} className="next-project-link">
            <span>{nextItem.title}</span>
          </Link>
        </div>

        <div className="cs-contact-banner">
          <div>
            <h2>Have a mobile app in mind?</h2>
          </div>
          <Link to="/contact" className="button button-lime cs-cta-btn">
            Start a project
          </Link>
        </div>
      </footer>
    </article>
  </div>
  )
}

function CaseStudy() { 
  const { slug } = useParams(); 
  const item = (allProjects || work).find((project) => project.slug === slug); 
  if (!item) {
    return (
      <PageShell eyebrow="404" title={<>Product not{' '}<br /><span>found</span></>}>
        <Link className="button button-lime" to="/work">Back to all work</Link>
      </PageShell>
    );
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextItem = currentIndex !== -1 ? allProjects[(currentIndex + 1) % allProjects.length] : allProjects[0];

  if (slug === 'modern-classes') {
    return <ModernClassesCaseStudy item={item} nextItem={nextItem} />
  }

  return (
    <div className="section-glow-wrap">
      <div className="section-glows" aria-hidden="true">
        <div className="section-glow section-glow-1" style={{ '--accent-glow': item.accentColor || '#0ad2a0' }} />
        <div className="section-glow section-glow-2" style={{ '--accent-glow-secondary': item.accentColor ? `${item.accentColor}cc` : '#7fe3c6' }} />
        <div className="section-glow section-glow-3" style={{ '--accent-glow-tertiary': '#8a93f0' }} />
      </div>

      <article className="cs-editorial-page container">
        {/* 1. Crisp Hero */}
        <header className="cs-editorial-header">
          <Link to="/work" className="cs-back-link">
            <ArrowLeft size={16} /> <span>Back to all work</span>
          </Link>

          <h1 className="cs-editorial-h1">{item.title}</h1>
          <p className="svc-hero-meta">
            {[
              ...((item.type || '').split(' · ').slice(-1)),
              ...((item.stack || '').split(' · ').slice(0, 2))
            ].filter(Boolean).slice(0, 3).join(' · ')}
          </p>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noreferrer" className="cs-live-btn">
              Visit live site <ArrowUpRight size={15} />
            </a>
          )}
        </header>

        {/* 2. Primary Focal Showcase */}
        <section className="cs-primary-showcase" aria-label="Product Showcase">
          {item.slug === 'payper-ai' && <PayperAIShowcase item={item} />}
          {item.slug === 'racers-vault' && <RacersVaultShowcase item={item} />}
          {item.slug === 'aurix' && <AurixShowcase item={item} />}
          {item.slug === 'modern-classes' && <ModernClassesShowcase item={item} />}
        </section>

        {/* 3. Outcome / Highlights Strip */}
        <section className="cs-highlights-strip" aria-label="Shipped capabilities">
          {(item.screens || []).slice(0, 4).map((screen, idx) => (
            <div key={idx} className="cs-highlight-item">
              <Check size={15} className="sh-check" aria-hidden="true" />
              <span>{screen}</span>
            </div>
          ))}
        </section>

        {/* 4. Concise Narrative */}
        <section className="cs-minimal-narrative" aria-label="Project narrative">
          <div className="cs-narrative-block">
            <h2>The problem</h2>
            <p>{item.problem}</p>
          </div>
          <div className="cs-narrative-block">
            <h2>How Yorven engineered it</h2>
            <p>{item.approach}</p>
          </div>
        </section>

        {/* 5. Related Discipline & Next Project CTA */}
        <footer className="cs-editorial-footer">
          {(item.serviceSlug || (item.relatedInsightSlugs && item.relatedInsightSlugs.length > 0)) && (
            <section className="svc-section svc-related-links" aria-label="Related service and guides">
              <div className="svc-link-group">
                <span className="svc-link-label">Related service &amp; guides</span>
                <div className="svc-link-row">
                  {item.serviceSlug && (
                    <Link to={`/services/${item.serviceSlug}`} className="svc-inline-link">
                      <span>Explore {item.serviceLabel || item.serviceSlug}</span>
                    </Link>
                  )}
                  {getPublishedInsights()
                    .filter((a) => (item.relatedInsightSlugs || []).includes(a.slug))
                    .map((a) => (
                      <Link key={a.slug} to={`/insights/${a.slug}`} className="svc-inline-link">
                        <span>{a.title}</span>
                      </Link>
                    ))}
                </div>
              </div>
            </section>
          )}

          <div className="cs-next-row">
            <span className="next-label">Next Project</span>
            <Link to={'/work/' + nextItem.slug} className="next-project-link">
              <span>{nextItem.title}</span>
            </Link>
          </div>

          <div className="cs-contact-banner">
            <div>
              <h2>Have a project in mind?</h2>
            </div>
            <Link to="/contact" className="button button-green cs-cta-btn">
              Start a project
            </Link>
          </div>
        </footer>
      </article>
    </div>
  ); 
}

function ServicesHub() {
  return (
    <div className="services-hub-page container">
      <header className="services-hub-header">
        <span className="eyebrow">Studio Capabilities</span>
        <h1 className="services-hub-h1">
          Websites, apps, and custom software{' '}<br /><span>built for a fixed price</span>
        </h1>
      </header>

      {/* 3 Core Discipline Cards */}
      <section className="services-hub-grid" aria-label="Core Services">
        {services.map((svc) => {
          const shortDeliverables = {
            websites: [
              'Custom responsive design',
              'Technical SEO & fast loads',
              '100% code ownership',
            ],
            'digital-products': [
              'Full-stack web & mobile apps',
              'Auth, billing & admin panels',
              'Weekly working demos',
            ],
            systems: [
              'AI & workflow automation',
              'APIs, webhooks & data pipelines',
              'Resilient cloud architecture',
            ],
          }[svc.slug] || (svc.deliverableList || []).slice(0, 3)

          return (
            <article key={svc.slug} className="service-hub-card">
              <div className="sh-card-top">
                <span className="sh-timeline">{svc.timeline}</span>
              </div>
              <h2 className="sh-card-title">{svc.title}</h2>

              <ul className="sh-deliv-list sh-deliv-list--minimal">
                {shortDeliverables.map((item, idx) => (
                  <li key={idx}>
                    <Check size={14} className="sh-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="sh-card-actions">
                <Link to={`/services/${svc.slug}`} className="sh-explore-link">
                  <span>View {svc.title.toLowerCase()}</span>
                </Link>
              </div>
            </article>
          )
        })}
      </section>

      {/* Specialist Commercial Capabilities */}
      <section className="service-evidence-block" aria-label="Specialist Engineering Services">
        <span className="eyebrow">Specialist Practices</span>
        <h2 className="service-section-h2">Dedicated engineering by product category</h2>
        <div className="service-evidence-grid">
          {specialistServices.map((svc) => (
            <Link key={svc.slug} to={`/services/${svc.slug}`} className="service-practice-tile">
              <span className="spt-meta">{svc.timeline}</span>
              <h3 className="spt-title">{svc.title}</h3>
              <span className="spt-cta">View service</span>
            </Link>
          ))}
        </div>
        <div className="lp-section-cta" style={{ marginTop: '24px' }}>
          <Link to="/tools/saas-mvp-calculator" className="button button-secondary">
            <span>Estimate cost &amp; timeline with our SaaS MVP Calculator</span>
          </Link>
        </div>
      </section>

      {/* Engineering Process: How We Build Together */}
      <section className="services-process-section" aria-label="How We Build">
        <div className="sp-header">
          <span className="eyebrow">Engagement Model</span>
          <h2 className="sp-title">How we engineer together</h2>
        </div>

        <div className="services-process-grid">
          <div className="sp-step-card">
            <span className="sp-step-num">01</span>
            <h3>Problem Framing &amp; Scope</h3>
            <p>We clarify business objectives, user journeys, and technical constraints upfront. You get a concrete technical brief, milestone roadmap, and clear scope boundaries.</p>
          </div>
          <div className="sp-step-card">
            <span className="sp-step-num">02</span>
            <h3>Interactive Prototypes</h3>
            <p>We test interactions and design systems in real browser viewports, not static mockups. This uncovers edge cases early and validates user flows before full engineering begins.</p>
          </div>
          <div className="sp-step-card">
            <span className="sp-step-num">03</span>
            <h3>Full-Stack Implementation</h3>
            <p>Clean front-end component architecture, robust API contracts, and secure database schemas built to production grade with automated tests and weekly preview builds.</p>
          </div>
          <div className="sp-step-card">
            <span className="sp-step-num">04</span>
            <h3>Hardening &amp; Launch Handover</h3>
            <p>Rigorous pre-launch auditing, telemetry instrumentation, performance optimization, and clean deployment handover with complete documentation and team onboarding.</p>
          </div>
        </div>
      </section>

      {/* Services Hub Bottom CTA */}
      <section className="services-hub-cta">
        <div>
          <h2>Have a project in mind?</h2>
          <p className="body-copy">
            Tell us about your product goals, technical parameters, and launch timeline. We will review your brief and follow up within 24 hours.
          </p>
        </div>
        <Link to="/contact" className="button button-lime">
          Start a project
        </Link>
      </section>
    </div>
  )
}

const SERVICE_MINIMAL_META = {
  websites: {
    calcType: 'website',
    ballpark: 'From $500 · 2–4 weeks',
    summary: 'Custom React and Vite websites for founders and B2B teams outgrowing slow templates.',
    deliverables: [
      'Custom responsive design & layout system',
      'Clean semantic HTML with technical SEO',
      'Sub-second loads with zero template bloat',
      'Analytics & launch checklist included',
      '100% Git repository code ownership',
    ],
  },
  'digital-products': {
    calcType: 'saas',
    ballpark: 'From $2,200 · 4–6 weeks',
    summary: 'Full-stack SaaS MVPs, web platforms, and mobile apps shipped in weekly milestones.',
    deliverables: [
      'User accounts, logins & role permissions',
      'Stripe or Razorpay subscription billing',
      'Core product workflow & admin panel',
      'Weekly working staging demos',
      '100% code and cloud ownership',
    ],
  },
  systems: {
    calcType: 'ai',
    ballpark: 'From $1,000 · 2–4 weeks',
    summary: 'Reliable backend APIs, AI automation pipelines, and data workflows built for production scale.',
    deliverables: [
      'Automated AI & document workflows',
      'REST APIs, webhooks & third-party sync',
      'Safe guardrails, retries & error logging',
      'Background queues & fast data storage',
      '100% code and infrastructure ownership',
    ],
  },
  'saas-development': {
    calcType: 'saas',
    ballpark: 'From $2,200 · 4–6 weeks',
    summary: 'Multi-tenant SaaS MVPs and custom web apps engineered for fast launch and clean scaling.',
    deliverables: [
      'Multi-tenant auth & role permissions',
      'Subscription billing & webhook handlers',
      'Core customer workflow & admin dashboard',
      'Weekly live demos on staging',
      '100% Git repository code ownership',
    ],
  },
  'mobile-app-development': {
    calcType: 'marketplace',
    ballpark: 'From $2,800 · 5–7 weeks',
    summary: 'Cross-platform Flutter apps for Android and iOS built from one clean codebase.',
    deliverables: [
      'Single Flutter codebase for Android & iOS',
      'Google Play & Apple App Store releases',
      'Offline caching & push notifications',
      'Camera, GPS & backend API integration',
      '100% source code & store ownership',
    ],
  },
  'custom-crm-development': {
    calcType: 'crm',
    ballpark: 'From $1,600 · 3–4 weeks',
    summary: 'Custom CRMs and client portals that replace messy spreadsheets and rigid SaaS seats.',
    deliverables: [
      'Staff logins & custom role permissions',
      'Tailored lead, order or job pipeline',
      'Invoicing & daily operations dashboard',
      'CSV / PDF report exports',
      '100% code ownership, zero per-seat fees',
    ],
  },
  'ai-automation-systems': {
    calcType: 'ai',
    ballpark: 'From $1,000 · 2–4 weeks',
    summary: 'Production AI workflows for document reading, support triage, and automated operations.',
    deliverables: [
      'Core AI workflow (text, PDF, or vision)',
      'Safety guardrails & reliable fallbacks',
      'Usage logs, cost caps & human review',
      'CRM, WhatsApp & webhook integrations',
      '100% code and prompt ownership',
    ],
  },
}

const SERVICE_SHIP_STEPS = [
  { num: '01', title: 'Scope', line: 'Lock core workflow, fixed price, and weekly plan.' },
  { num: '02', title: 'Prototype', line: 'Approve clickable screens and live staging URL early.' },
  { num: '03', title: 'Build & Weekly Demos', line: 'Review working software every week, never static slides.' },
  { num: '04', title: 'Launch & Handover', line: 'Ship to production with 100% code ownership.' },
]

function ServiceLandingPage() {
  const { slug } = useParams()
  const service = allServices.find((s) => s.slug === slug)

  if (!service) {
    return (
      <PageShell eyebrow="404" title={<>Service not{' '}<br /><span>found</span></>}>
        <p className="body-copy">The requested service discipline could not be found.</p>
        <Link className="button button-lime" to="/services">
          View all services
        </Link>
      </PageShell>
    )
  }

  const currentIndex = allServices.findIndex((s) => s.slug === slug)
  const nextService = allServices[(currentIndex + 1) % allServices.length]
  const relatedCaseStudies = allProjects.filter((w) => (service.caseStudySlugs || []).includes(w.slug))
  const relatedInsights = getPublishedInsights().filter((a) => (service.relatedInsightSlugs || []).includes(a.slug))
  const meta = SERVICE_MINIMAL_META[service.slug] || {
    calcType: 'saas',
    ballpark: `Typical · ${service.timeline}`,
    summary: service.text,
    deliverables: (service.deliverableList || []).slice(0, 5),
  }

  return (
    <article className="service-page container svc-minimal-page">
      {/* 1. Clean Hero */}
      <header className="svc-hero">
        <Link to="/services" className="cs-back-link">
          <ArrowLeft size={16} /> <span>Back to all services</span>
        </Link>

        <h1 className="service-editorial-h1">{service.heroTitle || service.title}</h1>
        <p className="svc-hero-meta">{meta.ballpark}</p>

        <div className="svc-hero-actions">
          <Link to={`/tools/saas-mvp-calculator?type=${meta.calcType}`} className="button button-green">
            Estimate cost
          </Link>
          <Link
            to={`/contact?type=${encodeURIComponent(service.contactType || service.title)}`}
            className="button button-secondary"
          >
            Start a project
          </Link>
        </div>
      </header>

      {/* 2. What You Get (Asymmetric 35% / 65% Split) */}
      <section className="svc-section svc-included-split" aria-label="What's included">
        <div className="svc-split-left">
          <h2 className="svc-section-h2">What&apos;s included</h2>
        </div>
        <ul className="svc-included-rows">
          {meta.deliverables.map((item, idx) => (
            <li key={idx}>
              <Check size={16} className="sh-check" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. How It Ships (4-Step Horizontal Strip) */}
      <section className="svc-section" aria-label="How it ships">
        <h2 className="svc-section-h2">How it ships</h2>
        <div className="svc-steps-strip">
          {SERVICE_SHIP_STEPS.map((st) => (
            <div key={st.num} className="svc-step-item">
              <span className="svc-step-num">{st.num}</span>
              <h3 className="svc-step-title">{st.title}</h3>
              <p className="svc-step-line">{st.line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Related Links (Preserves all internal links without card walls) */}
      {(service.specialistLinks?.length > 0 || relatedCaseStudies.length > 0 || relatedInsights.length > 0) && (
        <section className="svc-section svc-related-links" aria-label="Related work and reading">
          {service.specialistLinks?.length > 0 && (
            <div className="svc-link-group">
              <span className="svc-link-label">Specialist tracks</span>
              <div className="svc-link-row">
                {service.specialistLinks.map((sp) => (
                  <Link key={sp.slug} to={`/services/${sp.slug}`} className="svc-inline-link">
                    <span>{sp.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="svc-link-group">
            <span className="svc-link-label">Production work &amp; guides</span>
            <div className="svc-link-row">
              {(relatedCaseStudies.length > 0 ? relatedCaseStudies : work.slice(0, 2)).map((cs) => (
                <Link key={cs.slug} to={`/work/${cs.slug}`} className="svc-inline-link">
                  <span>{cs.title}</span>
                </Link>
              ))}
              {relatedInsights.map((art) => (
                <Link key={art.slug} to={`/insights/${art.slug}`} className="svc-inline-link">
                  <span>{art.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Single-Column Interactive FAQ Accordion */}
      {service.faqs?.length > 0 && (
        <section className="svc-section" aria-label={`${service.title} Frequently Asked Questions`}>
          <h2 className="svc-section-h2" style={{ marginBottom: '24px' }}>Common questions</h2>
          <div className="calc-faq-list">
            {service.faqs.map((faq, idx) => (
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
      )}

      {/* Minimal Footer Navigation & CTA Banner */}
      <footer className="service-page-footer">
        <div className="cs-next-row">
          <span className="next-label">Next Discipline</span>
          <Link to={`/services/${nextService.slug}`} className="next-project-link">
            <span>{nextService.title}</span>
          </Link>
        </div>

        <div className="cs-contact-banner">
          <div>
            <h2>Ready to discuss your {service.title.toLowerCase()} project?</h2>
          </div>
          <Link
            to={`/contact?type=${encodeURIComponent(service.contactType || service.title)}`}
            className="button button-green cs-cta-btn"
          >
            Start a project
          </Link>
        </div>
      </footer>
    </article>
  )
}

function InsightsListing() {
  const publishedArticles = getPublishedInsights()
  const featuredArticle = publishedArticles.find(a => a.featured)
  const nonFeaturedArticles = featuredArticle
    ? publishedArticles.filter(a => a.slug !== featuredArticle.slug)
    : publishedArticles

  return (
    <div className="insights-page container">
      <header className="insights-header">
        <span className="eyebrow">Studio Perspectives &amp; Writing</span>
        <h1 className="insights-h1">
          Perspectives on software craft,{' '}<br /><span>systems, and product momentum</span>
        </h1>
      </header>

      {/* Content Rendering: Empty State vs Article Grid */}
      {publishedArticles.length === 0 ? (
        <section className="insights-empty-section" aria-label="Editorial Status">
          <div className="insights-empty-card">
            <div className="iec-icon-box">
              <BookOpen size={24} aria-hidden="true" />
            </div>
            <h2 className="iec-title">Publishing in progress</h2>
            <p className="iec-body">
              We are curating technical deep-dives on full-stack architecture, design systems, and distributed infrastructure drawn from our active client and internal engineering.
            </p>
            <div className="iec-actions">
              <Link to="/work" className="button button-secondary">
                <span>Explore Selected Work</span>

              </Link>
              <Link to="/services" className="button button-lime">
                <span>View Studio Capabilities</span>

              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="insights-content-grid" aria-label="Published Insights">
          {/* Featured Article Presentation */}
          {featuredArticle && (
            <div className="insights-featured-row">
              <InsightCard article={featuredArticle} featured={true} />
            </div>
          )}

          {/* Standard Article Grid */}
          <div className="insights-grid">
            {nonFeaturedArticles.map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA Banner */}
      <section className="insights-footer-cta">
        <div>
          <h2>Have a project in mind?</h2>
        </div>
        <Link to="/contact" className="button button-lime">
          Start a project
        </Link>
      </section>
    </div>
  )
}

function InsightArticle() {
  const { slug } = useParams()
  const article = getInsightBySlug(slug)

  if (!article) {
    return (
      <PageShell eyebrow="404" title={<>Article not{' '}<br /><span>found</span></>}>
        <p className="body-copy">The requested insight does not exist or has not been published yet.</p>
        <Link className="button button-lime" to="/insights">
          Back to all insights
        </Link>
      </PageShell>
    )
  }

  const readingTime = calculateReadingTime(article.sections)
  const relatedServices = services.filter(s => (article.relatedServiceSlugs || []).includes(s.slug))
  const relatedCaseStudies = work.filter(w => (article.relatedCaseStudySlugs || []).includes(w.slug))
  const publishedMonthYear = article.publishedAt
    ? new Date(`${article.publishedAt}T00:00:00Z`).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : ''

  return (
    <article className="insight-article-page container">
      {/* 1. Pure Editorial Header */}
      <header className="insight-article-header">
        <Link to="/insights" className="cs-back-link">
          <ArrowLeft size={16} /> <span>Back to all insights</span>
        </Link>

        <div className="insight-hero-titles">
          <h1 className="insight-article-h1">{article.title}</h1>
          <p className="insight-article-meta">
            {[article.category, readingTime, publishedMonthYear].filter(Boolean).join(' · ')}
          </p>
        </div>
      </header>

      {/* 2. Calm Single-Column Article Body */}
      <div className="insight-article-layout">
        <div className="insight-article-main">
          <ArticleProse sections={article.sections} />
        </div>
      </div>

      {/* 3. Single-Line Quiet Related Strip */}
      {(relatedServices.length > 0 || relatedCaseStudies.length > 0) && (
        <div className="insight-related-strip" aria-label="Related Studio Capabilities">
          <span className="insight-related-label">Related:</span>
          {relatedServices.map((svc, idx) => (
            <React.Fragment key={svc.slug}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <Link to={`/services/${svc.slug}`} className="svc-inline-link">
                <span>{svc.title}</span>
              </Link>
            </React.Fragment>
          ))}
          {relatedCaseStudies.map((cs, idx) => (
            <React.Fragment key={cs.slug}>
              {(relatedServices.length > 0 || idx > 0) && <span aria-hidden="true">·</span>}
              <Link to={`/work/${cs.slug}`} className="svc-inline-link">
                <span>{cs.title}</span>
              </Link>
            </React.Fragment>
          ))}
        </div>
      )}

      {/* 4. Footer CTA */}
      <footer className="insight-article-footer">
        <div className="cs-contact-banner">
          <div>
            <h2>Have a project in mind?</h2>
          </div>
          <Link to="/contact" className="button button-green cs-cta-btn">
            Start a project
          </Link>
        </div>
      </footer>
    </article>
  )
}

function About() {
  const principles = [
    ['Plain scoping', 'Clear written scopes, fixed pricing, and honest trade-offs instead of bloated slide decks.'],
    ['Clean code handovers', 'Fast frontends, reliable databases, and clean repositories your team can actually maintain.'],
    ['Weekly working demos', 'You work directly with the founder building your product and test real links every week.']
  ]
  const proofFacts = [
    ['Fixed-Scope Pricing', 'Clear budgets agreed upfront before engineering starts.'],
    ['Weekly Working Demos', 'Live staging builds every week, never black-box agency updates.'],
    ['100% Code Ownership', 'Clean repositories and full deployment handover from day one.'],
    ['Shipped Production Work', 'Live Android Google Play apps, SaaS platforms, custom CRMs, and AI pipelines.']
  ]
  return (
    <PageShell eyebrow="A little about us" title={<>Good work starts{' '}<br /><span>with good questions</span></>}>
      <div className="about-layout">
        <div>
          <p className="page-intro">I&apos;m Anshuman Sharma, founder of Yorven. I build fast websites, custom CRMs, mobile apps, and practical AI tools on fixed scopes with full code ownership.</p>
        </div>
        <div className="principles">
          {principles.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="about-proof-section" aria-label="How We Deliver">
        <p className="eyebrow">How We Work</p>
        <h2>Verified delivery standards</h2>
        <div className="about-proof-grid">
          {proofFacts.map(([title, desc]) => (
            <div key={title} className="about-proof-item">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="about-cta-row">
        <Link to="/tools/saas-mvp-calculator" className="button button-green">
          Calculate Your Project Cost
        </Link>
        <Link to="/contact" className="button button-secondary">
          Start a project
        </Link>
      </div>
    </PageShell>
  )
}
function PageShell({ eyebrow, title, children }) { return <section className="page-shell container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</section> }

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    description: '',
    type: '',
    website: ''
  })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const successRef = useRef(null)

  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search)
      const requestedType = (params.get('type') || '').trim()
      const requestedSummary = (params.get('summary') || '').trim().slice(0, 1200)
      setFormData(prev => ({
        ...prev,
        type: requestedType || prev.type,
        description: requestedSummary || prev.description
      }))
    }
  }, [])

  function updateField(field, value) {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (formData.website) return
    if (!formData.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!formData.description.trim()) {
      setError('Please tell us briefly what you are building.')
      return
    }

    setError('')
    setSending(true)
    try {
      const result = await dispatchLead({
        name: formData.name.trim(),
        email: formData.email.trim(),
        type: formData.type || 'Custom Project',
        description: formData.description.trim(),
        website: formData.website
      })
      if (result && result.ok) {
        setSent(true)
      } else {
        setError(result?.error || 'Could not send message. Please email projects@yorven.in directly.')
      }
    } catch (submissionError) {
      setError(submissionError.message || 'Could not send message. Please email projects@yorven.in directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <PageShell eyebrow="Contact" title="Start a project">
      <div className="contact-simple-wrap">
        {sent ? (
          <div className="form-success-card" tabIndex="-1" ref={successRef} aria-live="polite">
            <h2>Message received, {formData.name}.</h2>
            <p className="body-copy">
              Anshuman will review your note and reply at <strong>{formData.email}</strong> within 24 hours.
            </p>
          </div>
        ) : (
          <form className="contact-simple-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={(e) => updateField('website', e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
              aria-hidden="true"
            />
            <label htmlFor="contact-name">
              Name
              <input
                id="contact-name"
                required
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </label>
            <label htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </label>
            <label htmlFor="contact-description">
              What are you building?
              <textarea
                id="contact-description"
                required
                name="description"
                rows={5}
                placeholder="A short note on what you need, your timeline, and any links."
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
              />
            </label>
            {error && (
              <p id="contact-form-error" className="form-error" role="alert">
                {error}
              </p>
            )}
            <div>
              <button type="submit" className="button button-lime" disabled={sending}>
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </div>
          </form>
        )}
        <p className="contact-simple-note">
          Prefer direct email? Reach Anshuman at <a href="mailto:projects@yorven.in">projects@yorven.in</a>
        </p>
      </div>
    </PageShell>
  )
}

function DashboardRouteWrapper() {
  return (
    <AuthProvider>
      <React.Suspense fallback={null}>
        <Outlet />
      </React.Suspense>
    </AuthProvider>
  )
}

export function AppRoutes() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollToTop />
      <SEOHead />
      {typeof window !== 'undefined' && <Analytics />}
      <Routes>
        {/* Private Studio Dashboard Control Room */}
        <Route element={<DashboardRouteWrapper />}>
          <Route path="/dashboard/login" element={<DashboardLogin />} />
          <Route path="/dashboard/mfa" element={<DashboardMfa />} />
          <Route path="/dashboard/enroll" element={<DashboardEnroll />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard/overview" replace />} />
            <Route path="overview" element={<DashboardOverview />} />
            <Route path="pages" element={<DashboardPages />} />
            <Route path="metrics" element={<DashboardMetrics />} />
            <Route path="status" element={<DashboardStatus />} />
          </Route>
        </Route>

        {/* Public Marketing Routes with Public Studio Layout */}
        {/* Add enrollment route */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesHub />} />
          <Route path="/services/:slug" element={<ServiceLandingPage />} />
          <Route path="/tools/saas-mvp-calculator" element={<SaasMvpCalculator />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/proofpay-ai" element={<Navigate to="/work/payper-ai" replace />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/insights" element={<InsightsListing />} />
          <Route path="/insights/:slug" element={<InsightArticle />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/glass-lab" element={<React.Suspense fallback={null}><GlassLab /></React.Suspense>} />
          <Route
            path="*"
            element={
              <PageShell
                eyebrow="404"
                title={<>That page went{' '}<br /><span>somewhere else</span></>}
              >
                <Link className="button button-lime" to="/">
                  Back home
                </Link>
              </PageShell>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

if (typeof document !== 'undefined') {
  const rootElement = document.getElementById('root')
  if (rootElement) {
    if (rootElement.hasChildNodes()) {
      hydrateRoot(rootElement, <React.StrictMode><App /></React.StrictMode>)
    } else {
      createRoot(rootElement).render(<React.StrictMode><App /></React.StrictMode>)
    }
  }
}
