
import {
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Brain,
} from 'lucide-react'

const recommendations = [
  {
    id: 1,
    title: 'Optimize Product Page Titles',
    priority: 'High',
    category: 'On-page SEO',
    description:
      'Improve title tags on more product pages using relevant search keywords and clear product descriptions.',
    reason:
      'Your sample memory shows an 18% increase in organic clicks after a previous title optimization experiment.',
    memory: 'Product Page Title Optimization',
    status: 'Suggested',
    icon: TrendingUp,
  },
  {
    id: 2,
    title: 'Improve Homepage Loading Speed',
    priority: 'High',
    category: 'Technical SEO',
    description:
      'Compress large homepage images and use modern image formats to improve loading performance.',
    reason:
      'A previous sample experiment showed that heavy homepage images negatively affected mobile performance.',
    memory: 'Heavy Homepage Images',
    status: 'Suggested',
    icon: AlertTriangle,
  },
  {
    id: 3,
    title: 'Improve Product Image Alt Text',
    priority: 'Medium',
    category: 'Image SEO',
    description:
      'Add descriptive, meaningful alt text to product images wherever appropriate.',
    reason:
      'A previous sample experiment showed improved image search impressions after alt-text optimization.',
    memory: 'Product Image Alt Text Optimization',
    status: 'Suggested',
    icon: CheckCircle2,
  },
]

const priorityStyles = {
  High: 'bg-red-500/10 text-red-400 border-red-500/20',
  Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

export default function Recommendations() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">
            Memory-powered SEO decisions
          </p>
          <h2 className="text-2xl font-bold text-white mt-1">
            Recommendations
          </h2>
        </div>

        <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-3">
          <Brain size={18} className="text-indigo-400" />
          <span className="text-sm text-indigo-300">
            Demo recommendations
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">
        <div className="flex gap-3">
          <Lightbulb className="text-indigo-400 shrink-0" size={22} />
          <div>
            <h3 className="font-semibold text-white">
              Learn from previous SEO experiences
            </h3>
            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
              These illustrative recommendations connect previous sample
              optimization outcomes with possible next actions. The real AI
              recommendation engine will be integrated by Member 3.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <p className="text-sm text-slate-400">Total suggestions</p>
          <h3 className="text-2xl font-bold text-white mt-2">03</h3>
        </div>
        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <p className="text-sm text-slate-400">High priority</p>
          <h3 className="text-2xl font-bold text-red-400 mt-2">02</h3>
        </div>
        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <p className="text-sm text-slate-400">Memory references</p>
          <h3 className="text-2xl font-bold text-indigo-400 mt-2">03</h3>
        </div>
      </div>

      <div className="space-y-4">
        {recommendations.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.id}
              className="bg-[#111827] border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <Icon size={21} className="text-indigo-400" />
                  </div>

                  <div>
                    <h3 className="text-white font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.category}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-xs border rounded-full px-3 py-1 w-fit ${priorityStyles[item.priority]}`}
                >
                  {item.priority} Priority
                </span>
              </div>

              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                {item.description}
              </p>

              <div className="mt-4 bg-black/20 rounded-xl p-4">
                <p className="text-xs font-semibold text-indigo-300 flex items-center gap-2">
                  <Brain size={14} />
                  WHY THIS IS RECOMMENDED
                </p>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {item.reason}
                </p>
                <p className="text-xs text-slate-500 mt-3">
                  Related memory: {item.memory}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock size={13} />
                  {item.status}
                </span>

                <span className="text-xs text-indigo-400 flex items-center gap-1">
                  Memory-linked suggestion
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-xs text-slate-500 text-center">
        All recommendations and historical outcomes shown here are fictional
        demonstration data, not verified SEO results.
      </p>
    </div>
  )
}
