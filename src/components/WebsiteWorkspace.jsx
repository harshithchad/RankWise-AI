
import { useEffect, useState } from 'react'
import { Globe, Save, Target, Users, Search, RefreshCw } from 'lucide-react'

const API_URL = 'http://127.0.0.1:8002'
const STORAGE_KEY = 'rankwise-website-profile'

const defaultProfile = {
  website: 'https://earthysapo.com/',
  business: 'Earthy Sapo',
  industry: 'Ayurvedic Personal Care',
  audience: 'Customers interested in Ayurvedic and herbal personal care',
  location: 'Ameerpet, Hyderabad',
  keywords: 'Ayurvedic personal care, Reetha shampoo bar, herbal soaps, shampoo bars, natural skincare',
  description:
    'Earthy Sapo is an Ayurvedic personal care brand offering products such as soaps, shampoo bars, oils and skincare products.',
}

export default function WebsiteWorkspace() {
  const [profile, setProfile] = useState(defaultProfile)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')
  const [error, setError] = useState('')
  const [backendConnected, setBackendConnected] = useState(false)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    setLoading(true)
    setError('')

    try {
      // Load the actual business profile from the backend.
      const response = await fetch(`${API_URL}/business/earthy-sapo`)

      if (!response.ok) {
        throw new Error(`Backend returned ${response.status}`)
      }

      const result = await response.json()
      const business = result.business

      setProfile({
        ...defaultProfile,
        website: business.website || defaultProfile.website,
        business: business.business_name || defaultProfile.business,
        industry: business.industry || defaultProfile.industry,
        location: business.location || defaultProfile.location,
      })

      setBackendConnected(true)

      // Remove old Urban Style browser data.
      localStorage.removeItem(STORAGE_KEY)

    } catch (err) {
      setBackendConnected(false)

      // Do not restore the old Urban Style profile.
      localStorage.removeItem(STORAGE_KEY)

      setProfile(defaultProfile)
      setError(
        'Could not load the backend profile. Showing the default Earthy Sapo information.'
      )
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field, value) => {
    setProfile(previous => ({
      ...previous,
      [field]: value,
    }))

    setSavedMessage('')
  }

  const handleSave = async () => {
    setSaving(true)
    setSavedMessage('')
    setError('')

    try {
      const response = await fetch(`${API_URL}/business`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          business_id: 'earthy-sapo',
          business_name: profile.business,
          website: profile.website,
          industry: profile.industry,
          location: profile.location,
          products: [
            'Soaps',
            'Shampoo bars',
            'Oils',
            'Skincare',
          ],
          source_url: profile.website,
          data_status: 'website_observation',
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.detail || 'Could not save the business profile.'
        )
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(profile)
      )

      setBackendConnected(true)
      setSavedMessage(
        'Earthy Sapo profile successfully saved to the backend!'
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 text-center">
        <RefreshCw className="animate-spin mx-auto text-blue-400 mb-3" size={28} />
        <p className="text-gray-300">
          Loading Earthy Sapo business profile...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      <div>
        <p className="text-sm text-blue-400 font-medium">
          WEBSITE CONFIGURATION
        </p>

        <h2 className="text-2xl font-bold text-white mt-2">
          Website Workspace
        </h2>

        <p className="text-gray-400 mt-1">
          Manage the business information used by RankWise AI.
        </p>

        <div className="flex items-center gap-2 mt-3 text-sm">
          <span className={`h-2 w-2 rounded-full ${
            backendConnected ? 'bg-green-400' : 'bg-amber-400'
          }`} />

          <span className={backendConnected ? 'text-green-400' : 'text-amber-400'}>
            {backendConnected
              ? 'Backend connected · Earthy Sapo profile loaded'
              : 'Using default Earthy Sapo profile'}
          </span>
        </div>
      </div>

      {error && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        <div className="lg:col-span-2 bg-[#111827] border border-gray-800 rounded-2xl p-6 space-y-5">

          <div className="flex items-center gap-3">
            <Globe className="text-blue-400" size={22} />
            <h3 className="text-lg font-semibold text-white">
              Website information
            </h3>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Website URL
            </label>

            <input
              value={profile.website}
              onChange={e => updateField('website', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Business name
              </label>

              <input
                value={profile.business}
                onChange={e => updateField('business', e.target.value)}
                className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Industry
              </label>

              <input
                value={profile.industry}
                onChange={e => updateField('industry', e.target.value)}
                className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Target audience
            </label>

            <input
              value={profile.audience}
              onChange={e => updateField('audience', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Business location
            </label>

            <input
              value={profile.location}
              onChange={e => updateField('location', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Target keyword ideas
            </label>

            <textarea
              rows={3}
              value={profile.keywords}
              onChange={e => updateField('keywords', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 resize-none"
            />

            <p className="text-xs text-amber-400 mt-2">
              These are keyword ideas, not verified search-volume data.
            </p>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Business description
            </label>

            <textarea
              rows={4}
              value={profile.description}
              onChange={e => updateField('description', e.target.value)}
              className="w-full bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium px-5 py-3 rounded-xl transition"
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save Website Profile'}
          </button>

          {savedMessage && (
            <p className="text-sm text-green-400">
              {savedMessage}
            </p>
          )}

        </div>

        <div className="space-y-5">

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Target className="text-purple-400" />
              <h3 className="font-semibold text-white">
                SEO context
              </h3>
            </div>

            <p className="text-sm text-gray-400">
              RankWise uses the business information and available SEO
              records to provide relevant recommendations.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Users className="text-cyan-400" />
              <h3 className="font-semibold text-white">
                Audience profile
              </h3>
            </div>

            <p className="text-sm text-gray-400">
              {profile.audience}
            </p>

            <p className="text-xs text-gray-500 mt-3">
              Location: {profile.location}
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Search className="text-green-400" />
              <h3 className="font-semibold text-white">
                Current business
              </h3>
            </div>

            <p className="text-white font-medium">
              {profile.business}
            </p>

            <p className="text-sm text-gray-400 mt-1">
              {profile.industry}
            </p>

            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-blue-400 hover:underline mt-3 block break-all"
            >
              {profile.website}
            </a>

            <p className="text-xs text-gray-500 mt-3">
              Earthy Sapo business profile
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
