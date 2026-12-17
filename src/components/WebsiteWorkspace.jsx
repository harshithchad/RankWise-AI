
import { useEffect, useState } from 'react'
import { Globe, Save, Target, Users, Search } from 'lucide-react'

const STORAGE_KEY = 'rankwise-website-profile'

const defaultProfile = {
  website: 'https://urbanstyle.example',
  business: 'Urban Style',
  industry: 'Fashion & Lifestyle',
  audience: 'Young adults in India',
  location: 'India',
  keywords: "women's ethnic wear online, fashion trends, affordable fashion",
  description:
    'An online fashion store offering modern and traditional clothing for young adults.',
}

export default function WebsiteWorkspace() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile
    } catch {
      return defaultProfile
    }
  })

  const [savedMessage, setSavedMessage] = useState('')

  const updateField = (field, value) => {
    setProfile((previous) => ({ ...previous, [field]: value }))
    setSavedMessage('')
  }

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
    setSavedMessage('Website profile saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-blue-400 font-medium">WEBSITE CONFIGURATION</p>
        <h2 className="text-2xl font-bold text-white mt-2">Website Workspace</h2>
        <p className="text-gray-400 mt-1">
          Give RankWise the context it needs to understand your website.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#111827] border border-gray-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <Globe className="text-blue-400" size={22} />
            <h3 className="text-lg font-semibold text-white">Website information</h3>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Website URL</label>
            <input
              value={profile.website}
              onChange={(e) => updateField('website', e.target.value)}
              placeholder="https://example.com"
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Business name</label>
              <input
                value={profile.business}
                onChange={(e) => updateField('business', e.target.value)}
                className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Industry</label>
              <input
                value={profile.industry}
                onChange={(e) => updateField('industry', e.target.value)}
                className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Target audience</label>
            <input
              value={profile.audience}
              onChange={(e) => updateField('audience', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Target location</label>
            <input
              value={profile.location}
              onChange={(e) => updateField('location', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Target keywords</label>
            <textarea
              rows={3}
              value={profile.keywords}
              onChange={(e) => updateField('keywords', e.target.value)}
              placeholder="Separate keywords with commas"
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Business description</label>
            <textarea
              rows={4}
              value={profile.description}
              onChange={(e) => updateField('description', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-3 rounded-xl transition"
          >
            <Save size={18} />
            Save Website Profile
          </button>

          {savedMessage && (
            <p className="text-sm text-green-400">{savedMessage}</p>
          )}
        </div>

        <div className="space-y-5">
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Target className="text-purple-400" />
              <h3 className="font-semibold text-white">SEO context</h3>
            </div>
            <p className="text-sm text-gray-400">
              Your website details and target keywords will provide context for
              future SEO recommendations.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Users className="text-cyan-400" />
              <h3 className="font-semibold text-white">Audience profile</h3>
            </div>
            <p className="text-sm text-gray-400">
              RankWise can use your audience and location information when
              generating relevant SEO suggestions after integration.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Search className="text-green-400" />
              <h3 className="font-semibold text-white">Current setup</h3>
            </div>
            <p className="text-sm text-gray-400">
              <span className="text-white font-medium">{profile.business || 'Unnamed business'}</span>
            </p>
            <p className="text-sm text-gray-400 mt-1">{profile.industry || 'Industry not specified'}</p>
            <p className="text-xs text-gray-500 mt-3">
              Demo profile · Saved in this browser
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
