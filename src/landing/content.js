/*
 * ALL landing-page copy lives in this file. Edit the text here; no need to touch the components.
 *
 * Anything marked  // CONFIRM  is a promise about how Yorven works. I don't know your real terms,
 * so check each one is true before the site goes live, or change the wording to match reality.
 */

/* 1. HERO ---------------------------------------------------------------------------------- */
export const HERO = {
  // End result + the thing they fear, as three short lines (the words animate in one by one).
  lines: [['Launch', 'your', 'product'], ['without', 'the', 'delays,'], ['overruns', 'or', 'guesswork']],
  highlight: 'without',
  lede: 'Yorven designs and builds websites, apps and systems for founders and growing businesses, with the scope, price and timeline agreed before we write a line of code.',
  primary: { label: 'Start a project', to: '/contact' },
  secondary: { label: 'See how it works', href: '#how' },
  // CONFIRM: each of these three is a promise
  trust: ['Fixed scope and price before we start', 'Working progress shown every week', 'You own everything we build']
}

/* 2. SOCIAL PROOF -------------------------------------------------------------------------- */
/*
 * Real shipped work only. Never publish invented numbers or quotes.
 * Entries with  sample: true  are a dev-only preview (hidden in the production build).
 *
 * A card can have: stat + statLabel, summary, points (chips), quote + person, who, link.
 * Everything except stat, statLabel and who is optional.
 */
export const PROOF = [
  {
    stat: 'Live',
    statLabel: 'on Google Play, built end to end',
    summary: 'A learning app for Modern Classes Patna, a coaching institute: live classes and recorded lectures, mock tests with automated evaluation, Hindi and English notes, a doubts desk and a student dashboard.',
    points: ['Live classes', 'Mock tests', 'Bilingual notes', 'Doubts desk'],
    who: 'Modern Classes Patna · Coaching institute',
    link: { label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.modernclasses.patna.modern_classes_patna' }
  }

  /* Template for the next one (add a real quote only with the client's permission):
  { stat: '2.4×', statLabel: 'more enquiries in 3 months', quote: 'What the client said, in their words.', person: 'Name, Role', who: 'Business · Industry' },
  */
]

/* 3. PROBLEM ------------------------------------------------------------------------------- */
export const PROBLEM = {
  eyebrow: 'Sound familiar?',
  title: ['Building a digital product', 'shouldn’t feel like a gamble.'],
  intro: 'If you’ve hired a developer or an agency before, you probably know how this goes.',
  pains: [
    { quote: '“It’ll be ready by the end of the month.”', cost: 'Launch dates slide. Customers, sales and momentum slide with them.' },
    { quote: '“The final invoice looks nothing like the quote.”', cost: 'Budgets stretch, trust snaps, and you start second-guessing every decision.' },
    { quote: '“I’ve explained this to three different people.”', cost: 'Every handoff between strategy, design and code loses the details that mattered.' },
    { quote: '“It launched. Now nobody can change anything.”', cost: 'Fragile code turns every small update into a negotiation and another invoice.' }
  ],
  calc: {
    title: 'What a delay really costs',
    valueLabel: 'What would this product earn or save you each month once it’s live?',
    monthsLabel: 'How many months late have your past projects run?',
    resultLabel: 'delayed',
    footnote: 'That’s before the budget overrun, and before the hours you spend chasing updates.'
  }
}

/* 4. SOLUTION ------------------------------------------------------------------------------ */
export const SOLUTION = {
  eyebrow: 'A better way to build',
  title: ['One accountable team,', 'from idea to launch.'],
  intro: 'Yorven replaces the usual patchwork of freelancers, handoffs and status meetings with a single team that stays on the hook for the result.',
  features: [
    { visual: 'quote', title: 'Fixed scope and price', text: 'We agree what gets built, when, and for how much before work begins.', benefit: 'You know the number on day one, and it doesn’t change.' }, // CONFIRM
    { visual: 'weekly', title: 'A working demo every week', text: 'You get something real to click through, not a status report.', benefit: 'You always know where the project stands, while changes are still cheap.' }, // CONFIRM
    { visual: 'team', title: 'One team, no handoffs', text: 'Strategy, design and engineering sit in the same room from the start.', benefit: 'You explain it once, and it’s understood.' },
    { visual: 'design', title: 'Design and engineering together', text: 'What gets designed is what gets built, checked as we go.', benefit: 'It looks right and works right the first time.' },
    { visual: 'own', title: 'You own what we build', text: 'Code, designs and accounts are handed over in full.', benefit: 'No lock-in. You can take it anywhere, any time.' }, // CONFIRM
    { visual: 'last', title: 'Built to last', text: 'Clean, documented code on dependable foundations.', benefit: 'Small changes stay small, and the product grows with your business.' }
  ],
  servicesEyebrow: 'What we build'
}

/* 5. HOW IT WORKS -------------------------------------------------------------------------- */
export const HOW = {
  eyebrow: 'How working together works',
  title: ['Four steps.', 'No commitment until you are ready.'],
  steps: [
    { n: '01', title: 'Fixed price upfront', text: 'You get the exact price and timeline in writing before we start.' },
    { n: '02', title: 'Direct communication', text: 'You talk straight to Anshuman, the founder building your project. No account managers.' },
    { n: '03', title: 'Weekly working links', text: 'You test real progress in your browser every week instead of reading status updates.' },
    { n: '04', title: 'Full ownership', text: 'You keep 100% of the code, domain, and hosting accounts when we launch.' }
  ],
  reassure: []
}

/* 6. FAQ ----------------------------------------------------------------------------------- */
export const FAQ = {
  eyebrow: 'Questions',
  title: ['Things people ask', 'before they start.'],
  items: [
    {
      q: 'How much does a project cost?',
      a: 'Simple websites start at $500 and take 10 to 15 days. Larger custom sites run $1,300 to $1,700 over 2 to 4 weeks, and apps or CRMs start at $1,600 over 3 to 9 weeks. You always get the exact fixed price in writing before we start.'
    },
    {
      q: 'How do international payments and contracts work?',
      a: 'Contracts and invoices are issued in USD, and payments are settled via Payoneer or international bank transfer. You review and approve each weekly milestone build before paying for the next stage.'
    },
    {
      q: 'How do you handle time zones and communication?',
      a: 'We use whatever channel works best for you, including WhatsApp, Slack, or email. You get regular screen-recorded walkthroughs and live weekly demos during overlapping hours.'
    },
    {
      q: 'How long does an engagement typically take?',
      a: 'Simple websites take 10 to 15 days, and full custom sites take 2 to 4 weeks. SaaS apps, CRMs, and mobile apps typically take 3 to 9 weeks, shipped in weekly milestones.'
    },
    {
      q: 'I do not have a complete specification. Can we still start?',
      a: 'Yes. Most founders start with a rough goal rather than a technical spec. We map out the core workflow together and turn it into a clear, fixed-price plan.'
    },
    {
      q: 'Who owns the intellectual property, code, and designs?',
      a: 'You do, 100%. All source code, design files, and hosting accounts belong to your company when we launch, with zero vendor lock-in.'
    },
    {
      q: 'What if I want to adjust scope or pause part-way through?',
      a: 'Because we work in weekly milestones and you approve each stage before the next begins, you can adjust priorities or pause between milestones without penalty.'
    },
    {
      q: 'What happens after launch?',
      a: 'Every build includes 30 days of post-launch support for bug fixes and tuning. After that, you can run it with your own team or keep us on for ongoing updates.'
    },
    {
      q: 'Who will I actually be working with?',
      a: 'You work directly with Anshuman Sharma, the founder of Yorven. There are no sales reps or account managers sitting between you and the build.'
    }
  ]
}

/* 7. FINAL CTA ----------------------------------------------------------------------------- */
export const CTA = {
  title: ['Have a project in mind?'],
  text: '',
  button: { label: 'Start a project', to: '/contact' },
  note: ''
}
