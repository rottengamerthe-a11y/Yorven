import React from 'react';
import { LayoutGrid } from 'lucide-react';
import './PainWall.css';

const PAIN_META = [
  {
    kicker: 'Timeline / Drift',
    tags: ['delay', 'momentum', 'lost sales'],
    pillDark: 'High delay risk',
    pillLight: 'Weekly demos',
    status: 'Fixed milestone dates prevent slide',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="12" y="16" width="96" height="68" rx="6" fill="#fff" stroke="#14201C" strokeWidth="1.4" />
        <line x1="12" y1="32" x2="108" y2="32" stroke="#14201C" strokeWidth="1.2" opacity="0.25" />
        <rect x="22" y="42" width="38" height="8" rx="4" fill="#D2D6D4" />
        <rect x="22" y="56" width="52" height="8" rx="4" fill="#D2D6D4" />
        <rect x="22" y="70" width="74" height="8" rx="4" fill="#B3412C" opacity="0.85" />
        <line x1="72" y1="36" x2="72" y2="82" stroke="#14201C" strokeWidth="1.4" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    kicker: 'Budget / Scope Creep',
    tags: ['overrun', 'billing', 'surprises'],
    pillDark: 'Unpredictable cost',
    pillLight: 'Fixed price',
    status: 'Locked scope on day one',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="18" y="60" width="16" height="24" rx="3" fill="#D2D6D4" stroke="#14201C" strokeWidth="1.2" />
        <rect x="42" y="46" width="16" height="38" rx="3" fill="#D2D6D4" stroke="#14201C" strokeWidth="1.2" />
        <rect x="66" y="30" width="16" height="54" rx="3" fill="#D2D6D4" stroke="#14201C" strokeWidth="1.2" />
        <rect x="90" y="14" width="16" height="70" rx="3" fill="#B3412C" opacity="0.88" stroke="#14201C" strokeWidth="1.2" />
        <path d="M18 52 L50 38 L74 24 L98 10" fill="none" stroke="#14201C" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kicker: 'Team / Handoff Loss',
    tags: ['silos', 'rework', 'context'],
    pillDark: 'Details lost',
    pillLight: 'One team',
    status: 'Strategy, design & code together',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <circle cx="28" cy="30" r="11" fill="#D2D6D4" stroke="#14201C" strokeWidth="1.4" />
        <circle cx="92" cy="30" r="11" fill="#D2D6D4" stroke="#14201C" strokeWidth="1.4" />
        <circle cx="60" cy="72" r="12" fill="#fff" stroke="#B3412C" strokeWidth="1.8" />
        <path d="M40 30 H78" stroke="#14201C" strokeWidth="1.4" strokeDasharray="3 4" />
        <path d="M35 40 L52 60 M85 40 L68 60" stroke="#14201C" strokeWidth="1.4" strokeDasharray="3 4" />
        <path d="M56 26 L64 34 M64 26 L56 34" stroke="#B3412C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kicker: 'Code / Fragility',
    tags: ['lock-in', 'tech debt', 'rigid'],
    pillDark: 'Locked codebase',
    pillLight: 'Clean handoff',
    status: 'Documented code you fully own',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="20" y="22" width="80" height="58" rx="6" fill="#fff" stroke="#14201C" strokeWidth="1.4" />
        <path d="M34 40 H58 M34 52 H74 M34 64 H50" stroke="#D2D6D4" strokeWidth="4" strokeLinecap="round" />
        <rect x="68" y="48" width="22" height="18" rx="4" fill="#B3412C" opacity="0.88" stroke="#14201C" strokeWidth="1.2" />
        <path d="M73 48 V43 a6 6 0 0 1 12 0 V48" fill="none" stroke="#14201C" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    kicker: 'Design / Afterthought',
    tags: ['UX friction', 'rework', 'bounce'],
    pillDark: 'Bolted-on UI',
    pillLight: 'Design-led',
    status: 'Design & engineering built together',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="16" y="18" width="52" height="64" rx="5" fill="#fff" stroke="#14201C" strokeWidth="1.4" />
        <rect x="24" y="28" width="36" height="12" rx="2" fill="#D2D6D4" />
        <rect x="24" y="46" width="16" height="26" rx="2" fill="#D2D6D4" />
        <rect x="52" y="34" width="52" height="44" rx="5" fill="#fff" stroke="#B3412C" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M66 56 H90 M78 44 V68" stroke="#B3412C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kicker: 'Comms / Black Box',
    tags: ['silence', 'blind spots', 'risk'],
    pillDark: 'No visibility',
    pillLight: 'Weekly demos',
    status: 'Clickable progress every single week',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="22" y="22" width="76" height="56" rx="8" fill="#14201C" opacity="0.9" />
        <path d="M36 50 H48 L54 38 L62 62 L68 50 H84" fill="none" stroke="#B3412C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="88" cy="34" r="4" fill="#B3412C" />
      </svg>
    ),
  },
  {
    kicker: 'Craft / Responsive',
    tags: ['mobile', 'layout', 'polish'],
    pillDark: 'Broken mobile',
    pillLight: 'Every screen',
    status: 'Tested across desktop & mobile',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <rect x="16" y="22" width="64" height="48" rx="5" fill="#fff" stroke="#14201C" strokeWidth="1.4" />
        <rect x="24" y="30" width="48" height="10" rx="2" fill="#D2D6D4" />
        <rect x="70" y="32" width="32" height="52" rx="5" fill="#fff" stroke="#14201C" strokeWidth="1.5" />
        <rect x="76" y="42" width="34" height="12" rx="2" fill="#B3412C" opacity="0.88" />
      </svg>
    ),
  },
  {
    kicker: 'Support / Abandonment',
    tags: ['no docs', 'stranded', 'handoff'],
    pillDark: 'Zero handover',
    pillLight: 'Full ownership',
    status: 'Clean docs, accounts & ongoing care',
    art: (
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <circle cx="42" cy="50" r="18" fill="#fff" stroke="#14201C" strokeWidth="1.4" />
        <path d="M42 41 V52 M42 57 V59" stroke="#B3412C" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 50 H98 M88 42 L98 50 L88 58" fill="none" stroke="#D2D6D4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const EXTRA_PAINS = [
  {
    quote: '“We’ll figure out the design once the backend works.”',
    cost: 'Bolted-on interfaces confuse users and force expensive rebuilds later.',
  },
  {
    quote: '“Radio silence for three weeks, then a giant surprise.”',
    cost: 'Without weekly demos, small misunderstandings compound into months of rework.',
  },
  {
    quote: '“It looks great on desktop, broken on mobile.”',
    cost: 'Half your visitors bounce before they even see what you built.',
  },
  {
    quote: '“They disappeared the day after the final invoice.”',
    cost: 'When real users hit edge cases, you’re left stranded without documentation.',
  },
];

function PainCard({ pain, meta }) {
  return (
    <article className="pain-card">
      <div className="pain-card-art-col">
        <div className="pain-card-art">{meta.art}</div>
        <span className="pain-card-footnote">Common failure mode</span>
      </div>
      <div className="pain-card-body">
        <div className="pain-card-kicker">
          <LayoutGrid size={11} strokeWidth={2.2} aria-hidden="true" />
          <span>{meta.kicker}</span>
        </div>
        <h3 className="pain-card-quote">{pain.quote}</h3>
        <p className="pain-card-cost">{pain.cost}</p>
        <div className="pain-card-tags" aria-hidden="true">
          <span className="pain-card-tags-label">Tags:</span>
          {meta.tags.map((tag) => (
            <span key={tag} className="pain-card-tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="pain-card-actions" aria-hidden="true">
          <span className="pain-btn pain-btn--dark">{meta.pillDark}</span>
          <span className="pain-btn pain-btn--light">{meta.pillLight}</span>
        </div>
        <div className="pain-card-status" aria-hidden="true">
          {meta.status}
        </div>
      </div>
    </article>
  );
}

export function PainWall({ pains = [] }) {
  if (!pains.length) return null;

  const allPains = [...pains, ...EXTRA_PAINS];

  // Row 1 displays the 4 core unique cards; Row 2 displays 4 distinct complementary cards
  const row1 = [0, 1, 2, 3];
  const row2 = [4, 5, 6, 7];
  const rows = [row1, row2];

  return (
    <div className="pain-wall" aria-label="Common product build pitfalls">
      <div className="pain-wall-tilt">
        {rows.map((order, rowIdx) => (
          <div
            key={rowIdx}
            className={`pain-row pain-row--${rowIdx + 1}`}
            aria-hidden={rowIdx > 0 ? 'true' : undefined}
          >
            <div className="pain-row-track">
              {[...order, ...order].map((painIdx, itemIdx) => {
                const pain = allPains[painIdx % allPains.length];
                const meta = PAIN_META[painIdx % PAIN_META.length];
                return (
                  <PainCard
                    key={`${rowIdx}-${itemIdx}`}
                    pain={pain}
                    meta={meta}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PainWall;
