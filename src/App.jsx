
import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  Globe,
  Search,
  Bot,
  Brain,
  Lightbulb,
  BookOpen,
  Menu,
  X,
  RefreshCw,
  MapPin,
  Activity
} from 'lucide-react'

import MemoryEngine from './components/MemoryEngine'
import WebsiteWorkspace from './components/WebsiteWorkspace'
import SEOIntelligence from './components/SEOIntelligence'
import AIAgent from './components/AIAgent'
import Recommendations from './components/Recommendations'
import Citations from './components/Citations'

const API_URL = 'http://127.0.0.1:8002'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Website Workspace', icon: Globe },
  { name: 'SEO Intelligence', icon: Search },
  { name: 'AI Agent', icon: Bot },
  { name: 'Memory Timeline', icon: Brain },
  { name: 'Recommendations', icon: Lightbulb },
  { name: 'Citations', icon: BookOpen },
]

function MetricCard({ label, value, description }) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-2xl p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <h3 className="text-3xl font-bold text-white mt-3">
        {value}
      </h3>
      <p className="text-xs text-slate-500 mt-2">
        {description}
      </p>
    </div>
  )
}

function Overview() {
  const [business, setBusiness] = useState(null)
  const [records, setRecords] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [outcomes, setOutcomes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadOverview = async () => {
    setLoading(true)
    setError('')

    try {
      const responses = await Promise.all([
        fetch(`${API_URL}/business/earthy-sapo`),
        fetch(`${API_URL}/seo-data/earthy-sapo`),
        fetch(`${API_URL}/recommendations/earthy-sapo`),
        fetch(`${API_URL}/outcomes/earthy-sapo`)
      ])

      if (!responses.every(response => response.ok)) {
        throw new Error('Could not retrieve all dashboard records.')
      }

      const [businessData, seoData, recommendationData, outcomeData] =
        await Promise.all(responses.map(response => response.json()))

      setBusiness(businessData.business)
      setRecords(seoData.records || [])
      setRecommendations(recommendationData.recommendations || [])
      setOutcomes(outcomeData.outcomes || [])

    } catch (err) {
      setError(err.message || 'Unable to connect to the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOverview()
  }, [])

  const verifiedRecords = records.filter(
    record =>
      record.data_status === 'verified' &&
      record.record_type === 'search_console_metric'
  )

  const verifiedKeywords = new Set(
    verifiedRecords
      .filter(record => record.average_position != null &&
        record.average_position <= 10)
      .map(record => record.keyword)
  )

  const impressionRecords = verifiedRecords.filter(
    record => record.impressions != null
  )

  const totalImpressions = impressionRecords.length
    ? impressionRecords.reduce(
        (total, record) => total + Number(record.impressions || 0), 0
      ).toLocaleString()
    : 'Not available'

  const uniqueKeywords = new Set(
    records.map(record => record.keyword).filter(Boolean)
  ).size

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-slate-400 text-sm">
            Your business SEO workspace
          </p>

          <h2 className="text-2xl font-bold text-white mt-1">
            Earthy Sapo Overview
          </h2>

          <p className="text-xs text-slate-500 mt-2">
            Evidence-based SEO intelligence. No fictional analytics.
          </p>
        </div>

        <button
          onClick={loadOverview}
          disabled={loading}
          className="flex items-center gap-2 text-sm text-indigo-300 border border-indigo-500/30 rounded-lg px-4 py-2 hover:bg-indigo-500/10 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh data
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-300">
          {error}
          <p className="text-xs text-slate-400 mt-2">
            Check that the main backend is running on port 8002.
          </p>
        </div>
      )}

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={20} className="text-indigo-400" />
          <h3 className="text-white font-semibold">
            Business Profile
          </h3>
        </div>

        {loading && !business ? (
          <p className="text-slate-400 text-sm">Loading business information...</p>
        ) : (
          <>
            <h3 className="text-xl font-bold text-white">
              {business?.business_name || 'Earthy Sapo'}
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              {business?.industry || 'Ayurvedic Personal Care'}
            </p>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {business?.location || 'Ameerpet, Hyderabad'}
              </span>

              <a
                href="https://earthysapo.com/"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-400 hover:text-indigo-300"
              >
                earthysapo.com ↗
              </a>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        <MetricCard
          label="SEO Records"
          value={loading ? '...' : records.length}
          description="Records stored in the backend"
        />

        <MetricCard
          label="Verified Top 10 Keywords"
          value={loading ? '...' : verifiedKeywords.size || 'Not available'}
          description="Based on verified ranking records"
        />

        <MetricCard
          label="Organic Impressions"
          value={loading ? '...' : totalImpressions}
          description="Verified Search Console data only"
        />

        <MetricCard
          label="Competitors"
          value="Not documented"
          description="No verified competitor records"
        />

      </div>

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <Activity size={20} className="text-emerald-400" />
          <h3 className="text-white font-semibold">
            SEO Data Status
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">

          <div>
            <p className="text-2xl font-bold text-white">
              {loading ? '...' : uniqueKeywords}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Unique keywords recorded
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              {loading ? '...' : recommendations.length}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Saved recommendations
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              {loading ? '...' : outcomes.length}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Recorded outcomes
            </p>
          </div>

        </div>

        <p className="text-xs text-slate-500 mt-5">
          Website observations, keyword hypotheses and verified
          performance metrics are treated as separate evidence types.
        </p>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-6">
        <h3 className="text-white font-semibold">
          Memory-powered SEO
        </h3>

        <p className="text-slate-400 text-sm mt-3 leading-relaxed">
          RankWise remembers previous SEO experiments, recalls their
          outcomes, and uses relevant history to guide future
          optimization decisions.
        </p>
      </div>

      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-indigo-300">
          <Brain size={20} />
          <h3 className="font-semibold">
            Your AI memory system
          </h3>
        </div>

        <p className="text-sm text-slate-400 mt-3">
          Retain → Recall → Reflect → Recommend
        </p>

        <p className="text-xs text-slate-500 mt-2">
          Hindsight-powered contextual memory
        </p>
      </div>

    </div>
  )
}

function Placeholder({ title }) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-2xl p-8 text-center">
      <BookOpen className="mx-auto text-indigo-400 mb-4" size={32} />
      <h2 className="text-xl text-white font-semibold">{title}</h2>
      <p className="text-sm text-slate-400 mt-2">
        This section is coming next.
      </p>
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (active) {
      case 'Overview':
        return <Overview />
      case 'Website Workspace':
        return <WebsiteWorkspace />
      case 'SEO Intelligence':
        return <SEOIntelligence />
      case 'AI Agent':
        return <AIAgent />
      case 'Memory Timeline':
        return <MemoryEngine />
      case 'Recommendations':
        return <Recommendations />
      case 'Citations':
        return <Citations />
      default:
        return <Placeholder title={active} />
    }
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white flex">

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0f172a] border-r border-white/5 flex flex-col transition-transform duration-300 ${
          sidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/5">
          <div>
            <h1 className="text-xl font-bold text-white">
              RankWise <span className="text-indigo-400">AI</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Memory-powered SEO
            </p>
          </div>

          <button
            className="lg:hidden text-slate-400"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const selected = active === item.name

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  selected
                    ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <p className="text-xs text-slate-500">
            RankWise AI
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Earthy Sapo SEO workspace
          </p>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-20 px-5 md:px-8 flex items-center justify-between border-b border-white/5 bg-[#0b1120]">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-slate-400"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-semibold text-white">
                {active}
              </h2>
              <p className="text-xs text-slate-500">
                Your SEO command center
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Backend connected
          </div>
        </header>

        <div className="p-5 md:p-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}
