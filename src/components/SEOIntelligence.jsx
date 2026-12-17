
import {
  Search,
  TrendingUp,
  TrendingDown,
  Target,
  Globe,
  ArrowUpRight,
  Eye,
  BarChart3,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

const keywordData = [
  { keyword: "women's ethnic wear online", position: 11, volume: '8.1K', difficulty: 'Medium', opportunity: 'High' },
  { keyword: 'affordable fashion', position: 18, volume: '6.4K', difficulty: 'High', opportunity: 'Medium' },
  { keyword: 'latest fashion trends', position: 8, volume: '12K', difficulty: 'Medium', opportunity: 'High' },
  { keyword: 'traditional outfits for women', position: 14, volume: '5.2K', difficulty: 'Low', opportunity: 'High' },
  { keyword: 'ethnic wear collection', position: 23, volume: '3.8K', difficulty: 'Medium', opportunity: 'Medium' },
]

const chartData = [
  { month: 'Jul', keywords: 42 },
  { month: 'Aug', keywords: 51 },
  { month: 'Sep', keywords: 58 },
  { month: 'Oct', keywords: 64 },
  { month: 'Nov', keywords: 72 },
  { month: 'Dec', keywords: 86 },
]

const competitors = [
  { name: 'Fashion Hub', domain: 'fashionhub.example', keywords: 320, movement: '+12%', positive: true },
  { name: 'Style Avenue', domain: 'styleavenue.example', keywords: 285, movement: '+8%', positive: true },
  { name: 'Trend Closet', domain: 'trendcloset.example', keywords: 198, movement: '-3%', positive: false },
]

function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-400">{title}</p>
        <Icon size={20} className="text-blue-400" />
      </div>
      <h3 className="text-3xl font-bold text-white mt-4">{value}</h3>
      <p className="text-xs text-gray-500 mt-2">{description}</p>
    </div>
  )
}

function OpportunityBadge({ value }) {
  const styles = {
    High: 'bg-green-500/10 text-green-400',
    Medium: 'bg-yellow-500/10 text-yellow-400',
    Low: 'bg-gray-500/10 text-gray-400',
  }

  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${styles[value]}`}>
      {value}
    </span>
  )
}

export default function SEOIntelligence() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-blue-400 text-sm font-medium">SEARCH PERFORMANCE</p>
        <h2 className="text-2xl font-bold text-white mt-2">
          SEO Intelligence
        </h2>
        <p className="text-gray-400 mt-1">
          Understand keyword opportunities, rankings and competitor movements.
        </p>
      </div>

      <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
        <Eye size={18} className="text-yellow-400 shrink-0" />
        <p className="text-sm text-yellow-300">
          Demonstration data only. These are fictional keyword metrics and
          competitor records, not live search analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          title="Tracked Keywords"
          value="248"
          description="Illustrative tracked keywords"
          icon={Search}
        />
        <MetricCard
          title="Top 10 Rankings"
          value="36"
          description="Sample keyword positions"
          icon={Target}
        />
        <MetricCard
          title="Search Impressions"
          value="84.2K"
          description="Illustrative monthly impressions"
          icon={Eye}
        />
        <MetricCard
          title="Competitors"
          value="3"
          description="Sample competitor profiles"
          icon={Globe}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-white font-semibold text-lg">
                Keyword Ranking Growth
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Illustrative number of tracked keywords
              </p>
            </div>
            <BarChart3 className="text-blue-400" />
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#273449" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    background: '#111827',
                    border: '1px solid #374151',
                    borderRadius: '10px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="keywords" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-white font-semibold text-lg">
            Opportunity Snapshot
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Suggested areas to investigate
          </p>

          <div className="space-y-4 mt-6">
            <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
              <p className="text-green-400 text-sm font-medium">High opportunity</p>
              <p className="text-white mt-2 text-sm">
                Improve traditional outfit product pages.
              </p>
            </div>

            <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <p className="text-blue-400 text-sm font-medium">Content opportunity</p>
              <p className="text-white mt-2 text-sm">
                Expand relevant fashion trend guides.
              </p>
            </div>

            <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
              <p className="text-purple-400 text-sm font-medium">Technical review</p>
              <p className="text-white mt-2 text-sm">
                Review homepage image loading performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">
            Keyword Opportunities
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Sample keyword research for Urban Style
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead className="bg-[#1f2937] text-gray-400 text-xs uppercase">
              <tr>
                <th className="p-4">Keyword</th>
                <th className="p-4">Position</th>
                <th className="p-4">Search Volume</th>
                <th className="p-4">Difficulty</th>
                <th className="p-4">Opportunity</th>
              </tr>
            </thead>
            <tbody>
              {keywordData.map((item) => (
                <tr key={item.keyword} className="border-t border-gray-800">
                  <td className="p-4 text-white text-sm">{item.keyword}</td>
                  <td className="p-4 text-blue-400 font-semibold">#{item.position}</td>
                  <td className="p-4 text-gray-300 text-sm">{item.volume}</td>
                  <td className="p-4 text-gray-300 text-sm">{item.difficulty}</td>
                  <td className="p-4">
                    <OpportunityBadge value={item.opportunity} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Globe className="text-purple-400" />
          <h3 className="text-lg font-semibold text-white">
            Competitor Intelligence
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {competitors.map((competitor) => (
            <div
              key={competitor.name}
              className="bg-[#0b1220] border border-gray-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-white font-semibold">{competitor.name}</h4>
                  <p className="text-gray-500 text-xs mt-1">{competitor.domain}</p>
                </div>
                <Globe size={19} className="text-gray-500" />
              </div>

              <div className="mt-5">
                <p className="text-gray-400 text-sm">Tracked keywords</p>
                <p className="text-white text-2xl font-bold mt-1">
                  {competitor.keywords}
                </p>
              </div>

              <div className={`flex items-center gap-1 text-sm mt-3 ${
                competitor.positive ? 'text-green-400' : 'text-red-400'
              }`}>
                {competitor.positive ? (
                  <TrendingUp size={16} />
                ) : (
                  <TrendingDown size={16} />
                )}
                {competitor.movement}
                <span className="text-gray-500 text-xs ml-1">
                  Sample movement
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
