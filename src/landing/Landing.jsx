import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Sparkles,
  Users,
  Tv,
  FileCheck,
  BookOpen,
  HelpCircle
} from 'lucide-react'
import { HERO, PROOF, PROBLEM, SOLUTION, HOW, FAQ, CTA } from './content'
import { modernClasses } from '../data/site'
import { SafeImage } from '../components/ui/SafeImage'
import { ButtonRounded } from '../components/ui/button-rounded'
import { CinematicHero } from './CinematicHero'
import { ReelFluxCarousel } from '../components/ReelFluxCarousel'
export { ReelFluxCarousel }
import WakeSlider from '../components/WakeSlider'
import SlidingNumber from '../components/ui/SlidingNumber'
import ProcessRibbon from '../components/ProcessRibbon'
export { ProcessRibbon }
import HowItWorksPath from '../components/HowItWorksPath'
import PainWall from '../components/PainWall'
import './landing.css'

/* ---------- helpers ---------- */

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function motionReduced() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  const mode = document.documentElement?.dataset?.motion
  if (mode === 'reduced') return true
  if (mode === 'full') return false
  return window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
}

function useCountUp(target) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (motionReduced()) {
      from.current = target
      setShown(target)
      return undefined
    }
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 450)
      const value = a + (target - a) * (1 - Math.pow(1 - t, 3))
      from.current = value
      setShown(value)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return shown
}

function Heading({ lines, className = '' }) {
  return <h2 className={`masked-heading ${className}`}>{lines.map((line, i) => <span key={line} className={i === 1 ? 'serif-line' : undefined}>{line}</span>)}</h2>
}

/* ---------- 1. HERO ---------- */

export function Hero() {
  return <CinematicHero />
}

export function MobileScreenshotCarousel({ screens = [] }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [hasSwiped, setHasSwiped] = useState(false)
  const carouselRef = useRef(null)

  const handleScroll = (e) => {
    const el = e.currentTarget
    if (!hasSwiped && el.scrollLeft > 5) {
      setHasSwiped(true)
    }

    const center = el.scrollLeft + el.clientWidth / 2
    const items = el.children
    let closestIdx = 0
    let minDistance = Infinity

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const itemCenter = item.offsetLeft + item.offsetWidth / 2
      const dist = Math.abs(center - itemCenter)
      if (dist < minDistance) {
        minDistance = dist
        closestIdx = i
      }
    }

    if (closestIdx !== activeSlide) {
      setActiveSlide(closestIdx)
    }
  }

  const handleTouch = () => {
    if (!hasSwiped) setHasSwiped(true)
  }

  const scrollToSlide = (idx) => {
    setHasSwiped(true)
    setActiveSlide(idx)
    const el = carouselRef.current
    if (el && el.children[idx]) {
      el.children[idx].scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      })
    }
  }

  return (
    <div className="mc-mobile-scroll-view" role="region" aria-label="Swipeable application screenshots">
      <div
        ref={carouselRef}
        className="mc-scroll-carousel"
        tabIndex={0}
        onScroll={handleScroll}
        onTouchStart={handleTouch}
        onPointerDown={handleTouch}
      >
        {screens.map((screen, idx) => (
          <div key={screen.id || idx} className="mc-scroll-item">
            <div className="mc-scroll-frame">
              <SafeImage
                src={screen.src}
                alt={screen.alt || screen.title}
                className="mc-scroll-img"
                width="576"
                height="1024"
                loading="lazy"
                decoding="async"
                aspectRatio="576 / 1024"
              />
            </div>
            <div className="mc-scroll-caption">
              <strong>{screen.title}</strong>
              <span>{screen.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Swipe Hint: single flex row, nowrap, clamp font-size, aria-hidden, hidden after swipe */}
      <div
        className={`mc-carousel-hint ${hasSwiped ? 'is-hidden' : ''}`}
        aria-hidden="true"
      >
        <span className="mc-hint-arrow">←</span>
        <span className="mc-hint-label">Swipe to explore</span>
        <span className="mc-hint-arrow">→</span>
      </div>

      {/* Dot Indicators for current slide */}
      <div className="mc-carousel-dots" role="tablist" aria-label="Screenshot carousel slides">
        {screens.map((screen, idx) => (
          <button
            key={screen.id || idx}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Slide ${idx + 1} of ${screens.length}: ${screen.title || ''}`}
            className={`mc-carousel-dot ${idx === activeSlide ? 'active' : ''}`}
            onClick={() => scrollToSlide(idx)}
          />
        ))}
      </div>
    </div>
  )
}

export function ModernClassesProofCard() {
  const [activeScreen, setActiveScreen] = useState(0)
  const screens = modernClasses.carouselScreens || []
  const current = screens[activeScreen] || screens[0]

  const nextScreen = (e) => {
    e?.preventDefault?.()
    e?.stopPropagation?.()
    setActiveScreen((prev) => (prev + 1) % screens.length)
  }
  const prevScreen = (e) => {
    e?.preventDefault?.()
    e?.stopPropagation?.()
    setActiveScreen((prev) => (prev - 1 + screens.length) % screens.length)
  }

  return (
    <div className="mc-proof-card">
      <div className="mc-hero-grid">
          {/* Left Column: Editorial Info & Action Controls */}
          <div className="mc-hero-editorial">
            <div className="mc-badge-row">
              <span className="mc-badge-neutral">
                <span className="mc-dot" /> Live on Google Play
              </span>
              <span className="mc-badge-neutral">
                Android Application · 2025–2026
              </span>
            </div>

            <h3 className="mc-hero-h1 mc-proof-h1">
              Modern Classes — <span className="mc-lime-accent">a learning app for board &amp; competitive exams</span>
            </h3>

            <p className="mc-hero-intro">
              {modernClasses.subtitle}
            </p>

            <div className="mc-action-row" onClick={(e) => e.stopPropagation()}>
              <div className="mc-action-buttons">
                <a
                  href={modernClasses.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-lime mc-play-btn"
                  onClick={(e) => e.stopPropagation()}
                >
                  View on Google Play <ArrowUpRight size={16} />
                </a>
                <span className="mc-secondary-link">
                  See how we built it <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="mc-desktop-qr-card" title="Scan with Android camera to open on Google Play">
                <SafeImage
                  src={modernClasses.qrCode || '/projects/modern-classes-qr.svg'}
                  alt="Scan QR code to open Modern Classes on Google Play"
                  className="mc-qr-img"
                  width="52"
                  height="52"
                  loading="lazy"
                  aspectRatio="1 / 1"
                />
                <div className="mc-qr-info">
                  <strong>Scan on Android</strong>
                  <small>Instant Google Play link</small>
                </div>
              </div>
            </div>

            {/* 2x2 Feature Chips with Icons */}
            <div className="mc-feature-grid" aria-label="Key app features">
              <div className="mc-feature-chip">
                <div className="mc-feature-chip-icon"><Tv size={16} /> <span>Live Classes</span></div>
                <p>Streaming &amp; recorded video lectures</p>
              </div>
              <div className="mc-feature-chip">
                <div className="mc-feature-chip-icon"><FileCheck size={16} /> <span>Mock Tests</span></div>
                <p>Timed single-choice testing engine</p>
              </div>
              <div className="mc-feature-chip">
                <div className="mc-feature-chip-icon"><BookOpen size={16} /> <span>Study Vault</span></div>
                <p>Bilingual notes &amp; batch schedules</p>
              </div>
              <div className="mc-feature-chip">
                <div className="mc-feature-chip-icon"><HelpCircle size={16} /> <span>Doubts Desk</span></div>
                <p>Direct faculty resolution &amp; review</p>
              </div>
            </div>
          </div>

          {/* Right Column: Desktop Interactive Showcase & Mobile Scroll-Snap Carousel */}
          <div className="mc-phone-showcase" onClick={(e) => e.stopPropagation()}>
            {/* Desktop Single-Device View (hidden on mobile via CSS) */}
            <div className="mc-desktop-phone-view">
              <div
                className="mc-phone-device"
                onClick={nextScreen}
                style={{ cursor: 'pointer' }}
                title="Click to view next screen"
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
                        alt={current.alt}
                        className="mc-phone-screen"
                        width="576"
                        height="1024"
                        loading="lazy"
                        aspectRatio="576 / 1024"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="mc-phone-controls">
                <button
                  type="button"
                  className="mc-nav-arrow"
                  onClick={prevScreen}
                  aria-label="Previous screen"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="mc-phone-caption">
                  <strong>{current ? current.title : ''}</strong>
                  <span>{current ? current.subtitle : ''}</span>
                </div>
                <button
                  type="button"
                  className="mc-nav-arrow"
                  onClick={nextScreen}
                  aria-label="Next screen"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Mobile Native Scroll-Snap Carousel (visible only on mobile) */}
            <MobileScreenshotCarousel screens={screens} />
          </div>
        </div>
      </div>
  )
}

/* ---------- 2. SOCIAL PROOF ---------- */

export function Proof({ concepts }) {
  const real = PROOF.filter((p) => !p.sample)
  // Sample entries are a dev-only preview: they never appear in the production build.
  const items = real.length ? real : (import.meta.env.DEV ? PROOF.filter((p) => p.sample) : [])
  if (!items.length && !concepts) return null
  const hasResults = items.length > 0
  const hasQuotes = items.some((p) => p.quote)
  const eyebrow = !hasResults ? 'Proof of craft' : hasQuotes ? 'Results' : 'Shipped work'
  const lines = !hasResults ? ['Concept work that shows', 'how we think and build.'] : hasQuotes ? ['What people got', 'when we built this for them.'] : ['Real projects,', 'built and live.']
  const intro = !hasResults
    ? 'Fictional projects, clearly labelled as concepts, built to the standard we bring to client work.'
    : hasQuotes ? 'Real projects, real outcomes, in our clients’ own words.' : 'Not concepts: products we designed, built and published.'
  return <section id="proof" className="section lp-section lp-dark scroll-reveal" data-theme="teal">
    <div className="container">
      <div className="section-heading">
        <div><p className="eyebrow">{eyebrow}</p><Heading lines={lines} /></div>
        <p className="section-intro">{intro}</p>
      </div>
      {hasResults && <ModernClassesProofCard />}
      {concepts && <div id="featured-products" className={`lp-concepts ${hasResults ? 'lp-concepts-after' : ''}`}>
        {hasResults && <p className="eyebrow">Featured Products &amp; Platforms</p>}
        <div className="work-grid">{concepts}</div>
        <div className="lp-section-cta" style={{ marginTop: '32px', textAlign: 'center' }}>
          <ButtonRounded variant="accent" size="md" to="/work" arrow="up-right">
            Explore all selected work
          </ButtonRounded>
          <Link to="/work" className="sr-only" tabIndex="-1" aria-hidden="true">Explore all selected work</Link>
        </div>
      </div>}
    </div>
  </section>
}

/* ---------- 3. PROBLEM & CALCULATOR ---------- */

/* Calculator Tunables */
const SMOOTHING = 0.14
const NUMBER_SMOOTHING = 0.15
const CURVE = 1.8
const USE_SLOWING_SCALE = true

function valueToT(val, min, max) {
  const p = Math.max(0, Math.min(1, (val - min) / (max - min)))
  if (!USE_SLOWING_SCALE) return p
  return 1 - Math.pow(Math.max(0, 1 - p), 1 / CURVE)
}

function tToValue(t, min, max, step) {
  const clampedT = Math.max(0, Math.min(1, t))
  const progress = USE_SLOWING_SCALE ? 1 - Math.pow(1 - clampedT, CURVE) : clampedT
  const raw = min + (max - min) * progress
  const stepped = Math.round((raw - min) / step) * step + min
  return Math.max(min, Math.min(max, stepped))
}

function SmoothSlider({
  id,
  min,
  max,
  step,
  value,
  onChange,
  onFinalChange,
  ariaLabel,
  ariaValueText,
  isSectionVisible = true
}) {
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const fillRef = useRef(null)
  const inputRef = useRef(null)

  const initialT = valueToT(value, min, max)
  const currentPosRef = useRef(initialT)
  const targetPosRef = useRef(initialT)
  const isAnimatingRef = useRef(false)
  const isInteractingRef = useRef(false)
  const isTouchingRef = useRef(false)
  const rafIdRef = useRef(null)
  const [isPressed, setIsPressed] = useState(false)

  const updateVisuals = (t) => {
    if (!trackRef.current || !thumbRef.current || !fillRef.current) return
    const trackWidth = trackRef.current.clientWidth
    const thumbWidth = 22
    const availableWidth = Math.max(0, trackWidth - thumbWidth)
    const clampedT = Math.max(0, Math.min(1, t))
    const x = Math.round(clampedT * availableWidth)

    thumbRef.current.style.transform = `translate3d(${x}px, -50%, 0) scale(${isPressed ? 1.08 : 1})`
    const fillScale = trackWidth > 0 ? (x + thumbWidth / 2) / trackWidth : clampedT
    fillRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, fillScale))})`
  }

  const animate = () => {
    // Keep animating if user is interacting, even if isSectionVisible is false
    if (!isSectionVisible && !isInteractingRef.current) {
      isAnimatingRef.current = false
      return
    }

    if (motionReduced()) {
      currentPosRef.current = targetPosRef.current
      updateVisuals(currentPosRef.current)
      isAnimatingRef.current = false
      return
    }

    const diff = targetPosRef.current - currentPosRef.current
    if (Math.abs(diff) < 0.0005) {
      currentPosRef.current = targetPosRef.current
      updateVisuals(currentPosRef.current)
      isAnimatingRef.current = false
      return
    }

    currentPosRef.current += diff * SMOOTHING
    updateVisuals(currentPosRef.current)
    rafIdRef.current = requestAnimationFrame(animate)
  }

  const startAnimation = () => {
    if (!isAnimatingRef.current) {
      isAnimatingRef.current = true
      rafIdRef.current = requestAnimationFrame(animate)
    }
  }

  useEffect(() => {
    const newT = valueToT(value, min, max)
    targetPosRef.current = newT
    if (inputRef.current && parseFloat(inputRef.current.value) !== newT) {
      inputRef.current.value = newT
    }
    if (motionReduced()) {
      currentPosRef.current = newT
      updateVisuals(newT)
    } else if (isTouchingRef.current) {
      currentPosRef.current = newT
      updateVisuals(newT)
    } else {
      startAnimation()
    }
  }, [value, min, max])

  useLayoutEffect(() => {
    updateVisuals(currentPosRef.current)
  }, [isPressed])

  // Apply visual transform before first paint on initial mount
  useLayoutEffect(() => {
    updateVisuals(currentPosRef.current)
  }, [])

  // Restart loop when slider becomes visible if current hasn't reached target
  useEffect(() => {
    if (isSectionVisible && Math.abs(targetPosRef.current - currentPosRef.current) >= 0.0005) {
      startAnimation()
    }
  }, [isSectionVisible])

  useEffect(() => {
    updateVisuals(currentPosRef.current)
    const handleResize = () => updateVisuals(currentPosRef.current)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current)
    }
  }, [])

  const handleInput = (e) => {
    const t = parseFloat(e.target.value)
    targetPosRef.current = t
    isInteractingRef.current = true

    // Direct immediate visual update for zero-latency touch and drag response
    currentPosRef.current = t
    updateVisuals(t)

    const nextVal = tToValue(t, min, max, step)
    onChange(nextVal)
    startAnimation()
  }

  return (
    <div className="smooth-slider-wrap">
      <input
        ref={inputRef}
        id={id}
        type="range"
        min="0"
        max="1"
        step="0.001"
        defaultValue={initialT}
        onInput={handleInput}
        onChange={handleInput}
        onPointerDown={(e) => {
          isInteractingRef.current = true
          setIsPressed(true)
          if (e.pointerType === 'touch') {
            isTouchingRef.current = true
          }
        }}
        onPointerUp={(e) => {
          if (e.pointerType === 'touch') {
            isTouchingRef.current = false
          }
          isInteractingRef.current = false
          setIsPressed(false)
          onFinalChange?.()
        }}
        onPointerCancel={() => {
          isTouchingRef.current = false
          isInteractingRef.current = false
          setIsPressed(false)
        }}
        onTouchStart={() => {
          isTouchingRef.current = true
          isInteractingRef.current = true
          setIsPressed(true)
        }}
        onTouchEnd={() => {
          isTouchingRef.current = false
          isInteractingRef.current = false
          setIsPressed(false)
          onFinalChange?.()
        }}
        onTouchCancel={() => {
          isTouchingRef.current = false
          isInteractingRef.current = false
          setIsPressed(false)
        }}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
            isInteractingRef.current = true
            setIsPressed(true)
          }
        }}
        onKeyUp={() => {
          isInteractingRef.current = false
          setIsPressed(false)
          onFinalChange?.()
        }}
        className="smooth-slider-native"
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={ariaValueText}
      />
      <div className="smooth-slider-track" ref={trackRef}>
        <div className="smooth-slider-fill" ref={fillRef} />
      </div>
      <div
        className={`smooth-slider-thumb ${isPressed ? 'is-pressed' : ''}`}
        ref={thumbRef}
        aria-hidden="true"
      />
    </div>
  )
}

function CostOfDelay() {
  const c = PROBLEM.calc
  const [value, setValue] = useState(10000)
  const [months, setMonths] = useState(3)
  const [liveAnnouncement, setLiveAnnouncement] = useState('')
  const calcRef = useRef(null)

  const handleValueChange = (newVal) => {
    setValue(newVal)
    setLiveAnnouncement(
      `$${newVal.toLocaleString()} per month, delayed by ${months} ${months === 1 ? 'month' : 'months'}. Total estimated delay cost: $${(newVal * months).toLocaleString()} ${c.resultLabel}.`
    )
  }

  const handleMonthsChange = (newMonths) => {
    setMonths(newMonths)
    setLiveAnnouncement(
      `$${value.toLocaleString()} per month, delayed by ${newMonths} ${newMonths === 1 ? 'month' : 'months'}. Total estimated delay cost: $${(value * newMonths).toLocaleString()} ${c.resultLabel}.`
    )
  }

  return (
    <div className="lp-calc stagger-reveal surface-dark" data-theme="dark" ref={calcRef}>
      <div className="lp-calc-inputs">
        <p className="eyebrow">{c.title}</p>

        <label htmlFor="lp-value">
          <span>{c.valueLabel}</span>
          <output>
            $<SlidingNumber number={value} thousandSeparator="," /> / month
          </output>
        </label>
        <WakeSlider
          defaultValue={10000}
          value={value}
          min={1000}
          max={50000}
          step={1000}
          bars={32}
          height={48}
          restHeight={10}
          gap={3}
          fillColor="#7FE3C6"
          trackColor="rgba(255, 255, 255, 0.12)"
          crestColor="#D7ED83"
          sensitivity={1}
          reach={5}
          skew={0.5}
          glide={0.25}
          smoothing={90}
          ariaLabel={c.valueLabel}
          onChange={handleValueChange}
          className="lp-wake-slider"
        />

        <label htmlFor="lp-months" style={{ marginTop: '22px' }}>
          <span>{c.monthsLabel}</span>
          <output>
            <SlidingNumber number={months} />
            <span>{months === 1 ? 'month' : 'months'}</span>
          </output>
        </label>
        <WakeSlider
          defaultValue={3}
          value={months}
          min={1}
          max={12}
          step={1}
          bars={24}
          height={48}
          restHeight={10}
          gap={3}
          fillColor="#7FE3C6"
          trackColor="rgba(255, 255, 255, 0.12)"
          crestColor="#D7ED83"
          sensitivity={1}
          reach={4}
          skew={0.5}
          glide={0.25}
          smoothing={90}
          ariaLabel={c.monthsLabel}
          onChange={handleMonthsChange}
          className="lp-wake-slider"
        />
      </div>

      <div className="lp-calc-result" aria-live="polite">
        <span className="lp-calc-number">
          $<SlidingNumber number={value * months} thousandSeparator="," />
        </span>
        <span className="lp-calc-label">{c.resultLabel}</span>
        <p>{c.footnote}</p>
        <span className="sr-only" aria-atomic="true">
          {liveAnnouncement}
        </span>
      </div>
    </div>
  )
}

export function Problem() {
  return <section id="problem" className="section lp-section lp-light surface-light scroll-reveal" data-theme="light">
    <div className="container">
      <div className="section-heading">
        <div><p className="eyebrow">{PROBLEM.eyebrow}</p><Heading lines={PROBLEM.title} /></div>
        <p className="section-intro">{PROBLEM.intro}</p>
      </div>
    </div>
    <PainWall pains={PROBLEM.pains} />
    <div className="container">
      <CostOfDelay />
    </div>
  </section>
}

/* ---------- 4. SOLUTION (Process Ribbon + Services) ---------- */

export function Solution({ servicesSlot }) {
  const headingText = Array.isArray(SOLUTION.title) ? SOLUTION.title.join(' ') : SOLUTION.title

  return (
    <>
      <ProcessRibbon
        id="solution"
        eyebrow={SOLUTION.eyebrow}
        title={headingText}
      />
      {servicesSlot && (
        <section id="services" className="section lp-section lp-dark scroll-reveal" data-theme="teal">
          <div className="container">
            <div className="lp-services" style={{ marginTop: 0 }}>
              <p className="eyebrow">{SOLUTION.servicesEyebrow}</p>
              <p className="body-copy" style={{ maxWidth: '64ch', marginBottom: '24px' }}>
                Yorven is an independent software engineering studio for founders and growing businesses. We build{' '}
                <Link to="/services/websites">custom marketing websites</Link>,{' '}
                <Link to="/services/digital-products">SaaS MVPs, web applications, and mobile apps</Link>, and{' '}
                <Link to="/services/systems">custom backend and API infrastructure</Link>{' '}
                with fixed scope, weekly demos, and full code ownership.
              </p>
              {servicesSlot}
              <div className="lp-section-cta" style={{ marginTop: '32px', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', alignItems: 'center' }}>
                <ButtonRounded variant="accent" size="md" to="/services" arrow="up-right">
                  Explore all services &amp; capabilities
                </ButtonRounded>
                <Link to="/services" className="sr-only" tabIndex="-1" aria-hidden="true">
                  Explore all services &amp; capabilities
                </Link>
                <Link to="/insights" className="text-link">
                  Read engineering insights <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

/* ---------- 5. HOW IT WORKS ---------- */

export function HowItWorks() {
  return (
    <HowItWorksPath
      eyebrow={HOW.eyebrow}
      title={HOW.title}
      steps={HOW.steps}
      reassure={HOW.reassure}
    />
  )
}

/* ---------- 6. FAQ ---------- */

export function Faq() {
  const [open, setOpen] = useState(0)
  return <section id="faq" className="section lp-section lp-dark scroll-reveal" data-theme="teal">
    <div className="container lp-faq">
      <div className="lp-faq-head"><p className="eyebrow">{FAQ.eyebrow}</p><Heading lines={FAQ.title} /></div>
      <div className="lp-faq-list">
        {FAQ.items.map((item, i) => {
          const isOpen = open === i
          return <div className={`lp-faq-item stagger-reveal ${isOpen ? 'is-open' : ''}`} key={item.q}>
            <h3><button type="button" id={`faq-btn-${i}`} aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}><span>{item.q}</span><Plus className="lp-faq-icon" size={20} aria-hidden="true" /></button></h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="lp-faq-panel"><div><p>{item.a}</p></div></div>
          </div>
        })}
      </div>
    </div>
  </section>
}

/* ---------- 7. FINAL CTA (the footer is rendered by your Layout) ---------- */

export function FinalCta() {
  const whatsapp = import.meta.env.VITE_WHATSAPP_URL
  return <section className="final-cta-wrap lp-light surface-light" data-theme="light">
    <div className="final-cta lp-cta container scroll-reveal">
      <div className="cta-grid">
        <p className="eyebrow">Ready when you are</p>
        <div>
          <h2 className="masked-heading cta-heading"><span>{CTA.title[0]}</span><span className="serif-line">{CTA.title[1]}<ArrowUpRight className="cta-heading-arrow" aria-hidden="true" /></span></h2>
          <p className="body-copy">{CTA.text}</p>
          <div className="lp-cta-actions">
            <ButtonRounded variant="accent" size="lg" to={CTA.button.to} arrow="up-right">
              {CTA.button.label}
            </ButtonRounded>
            {whatsapp && <a className="text-link" href={whatsapp}>Or message us on WhatsApp <ArrowUpRight size={16} /></a>}
          </div>
          <p className="lp-cta-note">{CTA.note}</p>
        </div>
      </div>
    </div>
  </section>
}
