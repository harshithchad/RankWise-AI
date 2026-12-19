
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  Search,
  Target,
  Eye,
  Globe,
  Lightbulb,
  FileText,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  Database,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react'

const API_BASE_URL = 'http://127.0.0.1:8002'
const BUSINESS_ID = 'earthy-sapo'

const keywordIdeas = [
  'Ayurvedic personal care',
  'Reetha shampoo bar',
  'Herbal soaps',
  'Shampoo bars',
  'Natural skincare',
]

function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-400">{title}</p>
        <Icon size={20} className="text-blue-400" />
      </div>
      <h3 className="text-2xl font-bold text-white mt-4">{value}</h3>
      <p className="text-xs text-gray-500 mt-2">{description}</p>
    </div>
  )
}

function EvidenceCard({ title, description, status, icon: Icon }) {
  return (
    <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">
      <div className="flex items-center gap-3">
        <Icon size={21} className="text-blue-400" />
        <h4 className="text-white font-semibold">{title}</h4>
      </div>
      <p className="text-sm text-gray-400 mt-3">{description}</p>
      <div className="mt-4">
        <span className="text-xs text-yellow-400 bg-yellow-500/10 px-3 py-1.5 rounded-lg">
          {status}
        </span>
      </div>
    </div>
  )
}

function KeywordBar({ keyword, occurrences, maxOccurrences }) {
  const percentage =
    maxOccurrences > 0
      ? (occurrences / maxOccurrences) * 100
      : 0

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center gap-3">
        <p className="text-sm text-gray-300">{keyword}</p>
        <p className="text-sm font-semibold text-white">
          {occurrences} occurrences
        </p>
      </div>

      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-700"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function WebsiteKeywordRow({ item }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border-t border-gray-800">
      <button
        type="button"
        onClick={() => setExpanded((previous) => !previous)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-[#1f2937]/50 transition"
      >
        <div>
          <p className="text-white text-sm font-medium">
            {item.keyword}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Found on {item.pages_found} pages
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-blue-400 font-semibold text-sm">
            {item.occurrences} occurrences
          </span>

          {expanded ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 bg-[#0b1220]">
          <p className="text-xs text-gray-400 mb-3">
            Pages containing this exact phrase:
          </p>

          {item.page_urls?.length > 0 ? (
            <div className="space-y-2">
              {item.page_urls.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-blue-400 hover:underline break-all"
                >
                  <span>{url}</span>
                  <ExternalLink size={13} className="shrink-0" />
                </a>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500">
              This exact phrase was not found in the crawled pages.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default function SEOIntelligence() {
  const [crawlData, setCrawlData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchWebsiteAnalysis = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `${API_BASE_URL}/website-analysis/${BUSINESS_ID}`
      )

      if (!response.ok) {
        throw new Error(`Backend returned HTTP ${response.status}`)
      }

      const data = await response.json()

      if (!data.success) {
        throw new Error(
          data.message || 'Unable to load website analysis.'
        )
      }

      if (!data.available) {
        setCrawlData(null)
      } else {
        if (!Array.isArray(data.results)) {
          throw new Error('Backend returned an invalid keyword results list.')
        }

        setCrawlData(data)
      }

      setLastUpdated(new Date())
    } catch (err) {
      setError(
        err.message || 'Could not connect to the RankWise AI backend.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWebsiteAnalysis()
  }, [fetchWebsiteAnalysis])

  const results = crawlData?.results || []

  const maxOccurrences = useMemo(
    () =>
      Math.max(
        0,
        ...results.map((item) => Number(item.occurrences) || 0)
      ),
    [results]
  )

  const totalOccurrences = useMemo(
    () =>
      results.reduce(
        (total, item) => total + (Number(item.occurrences) || 0),
        0
      ),
    [results]
  )

  const formatDate = (date) => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <p className="text-blue-400 text-sm font-medium">
          SEARCH PERFORMANCE
        </p>

        <h2 className="text-2xl font-bold text-white mt-2">
          SEO Intelligence
        </h2>

        <p className="text-gray-400 mt-1">
          Evidence-based SEO insights for Earthy Sapo.
        </p>
      </div>

      {/* Business information */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <Globe className="text-blue-400" size={22} />
          <div>
            <h3 className="text-white font-semibold">Earthy Sapo</h3>
            <p className="text-gray-400 text-sm">
              Ayurvedic Personal Care · Ameerpet, Hyderabad
            </p>
          </div>
        </div>

        <a
          href="https://earthysapo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 text-sm mt-3 inline-block hover:underline"
        >
          https://earthysapo.com/
        </a>
      </div>

      {/* Website crawl analysis */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-3">
              <Search className="text-blue-400" size={22} />
              <h3 className="text-lg font-semibold text-white">
                Website Keyword Frequency
              </h3>
            </div>

            <p className="text-sm text-gray-400 mt-2">
              Actual phrase occurrences found in crawled website pages.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchWebsiteAnalysis}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm transition"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            {loading ? 'Loading...' : 'Refresh results'}
          </button>
        </div>

        {loading && (
          <div className="py-10 text-center text-gray-400">
            Loading saved website analysis...
          </div>
        )}

        {!loading && error && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <AlertCircle className="text-red-400 shrink-0" size={20} />
            <div>
              <p className="text-red-300 font-medium text-sm">
                Unable to load website analysis
              </p>
              <p className="text-red-200/70 text-sm mt-1">
                {error}
              </p>
              <button
                type="button"
                onClick={fetchWebsiteAnalysis}
                className="text-sm text-blue-400 mt-3 hover:underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {!loading && !error && !crawlData && (
          <div className="text-center py-8 bg-[#0b1220] rounded-xl">
            <AlertCircle className="mx-auto text-yellow-400" size={28} />
            <p className="text-white mt-3 font-medium">
              No website crawl available
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Run the website analysis endpoint in Swagger UI first.
            </p>
          </div>
        )}

        {!loading && !error && crawlData && (
          <>
            {/* Crawl metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0b1220] rounded-xl p-4">
                <p className="text-gray-400 text-xs">
                  Pages crawled
                </p>
                <p className="text-2xl font-bold text-white mt-2">
                  {crawlData.pages_crawled}
                </p>
              </div>

              <div className="bg-[#0b1220] rounded-xl p-4">
                <p className="text-gray-400 text-xs">
                  Total phrase occurrences
                </p>
                <p className="text-2xl font-bold text-white mt-2">
                  {totalOccurrences}
                </p>
              </div>

              <div className="bg-[#0b1220] rounded-xl p-4">
                <p className="text-gray-400 text-xs">
                  Crawl status
                </p>
                <p className="text-lg font-semibold text-green-400 mt-2 capitalize">
                  {crawlData.crawl_status || 'Completed'}
                </p>
              </div>
            </div>

            {/* Evidence notice */}
            <div className="flex items-start gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6">
              <Database
                size={19}
                className="text-blue-400 shrink-0 mt-0.5"
              />
              <div>
                <p className="text-blue-300 text-sm font-medium">
                  Website text occurrence evidence
                </p>
                <p className="text-blue-200/70 text-xs mt-1">
                  Counts represent exact phrase occurrences in accessible
                  HTML page text. They do not represent Google rankings,
                  search volume, impressions or traffic. Repeated website
                  template text may contribute to these counts.
                </p>
              </div>
            </div>

            {/* Bar graph */}
            <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">
              <h4 className="text-white font-semibold mb-5">
                Keyword Occurrence Comparison
              </h4>

              {results.length > 0 ? (
                <div className="space-y-5">
                  {results.map((item) => (
                    <KeywordBar
                      key={item.keyword}
                      keyword={item.keyword}
                      occurrences={Number(item.occurrences) || 0}
                      maxOccurrences={maxOccurrences}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">
                  No keyword occurrence records are available.
                </p>
              )}
            </div>

            {/* Detailed page results */}
            <div className="bg-[#0b1220] border border-gray-800 rounded-xl overflow-hidden mt-6">
              <div className="p-5">
                <h4 className="text-white font-semibold">
                  Keyword Page-Level Evidence
                </h4>
                <p className="text-gray-400 text-xs mt-1">
                  Expand a keyword to see the website pages where it was found.
                </p>
              </div>

              {results.map((item) => (
                <WebsiteKeywordRow
                  key={item.keyword}
                  item={item}
                />
              ))}
            </div>

            <div className="flex flex-wrap justify-between gap-2 text-xs text-gray-500 mt-4">
              <span>Crawl ID: {crawlData.crawl_id}</span>
              <span>
                Last crawl: {formatDate(crawlData.crawled_at)}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Search performance notice */}
      <div className="flex items-start gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
        <AlertCircle
          size={20}
          className="text-yellow-400 shrink-0 mt-0.5"
        />
        <div>
          <p className="text-yellow-300 text-sm font-medium">
            Search performance metrics are not yet verified
          </p>
          <p className="text-yellow-200/70 text-sm mt-1">
            Website phrase frequency is available, but verified search
            rankings, search volumes, impressions, clicks and competitor
            measurements have not been supplied.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          title="Keyword Ideas"
          value={keywordIdeas.length}
          description="Keyword phrases configured for analysis"
          icon={Search}
        />

        <MetricCard
          title="Verified Rankings"
          value="Not available"
          description="No verified ranking measurements supplied"
          icon={Target}
        />

        <MetricCard
          title="Search Impressions"
          value="Not available"
          description="Search Console metrics not supplied"
          icon={Eye}
        />

        <MetricCard
          title="Competitor Data"
          value="Not available"
          description="No verified competitor records supplied"
          icon={Globe}
        />
      </div>

      {/* Evidence categories */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Database className="text-purple-400" size={22} />
          <div>
            <h3 className="text-lg font-semibold text-white">
              SEO Evidence Overview
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Differentiate observations, hypotheses and verified results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <EvidenceCard
            title="Website Observations"
            description="The crawler analyzed accessible website pages and recorded exact keyword phrase occurrences."
            status="Website occurrence evidence"
            icon={FileText}
          />

          <EvidenceCard
            title="Keyword Hypotheses"
            description="Potential keywords for Earthy Sapo products. Their search demand and rankings are not established."
            status="Hypothesis · Not verified"
            icon={Lightbulb}
          />

          <EvidenceCard
            title="Verified Search Metrics"
            description="No verified Google Search Console or equivalent ranking and traffic measurements are currently available."
            status="Data not supplied"
            icon={CheckCircle2}
          />

          <EvidenceCard
            title="Simulated Metrics"
            description="Simulated values must remain separate from actual business performance and must never be presented as real results."
            status="Not used as real metrics"
            icon={BarChart3}
          />
        </div>
      </div>

      {/* Keyword opportunities */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">
            Keyword Opportunities
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Target keyword ideas configured for Earthy Sapo.
          </p>

          <p className="text-xs text-yellow-400 mt-2">
            These are hypotheses, not verified search-volume or ranking data.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[550px]">
            <thead className="bg-[#1f2937] text-gray-400 text-xs uppercase">
              <tr>
                <th className="p-4">Keyword idea</th>
                <th className="p-4">Evidence type</th>
                <th className="p-4">Search volume</th>
                <th className="p-4">Ranking</th>
              </tr>
            </thead>

            <tbody>
              {keywordIdeas.map((keyword) => (
                <tr key={keyword} className="border-t border-gray-800">
                  <td className="p-4 text-white text-sm">
                    {keyword}
                  </td>

                  <td className="p-4">
                    <span className="text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-lg text-xs">
                      Hypothesis
                    </span>
                  </td>

                  <td className="p-4 text-gray-400 text-sm">
                    Not verified
                  </td>

                  <td className="p-4 text-gray-400 text-sm">
                    Not measured
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Competitor intelligence */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <Globe className="text-purple-400" size={22} />

          <div>
            <h3 className="text-lg font-semibold text-white">
              Competitor Intelligence
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Competitor information has not yet been verified or added.
            </p>
          </div>
        </div>

        <div className="mt-5 bg-[#0b1220] border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-yellow-400" size={20} />

            <p className="text-gray-300 text-sm">
              No competitor names, keyword counts, ranking movements
              or traffic comparisons are currently available.
            </p>
          </div>
        </div>
      </div>

      {/* Last frontend refresh */}
      {lastUpdated && (
        <p className="text-xs text-gray-500 text-right">
          Dashboard data fetched: {formatDate(lastUpdated)}
        </p>
      )}
    </div>
  )
}
