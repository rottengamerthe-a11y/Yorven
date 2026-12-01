import React, { useEffect, useRef, useState } from 'react';
import { Check, FileText, KeyRound, Layers, MessageSquare } from 'lucide-react';
import './HowItWorksPath.css';

const WINDING_PATH_DESKTOP_D =
  'M 830 0 C 780 42, 725 85, 745 142 C 765 198, 835 168, 815 118 C 795 72, 705 78, 600 100 C 430 135, 250 185, 290 310 C 330 435, 495 435, 530 518 C 565 602, 735 615, 690 730 C 655 820, 520 845, 470 900';

// Responsive curved S-path with top loop flourish matching desktop aesthetic
const WINDING_PATH_MOBILE_D =
  'M 305 0 C 280 28, 250 56, 266 86 C 282 114, 322 92, 306 66 C 288 42, 232 62, 180 108 C 110 170, 62 240, 115 305 C 145 342, 165 342, 180 355 C 245 412, 298 480, 235 552 C 205 585, 190 582, 180 595 C 110 660, 68 725, 125 795 C 155 832, 168 832, 180 845 C 205 875, 185 910, 165 950';

const STEP_META = [
  { left: 'Tell us', right: 'what you need', threshold: 0.288, mobileThreshold: 0.234, Icon: MessageSquare },
  { left: 'Get a', right: 'clear plan', threshold: 0.514, mobileThreshold: 0.466, Icon: FileText },
  { left: 'Approve, then', right: 'we build', threshold: 0.692, mobileThreshold: 0.69, Icon: Layers },
  { left: 'Launch and keep', right: 'everything', threshold: 0.846, mobileThreshold: 0.916, Icon: KeyRound },
];

export function HowItWorksPath({ eyebrow, title, steps = [], reassure = [] }) {
  const stageRef = useRef(null);
  const desktopPathRef = useRef(null);
  const mobilePathRef = useRef(null);
  const [reached, setReached] = useState([false, false, false, false]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stage = stageRef.current;
    const dPath = desktopPathRef.current;
    const mPath = mobilePathRef.current;
    if (!stage || (!dPath && !mPath)) return;

    const applyOffset = (val) => {
      if (dPath) dPath.style.strokeDashoffset = val;
      if (mPath) mPath.style.strokeDashoffset = val;
    };

    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      applyOffset('0');
      setReached([true, true, true, true]);
      return;
    }

    let stageTop = 0;
    let stageHeight = 1;
    let vh = window.innerHeight || 900;
    let isMobile = window.innerWidth <= 860;
    let raf = 0;
    let lastTime = 0;
    let currentProgress = 0.03;
    let targetProgress = 0.03;

    function measure() {
      vh = window.innerHeight || 900;
      isMobile = window.innerWidth <= 860;
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + (window.scrollY || window.pageYOffset || 0);
      stageHeight = Math.max(1, rect.height);
    }

    function computeTarget() {
      const scrolled = window.scrollY || window.pageYOffset || 0;
      // On mobile, match the user's slower finger scroll pace directly at viewport center
      const start = isMobile ? stageTop - vh * 0.45 : stageTop - vh * 0.62;
      const end = isMobile ? stageTop + stageHeight - vh * 0.20 : stageTop + stageHeight - vh * 0.46;
      const raw = (scrolled - start) / Math.max(1, end - start);
      targetProgress = Math.max(0.03, Math.min(1, raw));
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
      lastTime = now;

      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        raf = 0;
      } else {
        currentProgress += diff * (1 - Math.exp(-dt * 12));
        raf = requestAnimationFrame(tick);
      }

      applyOffset((1 - currentProgress).toFixed(4));

      setReached((prev) => {
        let changed = false;
        const next = STEP_META.map((m, idx) => {
          const th = isMobile ? m.mobileThreshold : m.threshold;
          const r = currentProgress >= th;
          if (r !== prev[idx]) changed = true;
          return r;
        });
        return changed ? next : prev;
      });
    }

    function onScroll() {
      computeTarget();
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    function onResize() {
      measure();
      onScroll();
    }

    measure();
    computeTarget();
    currentProgress = targetProgress;
    applyOffset((1 - currentProgress).toFixed(4));
    setReached(STEP_META.map((m) => currentProgress >= (isMobile ? m.mobileThreshold : m.threshold)));

    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => {
        measure();
        onScroll();
      });
      ro.observe(stage);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="how"
      className="section lp-section lp-light surface-light how-path-section scroll-reveal"
      data-theme="light"
    >
      <div className="container">
        <div className="section-heading how-path-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="masked-heading">
              {title.map((line, i) => (
                <span key={line} className={i === 1 ? 'serif-line' : undefined}>
                  {line}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className="how-path-stage" ref={stageRef}>
          {/* Shared SVG gradient definition matching Yorven's deep teal & emerald theme */}
          <svg
            className="how-path-svg how-path-svg--desktop"
            viewBox="0 0 1000 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="how-path-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#082D2C" />
                <stop offset="55%" stopColor="#0B5E4F" />
                <stop offset="100%" stopColor="#0AD2A0" />
              </linearGradient>
            </defs>
            <path className="how-path-track" d={WINDING_PATH_DESKTOP_D} />
            <path
              ref={desktopPathRef}
              className="how-path-active"
              pathLength={1}
              d={WINDING_PATH_DESKTOP_D}
            />
          </svg>

          <svg
            className="how-path-svg how-path-svg--mobile"
            viewBox="0 0 360 960"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="how-path-grad-mobile" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#082D2C" />
                <stop offset="55%" stopColor="#0B5E4F" />
                <stop offset="100%" stopColor="#0AD2A0" />
              </linearGradient>
            </defs>
            <path className="how-path-track" d={WINDING_PATH_MOBILE_D} />
            <path
              ref={mobilePathRef}
              className="how-path-active how-path-active--mobile"
              pathLength={1}
              d={WINDING_PATH_MOBILE_D}
            />
          </svg>

          <ol className="how-path-nodes">
            {steps.map((s, i) => {
              const meta = STEP_META[i] || STEP_META[0];
              const Icon = meta.Icon;
              const isReached = reached[i];
              return (
                <li
                  key={s.n}
                  className={`how-node how-node--${i + 1}${isReached ? ' is-reached' : ''}`}
                >
                  <div className="how-node-headline">
                    <span>{meta.left}</span>
                    <span className="how-node-badge" aria-hidden="true">
                      <Icon size={17} strokeWidth={2.2} />
                    </span>
                    <span>{meta.right}</span>
                  </div>

                  <div className="how-node-card">
                    <div className="how-node-meta">
                      <span className="how-node-num">STEP {s.n}</span>
                      <span className="how-node-tag">{s.tag}</span>
                    </div>
                    <p className="how-node-text">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <ul className="lp-reassure">
          {reassure.map((r) => (
            <li key={r}>
              <Check size={16} strokeWidth={2.5} />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default HowItWorksPath;
