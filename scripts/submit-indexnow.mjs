/**
 * Submit canonical URLs on https://yorven.in to IndexNow (Bing endpoint).
 *
 * Usage:
 *   npm run indexnow -- https://yorven.in/services/websites https://yorven.in/work/payper-ai
 *   npm run indexnow -- --all
 */

import fs from 'node:fs'
import path from 'node:path'

const HOST = 'yorven.in'
const SITE_ORIGIN = `https://${HOST}`
const INDEXNOW_ENDPOINT = 'https://www.bing.com/indexnow'
const KEY = '6c2e9b5d3f84c5a9fe21e0d999c7250f'
const KEY_FILENAME = `${KEY}.txt`
const KEY_LOCATION = `${SITE_ORIGIN}/${KEY_FILENAME}`

function readKeyFile(rootDir) {
  const keyPath = path.join(rootDir, 'public', KEY_FILENAME)
  if (!fs.existsSync(keyPath)) {
    throw new Error(`IndexNow key file not found at ${keyPath}`)
  }
  const content = fs.readFileSync(keyPath, 'utf8')
  if (content !== KEY) {
    throw new Error(`IndexNow key file content mismatch at ${keyPath}`)
  }
  return content
}

function readSitemapUrls(rootDir) {
  const candidates = [
    path.join(rootDir, 'public', 'sitemap.xml'),
    path.join(rootDir, 'dist', 'sitemap.xml'),
  ]
  const sitemapPath = candidates.find((p) => fs.existsSync(p))
  if (!sitemapPath) {
    throw new Error('Could not find public/sitemap.xml or dist/sitemap.xml')
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8')
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1])
  if (urls.length === 0) {
    throw new Error(`No <loc> URLs found in ${sitemapPath}`)
  }
  return [...new Set(urls)]
}

function validateUrls(urls) {
  for (const rawUrl of urls) {
    let parsed
    try {
      parsed = new URL(rawUrl)
    } catch {
      throw new Error(`Invalid URL: ${rawUrl}`)
    }
    if (parsed.protocol !== 'https:' || parsed.hostname !== HOST) {
      throw new Error(`URL must belong to ${SITE_ORIGIN}: ${rawUrl}`)
    }
  }
  return urls
}

async function main() {
  const rootDir = process.cwd()
  const args = process.argv.slice(2).filter(Boolean)

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log('Usage:')
    console.log('  npm run indexnow -- https://yorven.in/services/websites')
    console.log('  npm run indexnow -- --all')
    process.exit(args.length === 0 ? 1 : 0)
  }

  const key = readKeyFile(rootDir)
  const rawUrls = args.includes('--all') ? readSitemapUrls(rootDir) : args
  const urlList = validateUrls([...new Set(rawUrls)])

  const payload = {
    host: HOST,
    key,
    keyLocation: KEY_LOCATION,
    urlList,
  }

  console.log(`[IndexNow] Submitting ${urlList.length} URL(s) to ${INDEXNOW_ENDPOINT}...`)

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  })

  const responseText = (await response.text()).trim()
  console.log(`[IndexNow] HTTP ${response.status} ${response.statusText}`)
  if (responseText) {
    console.log(`[IndexNow] Response: ${responseText}`)
  }

  if (!response.ok) {
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(`[IndexNow] Error: ${err.message}`)
  process.exit(1)
})
