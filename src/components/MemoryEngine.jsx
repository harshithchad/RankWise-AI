
import { useEffect, useState } from 'react'
import {
  Brain, Plus, Search, Lightbulb, History,
  TrendingUp, AlertTriangle, Sparkles
} from 'lucide-react'

const sampleMemories = [
  {
    id: 1,
    title: 'Product Page Title Optimization',
    change: 'Updated title tags on 10 product pages using relevant keywords.',
    outcome: 'Organic clicks increased by 18% over 4 weeks. Average position improved from 18 to 11.',
    result: 'Positive',
    date: 'Sample historical event',
  },
  {
    id: 2,
    title: 'Keyword Stuffing Experiment',
    change: 'Repeated the same target keyword excessively across product descriptions.',
    outcome: 'No measurable ranking improvement. Content readability decreased.',
    result: 'Negative',
    date: 'Sample historical event',
  },
  {
    id: 3,
    title: 'Blog Content Expansion',
    change: 'Expanded a fashion trends blog from 500 to 1,200 words.',
    outcome: 'Organic traffic remained nearly unchanged after 4 weeks.',
    result: 'Neutral',
    date: 'Sample historical event',
  },
]

const STORAGE_KEY = 'rankwise-seo-memories'

export default function MemoryEngine() {
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : sampleMemories
    } catch {
      return sampleMemories
    }
  })

  const [title, setTitle] = useState('')
  const [change, setChange] = useState('')
  const [outcome, setOutcome] = useState('')
  const [result, setResult] = useState('Positive')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories))
  }, [memories])

  const addMemory = (e) => {
    e.preventDefault()

    if (!title.trim() || !change.trim() || !outcome.trim()) return

    setMemories((previous) => [
      {
        id: Date.now(),
        title,
        change,
        outcome,
        result,
        date: new Date().toLocaleDateString(),
      },
      ...previous,
    ])

    setTitle('')
    setChange('')
    setOutcome('')
    setResult('Positive')
    setShowForm(false)
  }

  const filtered = memories.filter((memory) =>
    `${memory.title} ${memory.change} ${memory.outcome}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const positive = memories.filter((m) => m.result === 'Positive')
  const negative = memories.filter((m) => m.result === 'Negative')
  const neutral = memories.filter((m) => m.result === 'Neutral')

  const latestPositive = positive[0]
  const latestNegative = negative[0]

  return (
    <div className="space-y-6">
      <p className="text-slate-400 text-sm">
        Your SEO experience, transformed into useful knowledge.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Memories', value: memories.length, icon: Brain },
          { label: 'Positive Outcomes', value: positive.length, icon: TrendingUp },
          { label: 'Negative Outcomes', value: negative.length, icon: AlertTriangle },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-[#111b2d] border border-slate-800 p-5 rounded-2xl">
            <Icon className="text-blue-400 mb-3" size={22} />
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#111b2d] border border-slate-800 p-5 rounded-2xl">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <div>
            <h3 className="font-semibold text-lg">Retain an experience</h3>
            <p className="text-sm text-slate-400 mt-1">
              Record an SEO change and its outcome.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl text-sm flex items-center gap-2"
          >
            <Plus size={17} /> Add memory
          </button>
        </div>

        {showForm && (
          <form onSubmit={addMemory} className="space-y-3 mb-6">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Experiment title"
              className="w-full bg-[#080d19] border border-slate-700 rounded-xl p-3 text-sm"
              required
            />

            <textarea
              value={change}
              onChange={(e) => setChange(e.target.value)}
              placeholder="What SEO change did you make?"
              className="w-full bg-[#080d19] border border-slate-700 rounded-xl p-3 text-sm"
              required
            />

            <textarea
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="What was the outcome?"
              className="w-full bg-[#080d19] border border-slate-700 rounded-xl p-3 text-sm"
              required
            />

            <select
              value={result}
              onChange={(e) => setResult(e.target.value)}
              className="w-full bg-[#080d19] border border-slate-700 rounded-xl p-3 text-sm"
            >
              <option>Positive</option>
              <option>Neutral</option>
              <option>Negative</option>
            </select>

            <button className="bg-emerald-600 hover:bg-emerald-500 px-5 py-2 rounded-xl text-sm">
              Save memory
            </button>
          </form>
        )}

        <div className="flex items-center gap-2 bg-[#080d19] border border-slate-700 rounded-xl px-3">
          <Search size={17} className="text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search previous experiences..."
            className="w-full bg-transparent p-3 outline-none text-sm"
          />
        </div>
      </div>

      <div className="bg-[#111b2d] border border-slate-800 p-5 rounded-2xl">
        <h3 className="font-semibold text-lg mb-5">Recall · Experience timeline</h3>

        <div className="space-y-4">
          {filtered.map((memory) => (
            <div key={memory.id} className="border border-slate-700 rounded-xl p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <h4 className="font-semibold">{memory.title}</h4>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  memory.result === 'Positive'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : memory.result === 'Negative'
                    ? 'bg-red-500/10 text-red-400'
                    : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {memory.result}
                </span>
              </div>

              <p className="text-sm text-slate-400 mt-3">
                <strong className="text-slate-300">Change:</strong> {memory.change}
              </p>

              <p className="text-sm text-slate-400 mt-2">
                <strong className="text-slate-300">Outcome:</strong> {memory.outcome}
              </p>

              <p className="text-xs text-slate-500 mt-3">{memory.date}</p>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-slate-500 text-sm">No matching memories found.</p>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-br from-violet-500/10 to-blue-500/10 border border-violet-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Sparkles className="text-violet-400" />
          <h3 className="font-semibold text-lg">Reflect AI</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-[#080d19]/70 rounded-xl p-4">
            <p className="text-xs font-bold text-emerald-400 mb-2">WHAT WORKED</p>
            <p className="text-sm text-slate-300">
              {latestPositive
                ? `${latestPositive.title}: Consider testing similar improvements on other relevant pages.`
                : 'No positive experiments recorded yet.'}
            </p>
          </div>

          <div className="bg-[#080d19]/70 rounded-xl p-4">
            <p className="text-xs font-bold text-red-400 mb-2">WHAT TO AVOID</p>
            <p className="text-sm text-slate-300">
              {latestNegative
                ? `${latestNegative.title}: Review this approach before repeating it.`
                : 'No negative experiments recorded yet.'}
            </p>
          </div>

          <div className="bg-[#080d19]/70 rounded-xl p-4">
            <p className="text-xs font-bold text-blue-400 mb-2">NEXT RECOMMENDATION</p>
            <p className="text-sm text-slate-300">
              {positive.length > 0
                ? 'Test relevant keyword-focused title improvements on additional product pages. Compare clicks, impressions and rankings before and after.'
                : 'Record more SEO experiments to generate recommendations.'}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Rule-based prototype reflection · {positive.length} positive · {negative.length} negative · {neutral.length} neutral experiences.
        </p>
      </div>
    </div>
  )
}
