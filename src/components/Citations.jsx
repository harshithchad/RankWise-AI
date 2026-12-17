
import {
  BookOpen,
  ExternalLink,
  ShieldCheck,
  FileText,
  Search,
} from 'lucide-react'

const sources = [
  {
    title: 'SEO Starter Guide',
    publisher: 'Google Search Central',
    category: 'SEO Fundamentals',
    description:
      'Official guidance covering SEO basics and ways to help search engines understand website content.',
    url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
  },
  {
    title: 'Influencing Your Title Links in Search Results',
    publisher: 'Google Search Central',
    category: 'On-page SEO',
    description:
      'Documentation explaining how Google generates title links and how website owners can influence them.',
    url: 'https://developers.google.com/search/docs/appearance/title-link',
  },
  {
    title: 'Google Images SEO Best Practices',
    publisher: 'Google Search Central',
    category: 'Image SEO',
    description:
      'Official recommendations for helping Google understand and discover website images.',
    url: 'https://developers.google.com/search/docs/appearance/google-images',
  },
  {
    title: 'Understanding Core Web Vitals',
    publisher: 'Google Search Central',
    category: 'Technical SEO',
    description:
      'Documentation about Core Web Vitals and user experience measurements for websites.',
    url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
  },
]

export default function Citations() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-400">
          Transparent and traceable SEO research
        </p>
        <h2 className="text-2xl font-bold text-white mt-1">
          Sources & Citations
        </h2>
      </div>

      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5">
        <div className="flex gap-3">
          <ShieldCheck className="text-indigo-400 shrink-0" size={24} />
          <div>
            <h3 className="font-semibold text-white">
              Research you can verify
            </h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              RankWise AI is designed to connect recommendations with
              trustworthy sources. These are reference resources for the
              prototype, not citations validating its fictional demo metrics.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <BookOpen className="text-indigo-400 mb-3" size={20} />
          <p className="text-sm text-slate-400">Reference resources</p>
          <h3 className="text-2xl font-bold text-white mt-1">04</h3>
        </div>

        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <ShieldCheck className="text-emerald-400 mb-3" size={20} />
          <p className="text-sm text-slate-400">Source publisher</p>
          <h3 className="text-lg font-bold text-white mt-1">Google</h3>
        </div>

        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <FileText className="text-purple-400 mb-3" size={20} />
          <p className="text-sm text-slate-400">Source categories</p>
          <h3 className="text-2xl font-bold text-white mt-1">04</h3>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Search size={18} className="text-indigo-400" />
          Research library
        </h3>

        {sources.map((source, index) => (
          <div
            key={index}
            className="bg-[#111827] border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <span className="text-xs text-indigo-400">
                  {source.category}
                </span>

                <h3 className="text-white font-semibold mt-2">
                  {source.title}
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  Published by {source.publisher}
                </p>
              </div>

              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <ShieldCheck size={14} />
                Official reference
              </span>
            </div>

            <p className="text-sm text-slate-400 mt-4 leading-relaxed">
              {source.description}
            </p>

            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 mt-4"
            >
              Visit source
              <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 text-center">
        These links are reference materials. Future AI-generated answers
        should attach specific supporting citations to individual claims.
      </p>
    </div>
  )
}
