
import { useState } from 'react'
import {
  Bot,
  Brain,
  Send,
  Sparkles,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Database
} from 'lucide-react'

import { api } from '../services/api'

function formatEvidence(item) {
  if (typeof item === 'string') {
    return {
      label: 'Supporting evidence',
      value: item,
      source: null
    }
  }

  if (item && typeof item === 'object') {
    return {
      label: item.label || item.type || 'Supporting evidence',
      value:
        item.value ||
        item.description ||
        item.content ||
        JSON.stringify(item),
      source: item.source || null
    }
  }

  return {
    label: 'Supporting evidence',
    value: String(item),
    source: null
  }
}

export default function AIAgent() {
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)

  const askAgent = async () => {
    const trimmedQuestion = question.trim()

    if (!trimmedQuestion || loading) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await api.post(
        '/agent/ask/earthy-sapo',
        { question: trimmedQuestion }
      )

      const data = response.data ?? response

      if (!data.success || !data.answer) {
        throw new Error(
          data.message || 'The AI agent returned an invalid answer.'
        )
      }

      setResult(data)
      setLastUpdated(new Date())

    } catch (err) {
      console.error('AI question error:', err)

      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Unable to connect to the AI agent.'
      )

    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setQuestion('')
    setResult(null)
    setError('')
    setLastUpdated(null)
  }

  const evidence = Array.isArray(result?.evidence)
    ? result.evidence.map(formatEvidence)
    : []

  const sources = Array.isArray(result?.sources)
    ? result.sources
    : []

  return (
    <div className="space-y-6">

      <div>
        <div className="flex items-center gap-2 text-indigo-400 mb-2">
          <Bot size={22} />
          <span className="text-sm font-medium">
            RankWise AI Intelligence
          </span>
        </div>

        <h2 className="text-2xl font-bold text-white">
          AI SEO Agent
        </h2>

        <p className="text-sm text-slate-400 mt-2">
          Ask questions about Earthy Sapo using saved website
          evidence, SEO records and relevant Hindsight memories.
        </p>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500/10 p-3 rounded-xl">
            <Sparkles className="text-indigo-400" size={22} />
          </div>

          <div>
            <h3 className="text-white font-semibold">Earthy Sapo</h3>
            <p className="text-xs text-slate-400 mt-1">
              Ayurvedic Personal Care · Ameerpet, Hyderabad
            </p>
          </div>
        </div>

        <a
          href="https://earthysapo.com/"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-indigo-400 mt-4 inline-block hover:text-indigo-300"
        >
          https://earthysapo.com/
        </a>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-2xl p-5">
        <label className="text-sm font-medium text-white">
          Ask your SEO agent
        </label>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              askAgent()
            }
          }}
          placeholder="Example: Which keyword has the highest occurrence on our website?"
          rows={4}
          className="w-full mt-3 bg-[#0b1120] border border-white/10 rounded-xl p-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 resize-none"
        />

        <p className="text-xs text-slate-500 mt-2">
          Press Enter to ask. Use Shift + Enter for a new line.
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          <button
            onClick={askAgent}
            disabled={loading || !question.trim()}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-5 py-3 rounded-xl transition"
          >
            {loading ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Send size={16} />
                Ask AI Agent
              </>
            )}
          </button>

          <button
            onClick={clearChat}
            disabled={loading}
            className="text-sm text-slate-400 hover:text-white px-4 py-3"
          >
            Clear
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5">
          <div className="flex items-center gap-2 text-red-400">
            <AlertCircle size={19} />
            <h3 className="font-semibold">Unable to answer</h3>
          </div>

          <p className="text-sm text-red-300 mt-3 break-words">
            {error}
          </p>
        </div>
      )}

      {loading && (
        <div className="bg-[#111827] border border-indigo-500/20 rounded-2xl p-8 text-center">
          <RefreshCw
            size={30}
            className="animate-spin text-indigo-400 mx-auto"
          />

          <p className="text-white font-medium mt-4">
            Finding an evidence-based answer...
          </p>

          <p className="text-sm text-slate-400 mt-2">
            Checking saved website evidence, SEO records and relevant memory.
          </p>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-5">

          <section className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 size={19} />
              <span className="font-semibold text-sm">
                Answer generated
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-2">
              Business: {result.business_id || 'earthy-sapo'}
            </p>
          </section>

          <section className="bg-[#111827] border border-white/5 rounded-2xl p-6">
            <p className="text-xs text-indigo-400 font-medium">
              YOUR QUESTION
            </p>
            <p className="text-white mt-2">
              {result.question || question}
            </p>
          </section>

          <section className="bg-[#111827] border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Sparkles size={19} className="text-indigo-400" />
              AI Answer
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed mt-4 whitespace-pre-wrap">
              {result.answer}
            </p>
          </section>

          <section className="bg-[#111827] border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Database size={19} className="text-indigo-400" />
              Supporting Evidence
            </h3>

            {evidence.length > 0 ? (
              <div className="space-y-3 mt-4">
                {evidence.map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#0b1120] rounded-xl p-4 border border-white/5"
                  >
                    <p className="text-sm text-indigo-300 font-medium">
                      {item.label}
                    </p>

                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {item.value}
                    </p>

                    {item.source && (
                      <p className="text-xs text-slate-500 mt-2 break-all">
                        Source: {item.source}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 mt-4">
                No supporting evidence was returned.
              </p>
            )}
          </section>

          <section className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-indigo-300">
              <Brain size={21} />
              <h3 className="font-semibold">Hindsight Memory</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">
              <div>
                <p className="text-xs text-slate-400">Memory used</p>
                <p className="text-xl font-bold text-white mt-1">
                  {result.memory_used ? 'Yes' : 'No'}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Memories retrieved
                </p>
                <p className="text-xl font-bold text-white mt-1">
                  {result.memories_sent ?? 0}
                </p>
              </div>
            </div>

            {result.reasoning && (
              <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                {result.reasoning}
              </p>
            )}
          </section>

          <section className="bg-[#111827] border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <BookOpen size={19} className="text-indigo-400" />
              Sources
            </h3>

            <div className="space-y-3 mt-4">
              {sources.length > 0 ? (
                sources.map((source, index) => (
                  <div
                    key={index}
                    className="bg-[#0b1120] rounded-lg p-3"
                  >
                    <p className="text-sm text-slate-300 break-words">
                      {typeof source === 'string'
                        ? source
                        : source.url ||
                          source.description ||
                          JSON.stringify(source)}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No sources were returned.
                </p>
              )}
            </div>
          </section>

          {lastUpdated && (
            <p className="text-xs text-slate-500 text-right">
              Last asked: {lastUpdated.toLocaleString()}
            </p>
          )}

        </div>
      )}

    </div>
  )
}
