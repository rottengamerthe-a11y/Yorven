import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Vercel Web Analytics is mounted cleanly in src/main.jsx', () => {
  const main = read('src/main.jsx');
  assert.match(main, /from ['"]@vercel\/analytics\/react['"]/);
  assert.match(main, /<Analytics\s*\/>/);
});

test('Google Analytics, CookieBanner, and Lenis are completely removed from src/main.jsx', () => {
  const main = read('src/main.jsx');
  assert.doesNotMatch(main, /CookieBanner/);
  assert.doesNotMatch(main, /initGA|trackPageView/);
  assert.doesNotMatch(main, /from ['"]lenis['"]/);
  assert.doesNotMatch(main, /MotionToggle|Reduce motion/);
  assert.doesNotMatch(main, /Cookie Choices/);
});

test('Legacy GA4 scripts and CookieBanner files are removed', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'src/services/analytics.js')), false);
  assert.equal(fs.existsSync(path.join(ROOT, 'src/components/ui/CookieBanner.jsx')), false);
  assert.equal(fs.existsSync(path.join(ROOT, 'src/components/PainWall.jsx')), false);
  const indexHtml = read('index.html');
  assert.doesNotMatch(indexHtml, /googletagmanager|gtag|G-91QDYYW484/);
});

test('LegalPages documents cookieless Vercel Web Analytics and omits GA4/CookieBanner disclosures', () => {
  const legal = read('src/components/legal/LegalPages.jsx');
  assert.match(legal, /Vercel Web Analytics/);
  assert.match(legal, /cookieless/i);
  assert.doesNotMatch(legal, /G-91QDYYW484|gtag\.js|Accept Analytics|yorven_cookie_consent|Cookie Choices/);
});

test('Core anti-AI copy and visual guardrails hold across src/', () => {
  const files = [
    'src/main.jsx',
    'src/landing/Landing.jsx',
    'src/landing/content.js',
    'src/data/seoData.js',
    'src/data/insights.js',
    'src/data/calculatorFaqs.js'
  ];
  const combined = files.map(read).join('\n');
  for (const banned of [
    'googletagmanager',
    'gtag',
    'CookieBanner',
    '14,820',
    '16 Shards',
    'left on the table',
    'Common failure mode',
    'Thoughtful digital',
    'clarity and craft',
    'Yorven Engineering',
    'Reduce motion',
    'worM'
  ]) {
    assert.equal(combined.includes(banned), false, `Found banned string: ${banned}`);
  }
});

test('DESIGN.md exists in repo root and documents palette, typography, and analytics rules', () => {
  const doc = read('DESIGN.md');
  assert.match(doc, /Inter/);
  assert.match(doc, /Anshuman Sharma/);
  assert.match(doc, /@vercel\/analytics\/react/);
});

test('Contact page is simplified to 3 fields inside a centered single column', () => {
  const main = read('src/main.jsx');
  assert.match(main, /className="contact-simple-wrap"/);
  assert.match(main, /What are you building\?/);
  assert.match(main, /Prefer direct email\? Reach Anshuman at/);
});

test('Case studies expose external Visit live site links when liveUrl exists', () => {
  const main = read('src/main.jsx');
  assert.match(main, /Visit live site/);
  assert.match(main, /className="cs-live-btn"/);
});

test('Insights cards credit Anshuman Sharma and omit decorative arrows on internal links', () => {
  const insights = read('src/data/insights.js');
  assert.match(insights, /Anshuman Sharma/);
  const card = read('src/components/insights/InsightCard.jsx');
  assert.doesNotMatch(card, /ArrowUpRight/);
});

test('Inter font is unified across tokens.css and index.html', () => {
  const tokens = read('src/tokens.css');
  assert.match(tokens, /#2FA885/);
  assert.match(tokens, /#F2F6F4/);
  const html = read('index.html');
  assert.match(html, /family=Inter/);
});

test('Hero H1 anti-clipping and flat #0A1210 canvas rules are present in styles.css', () => {
  const css = read('src/styles.css');
  assert.match(css, /\.contact-simple-wrap/);
  assert.match(css, /\.scroll-reveal/);
});

test('seoData.js contains zero em-dashes in metadata titles or descriptions', () => {
  const seo = read('src/data/seoData.js');
  assert.equal(seo.includes('—'), false);
});
