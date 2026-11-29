import React, { useEffect, useRef, useState } from 'react';
import './ProcessRibbon.css';

const t = (x, y, s) => <text x={x} y={y} className="v-text">{s}</text>;

export const DEFAULT_RIBBON_CARDS = [
  {
    title: 'Fixed scope and price',
    text: 'We agree what gets built, when, and for how much before work begins.',
    benefit: 'You know the number on day one, and it doesn’t change.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        <rect x="42" y="14" width="176" height="122" rx="6" className="v-panel" />
        <rect x="58" y="30" width="64" height="6" rx="2" className="v-dim" />
        <rect x="168" y="30" width="34" height="6" rx="2" className="v-line v-anim" style={{ '--d': '0s' }} />
        <rect x="58" y="50" width="86" height="6" rx="2" className="v-dim" />
        <rect x="168" y="50" width="34" height="6" rx="2" className="v-line v-anim" style={{ '--d': '.15s' }} />
        <rect x="58" y="70" width="52" height="6" rx="2" className="v-dim" />
        <rect x="168" y="70" width="34" height="6" rx="2" className="v-line v-anim" style={{ '--d': '.3s' }} />
        <line x1="58" y1="92" x2="202" y2="92" className="v-rule" />
        {t(58, 116, 'FIXED TOTAL')}
        <rect x="156" y="104" width="46" height="16" rx="3" className="v-total v-anim" style={{ '--d': '.5s' }} />
        <path d="M193 22 v-5 a5 5 0 0 1 10 0 v5 M190 22 h16 v11 h-16 z" className="v-stroke v-lock" transform="translate(-4 -8)" />
      </svg>
    ),
  },
  {
    title: 'A working demo every week',
    text: 'You get something real to click through, not a status report.',
    benefit: 'You always know where the project stands, while changes are still cheap.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={42 + i * 48} y="24" width="32" height="88" rx="4" className="v-panel" />
            <rect x={42 + i * 48} y={112 - (28 + i * 20)} width="32" height={28 + i * 20} rx="3" className="v-line v-grow v-anim" style={{ '--d': `${i * 0.18}s` }} />
            {t(48 + i * 48, 132, `WK ${i + 1}`)}
          </g>
        ))}
        <path d="M54 14 l5 5 l9 -10" pathLength={1} className="v-stroke v-draw v-anim" style={{ '--d': '.9s' }} transform="translate(144 -2)" />
      </svg>
    ),
  },
  {
    title: 'One team, no handoffs',
    text: 'Strategy, design and engineering sit in the same room from the start.',
    benefit: 'You explain it once, and it’s understood.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        {[[44, 30], [216, 30], [44, 120], [216, 120]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2="130" y2="75" pathLength={1} className="v-stroke v-draw v-anim" style={{ '--d': `${i * 0.15}s` }} />
            <circle cx={x} cy={y} r="7" className="v-dot" />
          </g>
        ))}
        <circle cx="130" cy="75" r="22" className="v-ring v-pulse" />
        <circle cx="130" cy="75" r="14" className="v-core" />
        {t(24, 16, 'STRATEGY')}
        {t(196, 16, 'DESIGN')}
        {t(32, 142, 'BUILD')}
        {t(204, 142, 'TEST')}
      </svg>
    ),
  },
  {
    title: 'Design and engineering together',
    text: 'What gets designed is what gets built, checked as we go.',
    benefit: 'It looks right and works right the first time.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        <rect x="16" y="26" width="92" height="98" rx="6" className="v-panel" />
        <rect x="26" y="36" width="72" height="12" rx="2" className="v-dim" />
        <rect x="26" y="56" width="32" height="56" rx="2" className="v-dim" />
        <rect x="64" y="56" width="34" height="24" rx="2" className="v-dim" />
        <rect x="64" y="86" width="34" height="26" rx="2" className="v-dim" />
        <path d="M118 75 H146" className="v-stroke v-flow" />
        <path d="M140 68 l8 7 l-8 7" className="v-stroke" />
        <rect x="156" y="26" width="88" height="98" rx="6" className="v-panel" />
        <text x="200" y="86" textAnchor="middle" className="v-code">{'</>'}</text>
      </svg>
    ),
  },
  {
    title: 'You own what we build',
    text: 'Code, designs and accounts are handed over in full.',
    benefit: 'No lock-in. You can take it anywhere, any time.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        <circle cx="86" cy="75" r="30" className="v-ring v-spin" />
        <circle cx="86" cy="75" r="20" className="v-stroke" />
        <path d="M78 75 l6 6 l11 -13" pathLength={1} className="v-stroke v-draw v-anim" style={{ '--d': '.3s' }} />
        <path d="M116 75 H206 M184 75 v16 M200 75 v11" className="v-stroke" />
        {t(126, 62, 'YOURS')}
      </svg>
    ),
  },
  {
    title: 'Built to last',
    text: 'Clean, documented code on dependable foundations.',
    benefit: 'Small changes stay small, and the product grows with your business.',
    art: (
      <svg viewBox="0 0 260 150" aria-hidden="true" className="lp-vis">
        <g className="v-rule">
          {[40, 75, 110].map((y) => (
            <line key={y} x1="16" y1={y} x2="244" y2={y} />
          ))}
        </g>
        <path d="M16 96 H84 L98 48 L114 124 L128 96 H244" className="v-stroke v-beat" />
        {t(16, 22, 'STEADY UNDER LOAD')}
      </svg>
    ),
  },
];

export function ProcessRibbon({
  eyebrow = 'A better way to build',
  title = 'One accountable team, from idea to launch.',
  cards = DEFAULT_RIBBON_CARDS,
  id = 'solution',
  className = '',
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const countRef = useRef(null);
  const nowRef = useRef(null);
  const dotsRef = useRef(null);
  const dotSliderRef = useRef(null);
  const bigRef = useRef(null);
  const [isJs, setIsJs] = useState(false);

  const N = cards.length;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsJs(true);
    document.documentElement.classList.add('js');

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cardEls = Array.prototype.slice.call(section.querySelectorAll('.card'));
    const elCount = countRef.current;
    const elNow = nowRef.current;
    const elDots = dotsRef.current;
    const elDotSlider = dotSliderRef.current;
    const elBig = bigRef.current;

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let vw = 0;
    let vh = 0;
    let cw = 0;
    let ch = 0;
    let S = 0;
    let A = 0;
    let HW = 0;
    let LAMBDA = 0;
    let fit = 1;

    let current = -1;
    let visible = false;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let ps = 0;
    let started = false;

    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: false };
    const sparks = [];
    for (let q = 0; q < 16; q++) {
      sparks.push({
        u: Math.random(),
        sp: 0.015 + Math.random() * 0.03,
        k: (Math.random() - 0.5) * 1.5,
        r: 1.2 + Math.random() * 2.2,
        tw: Math.random() * 6,
      });
    }

    function sectionTop() {
      if (!section) return 0;
      return section.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
    }

    let sTop = 0;
    let sSpan = 0;

    function measure() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      cw = (cardEls[0] && cardEls[0].offsetWidth) || Math.min(360, vw * 0.78);
      ch = 0;
      cardEls.forEach((c) => {
        ch = Math.max(ch, c.offsetHeight);
      });
      if (!ch) ch = 420;
      fit = Math.max(0.56, Math.min(0.95, (vh * 0.56) / ch));
      S = cw * fit * (vw < 700 ? 1.12 : 1.3);
      A = vh * 0.11;
      HW = vh * 0.095;
      LAMBDA = S * 2.1;

      // Cache metrics to avoid forced synchronous layout reflows during RAF loop
      if (section) {
        sTop = section.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
        sSpan = Math.max(1, section.offsetHeight - vh);
      }
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function ribbonY(wx, cy, ph) {
      return cy + A * Math.sin((2 * Math.PI * wx) / LAMBDA + 0.5 + ph);
    }

    function ribbonSlope(wx, ph) {
      return ((A * 2 * Math.PI) / LAMBDA) * Math.cos((2 * Math.PI * wx) / LAMBDA + 0.5 + ph);
    }

    function drawRibbon(camX, cy, vel) {
      const ph = reduce ? 0 : clock * 0.35 + vel * 0.6;
      const hwNow = HW * (1 + 0.55 * Math.min(1, Math.abs(vel)));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      const step = vw < 700 ? 6 : 8;
      const x0 = camX - vw / 2 - 30;
      const x1 = camX + vw / 2 + 30;
      let prev = null;
      const rim = [];

      for (let wx = x0; wx <= x1; wx += step) {
        const y = ribbonY(wx, cy, ph);
        const sl = ribbonSlope(wx, ph);
        const len = Math.hypot(sl, 1);
        const nx = -sl / len;
        const ny = 1 / len;
        const phi = (2 * Math.PI * wx) / (LAMBDA * 0.5) + 0.9 + (reduce ? 0 : clock * 0.5);
        const cs = Math.cos(phi);
        const hw = hwNow * cs;
        const sx = vw / 2 + (wx - camX);
        const cur = { x: sx, y, tx: sx + nx * hw, ty: y + ny * hw, bx: sx - nx * hw, by: y - ny * hw, cs, wx };

        if (prev) {
          const c = (prev.cs + cur.cs) / 2;
          const b = Math.abs(c);
          const midX = (prev.x + cur.x) * 0.5;
          const wave = 0.5 + 0.5 * Math.sin(midX * 0.003 - (reduce ? 0 : clock * 0.35));

          // Transverse linear gradient across the ribbon surface for rich 3D curvature
          const grad = ctx.createLinearGradient(
            (prev.tx + cur.tx) * 0.5,
            (prev.ty + cur.ty) * 0.5,
            (prev.bx + cur.bx) * 0.5,
            (prev.by + cur.by) * 0.5
          );

          if (c > 0) {
            // Front-facing luxurious satin obsidian-emerald surface
            const crestR = lerp(32, 185, Math.pow(b, 2) * wave) | 0;
            const crestG = lerp(105, 245, Math.pow(b, 2) * wave) | 0;
            const crestB = lerp(92, 195, Math.pow(b, 2) * wave) | 0;

            const coreR = lerp(8, 22, b) | 0;
            const coreG = lerp(38, 86, b) | 0;
            const coreB = lerp(32, 72, b) | 0;

            grad.addColorStop(0, `rgba(215, 245, 215, ${(0.35 + 0.45 * b * wave).toFixed(3)})`);
            grad.addColorStop(0.18, `rgba(${crestR}, ${crestG}, ${crestB}, 0.98)`);
            grad.addColorStop(0.58, `rgba(${coreR}, ${coreG}, ${coreB}, 0.98)`);
            grad.addColorStop(1.0, 'rgba(5, 20, 17, 0.99)');
          } else {
            // Back-facing deep velvety smoked obsidian
            const backR = lerp(6, 18, b) | 0;
            const backG = lerp(18, 52, b) | 0;
            const backB = lerp(16, 44, b) | 0;

            grad.addColorStop(0, `rgba(14, 46, 38, ${(0.6 + 0.3 * b).toFixed(3)})`);
            grad.addColorStop(0.5, `rgba(${backR}, ${backG}, ${backB}, 0.98)`);
            grad.addColorStop(1.0, 'rgba(3, 10, 8, 0.99)');
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(prev.tx, prev.ty);
          ctx.lineTo(cur.tx, cur.ty);
          ctx.lineTo(cur.bx, cur.by);
          ctx.lineTo(prev.bx, prev.by);
          ctx.closePath();
          ctx.fill();

          if (c > 0 && b > 0.18) {
            rim.push(prev.tx, prev.ty, cur.tx, cur.ty);
          }
        }
        prev = cur;
      }

      // Luminous chamfered rim light along the crest batched in a single draw call
      if (rim.length > 0) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = 'rgba(225, 250, 220, 0.55)';
        ctx.beginPath();
        for (let r2 = 0; r2 < rim.length; r2 += 4) {
          ctx.moveTo(rim[r2], rim[r2 + 1]);
          ctx.lineTo(rim[r2 + 2], rim[r2 + 3]);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Luxury micro-stardust embers drifting along the ribbon
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        const u = reduce ? sp.u : (sp.u + clock * sp.sp) % 1;
        const wx2 = x0 + u * (x1 - x0);
        const y2 = ribbonY(wx2, cy, ph);
        const sl2 = ribbonSlope(wx2, ph);
        const l2 = Math.hypot(sl2, 1);
        const phi2 = (2 * Math.PI * wx2) / (LAMBDA * 0.5) + 0.9 + (reduce ? 0 : clock * 0.5);
        const cosWidth = Math.cos(phi2);
        const widthFactor = Math.min(1, Math.abs(cosWidth) * 2.5);
        if (widthFactor < 0.05) continue;
        const hw2 = hwNow * cosWidth * sp.k * 0.8;
        const px = vw / 2 + (wx2 - camX) + (-sl2 / l2) * hw2;
        const py = y2 + (1 / l2) * hw2;
        const a = (0.45 + 0.45 * Math.sin(clock * 2.5 + sp.tw)) * widthFactor;
        const rad = (0.9 + sp.r * 0.7) * widthFactor;
        const gr = ctx.createRadialGradient(px, py, 0, px, py, rad * 2);
        gr.addColorStop(0, `rgba(255,255,240,${a.toFixed(2)})`);
        gr.addColorStop(0.5, `rgba(215,245,160,${(a * 0.6).toFixed(2)})`);
        gr.addColorStop(1, 'rgba(127,227,198,0)');
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(px, py, rad * 2, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    function render(dt) {
      const scrolled = window.scrollY || window.pageYOffset || 0;
      const target = sSpan > 0 ? Math.max(0, Math.min(1, (scrolled - sTop) / sSpan)) : 0;
      if (!started) {
        ps = target;
        started = true;
      }
      const prevPs = ps;
      // Responsive lerp: crisp and immediate to user scroll, eliminating sluggish double-smoothed lag
      const rate = reduce ? 100 : (window.__lenis ? 20 : 14);
      ps = reduce ? target : ps + (target - ps) * (1 - Math.exp(-dt * rate));
      if (Math.abs(target - ps) < 0.0004) {
        ps = target;
      }
      const vel = reduce ? 0 : Math.max(-1, Math.min(1, ((ps - prevPs) / Math.max(dt, 0.001)) * N * 0.35));

      if (ptr.on) {
        ptr.x += (ptr.tx - ptr.x) * 0.12;
        ptr.y += (ptr.ty - ptr.y) * 0.12;
      } else if (ptr.x !== 0 || ptr.y !== 0) {
        ptr.x += (0 - ptr.x) * 0.15;
        ptr.y += (0 - ptr.y) * 0.15;
        if (Math.abs(ptr.x) < 0.001) ptr.x = 0;
        if (Math.abs(ptr.y) < 0.001) ptr.y = 0;
      }

      const camX = ps * (N - 1) * S;
      const cy = vh * 0.58;
      drawRibbon(camX, cy, vel);

      if (elDotSlider) {
        elDotSlider.style.transform = `scaleX(${Math.max(0, Math.min(1, ps)).toFixed(4)})`;
      }

      const idx = Math.max(0, Math.min(N - 1, Math.round(ps * (N - 1))));

      for (let i = 0; i < N; i++) {
        const wx = i * S;
        const dx = wx - camX;
        const distFromCenter = Math.abs(dx);
        const el = cardEls[i];
        if (!el) continue;

        // Cull offscreen cards completely to save compositor work
        if (distFromCenter > vw / 2 + cw + 40) {
          if (el.style.display !== 'none') {
            el.style.display = 'none';
          }
          continue;
        } else if (el.style.display === 'none') {
          el.style.display = 'flex';
        }

        const x = vw / 2 + dx;
        const y = cy + (ribbonY(wx, cy, 0) - cy) * 0.45;
        const near = Math.min(1, distFromCenter / (S * 1.4));
        const scale = fit * (1 - 0.14 * near);
        const tilt = (Math.atan(ribbonSlope(wx, 0)) * 180) / Math.PI * 0.35 * near;
        const rotY = Math.max(-20, Math.min(20, (-dx / vw) * 40)) * Math.min(1, near * 1.6);
        const act = i === idx ? 1 - near : 0;
        const extraY = ptr.on ? ptr.x * 7 * act : 0;
        const extraX = ptr.on ? -ptr.y * 5 * act : 0;
        const op = Math.max(0, 1 - (0.62 * Math.max(0, near - 0.2)) / 0.8);

        el.style.transform = `translate3d(${(x - cw / 2).toFixed(1)}px,${(y - ch / 2).toFixed(1)}px,0) rotateX(${extraX.toFixed(2)}deg) rotateY(${(rotY + extraY).toFixed(2)}deg) rotateZ(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = op.toFixed(3);
        el.style.zIndex = String(100 - Math.round(near * 50));
        el.style.pointerEvents = i === idx ? 'auto' : 'none';

        if (i === idx && ptr.on) {
          el.style.setProperty('--gx', ((ptr.x + 0.5) * 100).toFixed(0) + '%');
          el.style.setProperty('--gy', ((ptr.y + 0.5) * 100).toFixed(0) + '%');
          el.style.setProperty('--go', '1');
        }
      }

      if (idx !== current) {
        current = idx;
        const pct = (-idx * 100) / N;
        if (elCount) {
          elCount.style.transform = `translate3d(0, ${pct}%, 0)`;
        }
        if (elNow) {
          elNow.style.transform = `translate3d(0, ${pct}%, 0)`;
        }
        if (elBig) {
          elBig.style.transform = `translateY(${pct}%)`;
        }
        cardEls.forEach((c, i) => {
          c.classList.toggle('is-active', i === idx);
        });
        if (elDots) {
          const btns = elDots.querySelectorAll('button');
          btns.forEach((b, i) => {
            if (i === idx) b.setAttribute('aria-current', 'true');
            else b.removeAttribute('aria-current');
          });
        }
      }
    }

    function loop(now) {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      clock += dt;
      render(dt);
      raf = requestAnimationFrame(loop);
    }

    function wake() {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          wake();
        },
        { rootMargin: '100px 0px' }
      );
      observer.observe(section);
    } else {
      visible = true;
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      ptr.on = true;
      ptr.tx = e.clientX / (vw || window.innerWidth) - 0.5;
      ptr.ty = e.clientY / (vh || window.innerHeight) - 0.5;
    };

    const onPointerLeave = () => {
      ptr.on = false;
      ptr.tx = 0;
      ptr.ty = 0;
    };

    const onResize = () => {
      measure();
      started = false;
      wake();
    };

    const onScroll = () => {
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measure();
        wake();
      });
    }

    measure();
    wake();

    window.__ribbon = {
      progress: () => ps,
      scrollToCard: (i) => scrollToCard(i),
    };

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      delete window.__ribbon;
    };
  }, [N]);

  const scrollToCard = (i) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = rect.top + (window.scrollY || window.pageYOffset || 0);
    const targetTop = top + (i / (N - 1)) * (sectionRef.current.offsetHeight - window.innerHeight);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetTop, { immediate: reduce });
    } else {
      window.scrollTo({ top: targetTop, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`ribbon ${isJs ? 'is-js' : ''} ${className}`.trim()}
      id={id}
      aria-labelledby="rb-title"
      style={{ '--n': N }}
    >
      <div className="stage">
        {/* Big background sliding number */}
        <div className="rb-big" aria-hidden="true">
          <span className="rb-big-in" ref={bigRef} id="rb-big">
            {cards.map((_, i) => (
              <span key={i}>{String(i + 1).padStart(2, '0')}</span>
            ))}
          </span>
        </div>

        {/* 2D Canvas Ribbon */}
        <canvas ref={canvasRef} className="rb-canvas" aria-hidden="true" />

        {/* Eyebrow and heading matching the site */}
        <div className="rb-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="rb-title">{title}</h2>
        </div>

        {/* 6 Riding Glass Cards */}
        <ol className="rb-track">
          {cards.map((c, i) => (
            <li key={c.title} className="card" data-title={c.title}>
              <div className="art">
                {c.art}
              </div>
              <div className="body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.benefit && (
                  <div className="get">
                    <span>YOU GET</span>
                    <strong>{c.benefit}</strong>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Heads-up display with smooth sliding count, active title, and continuous dot indicator */}
        <div className="rb-hud" role="group" aria-label="Ribbon progress">
          <span className="rb-count" id="rb-count">
            <span className="rb-count-win" aria-hidden="true">
              <span className="rb-count-track" ref={countRef}>
                {cards.map((_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                ))}
              </span>
            </span>
            <span> / {String(N).padStart(2, '0')}</span>
          </span>
          <span className="rb-now" id="rb-now">
            <span className="rb-now-track" ref={nowRef}>
              {cards.map((c) => (
                <span key={c.title}>{c.title}</span>
              ))}
            </span>
          </span>
          <span className="rb-dots" ref={dotsRef} id="rb-dots">
            <span className="rb-dot-slider" ref={dotSliderRef} aria-hidden="true" />
            {cards.map((c, i) => (
              <button
                key={c.title}
                type="button"
                aria-label={`Go to: ${c.title}`}
                aria-current={i === 0 ? 'true' : undefined}
                onClick={() => scrollToCard(i)}
              />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

export default ProcessRibbon;
