process.env.NODE_ENV = 'production'

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { seoRoutes, getRouteMeta } from '../src/data/seoData.js'
import { insights, validateArticles } from '../src/data/insights.js'

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function injectMetadata(html, meta) {
  // Title
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(meta.title)}</title>`)

  // Meta description
  if (html.includes('<meta name="description"')) {
    html = html.replace(/<meta name="description" content=".*?"\s*\/?>/s, `<meta name="description" content="${escapeHtml(meta.description)}" />`)
  } else {
    html = html.replace('</head>', `    <meta name="description" content="${escapeHtml(meta.description)}" />\n  </head>`)
  }

  // Canonical link
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/?>/s, `<link rel="canonical" href="${meta.canonical}" />`)
  } else {
    html = html.replace('</head>', `    <link rel="canonical" href="${meta.canonical}" />\n  </head>`)
  }

  // Robots
  if (html.includes('<meta name="robots"')) {
    html = html.replace(/<meta name="robots" content=".*?"\s*\/?>/s, `<meta name="robots" content="${meta.robots || 'index, follow'}" />`)
  } else {
    html = html.replace('</head>', `    <meta name="robots" content="${meta.robots || 'index, follow'}" />\n  </head>`)
  }

  // Strip existing OG, Twitter, and LD+JSON to avoid duplication
  html = html.replace(/<meta property="og:[^"]+" content=".*?"\s*\/?>\n?\s*/g, '')
  html = html.replace(/<meta name="twitter:[^"]+" content=".*?"\s*\/?>\n?\s*/g, '')
  html = html.replace(/<script type="application\/ld\+json">.*?<\/script>\n?\s*/gs, '')
  html = html.replace(/<script id="yorven-page-jsonld" type="application\/ld\+json">.*?<\/script>\n?\s*/gs, '')

  // Open Graph block
  const ogTags = [
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`,
    `<meta property="og:image" content="${meta.ogImage}" />`,
    `<meta property="og:site_name" content="Yorven" />`
  ].join('\n    ')

  // Twitter block
  const twitterTags = [
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.ogImage}" />`
  ].join('\n    ')

  // Schema.org JSON-LD
  let jsonLdBlock = ''
  if (meta.schema && meta.schema.length > 0) {
    const schemaContent = JSON.stringify(meta.schema.length === 1 ? meta.schema[0] : meta.schema)
    jsonLdBlock = `\n    <script id="yorven-page-jsonld" type="application/ld+json">${schemaContent}</script>`
  }

  const extraHead = `    ${ogTags}\n    ${twitterTags}${jsonLdBlock}\n  `
  html = html.replace('</head>', `${extraHead}</head>`)

  return html
}

async function runPrerender() {
  const distDir = path.resolve(process.cwd(), 'dist')
  const templatePath = path.join(distDir, 'index.html')
  const serverEntryPath = path.join(distDir, 'server', 'entry-server.js')

  if (!fs.existsSync(templatePath)) {
    console.error(`[Prerender] Error: Template not found at ${templatePath}. Run "vite build" first.`)
    process.exit(1)
  }

  if (!fs.existsSync(serverEntryPath)) {
    console.error(`[Prerender] Error: SSR bundle not found at ${serverEntryPath}.`)
    process.exit(1)
  }

  console.log('[Prerender] Loading SSR bundle...')
  const { render } = await import(pathToFileURL(serverEntryPath).href)
  const template = fs.readFileSync(templatePath, 'utf8')

  console.log('[Prerender] Validating article content schema...')
  validateArticles(insights)

  const routes = Object.keys(seoRoutes)
  console.log(`[Prerender] Prerendering ${routes.length} public routes...`)

  for (const route of routes) {
    const meta = getRouteMeta(route)
    const { html: appHtml } = render(route)

    let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    pageHtml = injectMetadata(pageHtml, meta)

    let targetFile
    if (route === '/') {
      targetFile = path.join(distDir, 'index.html')
      fs.writeFileSync(targetFile, pageHtml, 'utf8')
    } else {
      // Generate only flat route.html (e.g. dist/work.html) for cleanUrls + trailingSlash: false
      targetFile = path.join(distDir, `${route.slice(1)}.html`)
      fs.mkdirSync(path.dirname(targetFile), { recursive: true })
      fs.writeFileSync(targetFile, pageHtml, 'utf8')
    }
    const sizeKb = (Buffer.byteLength(pageHtml, 'utf8') / 1024).toFixed(1)
    console.log(`  ✓ ${route.padEnd(22)} -> ${path.relative(distDir, targetFile)} (${sizeKb} kB)`)
  }

  // Generate and validate sitemap.xml from prerendered indexable routes
  const SITE_ORIGIN = 'https://yorven.in'
  const LASTMOD_DATES = {
    '/': '2026-12-22',
    '/services': '2026-12-23',
    '/services/websites': '2026-12-23',
    '/services/saas-development': '2026-12-23',
    '/services/mobile-app-development': '2026-12-23',
    '/services/custom-crm-development': '2026-12-23',
    '/services/ai-automation-systems': '2026-12-23',
    '/services/digital-products': '2026-12-23',
    '/services/systems': '2026-12-23',
    '/work': '2026-12-06',
    '/work/payper-ai': '2026-12-22',
    '/work/racers-vault': '2026-12-22',
    '/work/modern-classes': '2026-12-22',
    '/work/aurix': '2026-12-22',
    '/insights': '2026-12-22',
    '/insights/saas-mvp-what-to-build-first': '2026-12-22',
    '/insights/custom-software-vs-off-the-shelf': '2026-12-22',
    '/insights/what-to-consider-before-commissioning-a-web-application': '2026-12-22',
    '/tools/saas-mvp-calculator': '2026-12-23',
    '/about': '2026-11-06',
    '/contact': '2026-11-06',
    '/privacy': '2026-11-06',
    '/terms': '2026-11-06',
    '/cookies': '2026-11-10',
  }
  const ROUTE_META = {
    '/': { changefreq: 'weekly', priority: '1.0' },
    '/services': { changefreq: 'weekly', priority: '0.9' },
    '/work': { changefreq: 'weekly', priority: '0.9' },
    '/insights': { changefreq: 'weekly', priority: '0.8' },
    '/about': { changefreq: 'monthly', priority: '0.8' },
    '/contact': { changefreq: 'monthly', priority: '0.9' },
    '/privacy': { changefreq: 'yearly', priority: '0.3' },
    '/terms': { changefreq: 'yearly', priority: '0.3' },
    '/cookies': { changefreq: 'yearly', priority: '0.3' },
  }

  function collectHtmlFiles(dir) {
    const results = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (entry.name === 'server' || entry.name === 'assets') continue
        results.push(...collectHtmlFiles(fullPath))
      } else if (entry.isFile() && entry.name.endsWith('.html') && entry.name !== '404.html') {
        results.push(fullPath)
      }
    }
    return results
  }

  const htmlFiles = collectHtmlFiles(distDir)
  const seenLocs = new Set()
  const sitemapEntries = []

  for (const filePath of htmlFiles) {
    const rel = path.relative(distDir, filePath).replace(/\\/g, '/')
    const route = rel === 'index.html' ? '/' : `/${rel.replace(/\.html$/, '')}`
    const html = fs.readFileSync(filePath, 'utf8')
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)
    const robots = robotsMatch ? robotsMatch[1].toLowerCase() : ''
    if (robots.includes('noindex')) {
      continue
    }

    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)
    const canonical = canonicalMatch ? canonicalMatch[1] : `${SITE_ORIGIN}${route}`
    const expectedLoc = route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`

    if (canonical !== expectedLoc) {
      throw new Error(`[Sitemap] Canonical mismatch for ${route}: expected ${expectedLoc}, got ${canonical}`)
    }
    if (route !== '/' && expectedLoc.endsWith('/')) {
      throw new Error(`[Sitemap] Trailing slash detected in sitemap URL: ${expectedLoc}`)
    }
    if (seenLocs.has(expectedLoc)) {
      throw new Error(`[Sitemap] Duplicate URL detected: ${expectedLoc}`)
    }
    seenLocs.add(expectedLoc)

    const meta = ROUTE_META[route] || {
      changefreq: 'monthly',
      priority: route.startsWith('/services/') || route.startsWith('/work/') ? '0.8' : '0.7',
    }
    const lastmod = LASTMOD_DATES[route]
    sitemapEntries.push({ route, loc: expectedLoc, lastmod, ...meta })
  }

  const routeOrder = Object.keys(LASTMOD_DATES)
  sitemapEntries.sort((a, b) => {
    const ia = routeOrder.indexOf(a.route)
    const ib = routeOrder.indexOf(b.route)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return a.route.localeCompare(b.route)
  })

  const urlBlocks = sitemapEntries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${entry.loc}</loc>`,
    ]
    if (entry.lastmod) {
      lines.push(`    <lastmod>${entry.lastmod}</lastmod>`)
    }
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`)
    lines.push(`    <priority>${entry.priority}</priority>`)
    lines.push('  </url>')
    return lines.join('\n')
  })

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n')

  if (!sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') || !sitemapXml.includes('</urlset>')) {
    throw new Error('[Sitemap] Invalid XML wrapper generated')
  }

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')
  const publicSitemapPath = path.resolve(distDir, '..', 'public', 'sitemap.xml')
  if (fs.existsSync(path.dirname(publicSitemapPath))) {
    fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf8')
  }
  console.log(`[Sitemap] Generated and validated sitemap.xml (${sitemapEntries.length} canonical URLs).`)

  // Remove temporary server bundle directory
  const serverDir = path.join(distDir, 'server')
  if (fs.existsSync(serverDir)) {
    fs.rmSync(serverDir, { recursive: true, force: true })
  }

  console.log('[Prerender] Prerendering completed successfully.')
}

runPrerender().catch((err) => {
  console.error('[Prerender] Fatal error:', err)
  process.exit(1)
})
