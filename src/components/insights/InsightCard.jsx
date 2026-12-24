import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { calculateReadingTime } from '../../data/insights.js'

function formatShortMonth(isoDate) {
  if (!isoDate) return ''
  const parsed = new Date(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export function InsightCard({ article, featured = false, headingLevel = 'h2' }) {
  if (!article) return null

  const HeadingTag = headingLevel === 'h3' ? 'h3' : 'h2'
  const readingTime = calculateReadingTime(article.sections)
  const metaParts = [article.category, readingTime, formatShortMonth(article.publishedAt)].filter(Boolean)

  return (
    <Link to={`/insights/${article.slug}`} className={`insight-card ${featured ? 'is-featured' : ''}`}>
      <p className="ic-meta-line">{metaParts.join(' · ')}</p>

      <HeadingTag className="ic-title">{article.title}</HeadingTag>

      <span className="ic-read-indicator">
        <span>Read</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </Link>
  )
}

export default InsightCard
