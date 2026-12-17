
import { useState, useRef, useEffect } from 'react'
import {
  Bot,
  Send,
  User,
  Sparkles,
  Brain,
  Lightbulb,
  Search,
  TrendingUp,
  RotateCcw,
} from 'lucide-react'

const suggestedQuestions = [
  {
    icon: TrendingUp,
    question: 'What should I optimize next for my website?',
  },
  {
    icon: Brain,
    question: 'What worked in my previous SEO experiments?',
  },
  {
    icon: Search,
    question: 'Which SEO mistakes should I avoid?',
  },
  {
    icon: Lightbulb,
    question: 'Why are product page titles important?',
  },
]

const demoResponses = [
  {
    keywords: ['optimize', 'next', 'recommend'],
    response: `Based on the sample SEO memories in this workspace, I recommend testing keyword-focused title improvements on more product pages.

Why this recommendation?
• Your sample Product Page Title Optimization record showed an 18% increase in organic clicks over four weeks.
• The same record showed an average position improvement from 18 to 11.
• Your sample Keyword Stuffing Experiment showed no measurable ranking improvement.

Suggested next steps:
1. Select 10 additional product pages.
2. Write unique, descriptive title tags.
3. Track clicks, impressions and average position.
4. Compare the results after four weeks.

This is a prototype recommendation based on fictional demo records, not verified website analytics.`,
  },
  {
    keywords: ['worked', 'successful', 'positive', 'improvement'],
    response: `Your sample memory timeline contains two positive SEO experiments:

1. Product Page Title Optimization
   • Updated titles on 10 product pages.
   • Recorded organic clicks increasing by 18% over four weeks.
   • Average position improved from 18 to 11.

2. Product Image Alt Text Optimization
   • Added descriptive alt text to 25 product images.
   • Recorded image search impressions increasing by 22% over 30 days.

Learning: Relevant, descriptive page and image information may be worth testing further.

These are fictional prototype records, not verified results.`,
  },
  {
    keywords: ['mistake', 'avoid', 'negative', 'bad'],
    response: `Your sample memory timeline highlights two experiments to review before repeating:

1. Keyword Stuffing
   • Repeated the same target keyword excessively.
   • No measurable ranking improvement was recorded.
   • Readability decreased.

2. Heavy Homepage Images
   • Large, uncompressed promotional images were uploaded.
   • Page loading slowed and mobile performance deteriorated in the sample test.

Suggested lesson:
Prioritize readable content and optimized images rather than repeating these approaches.

These are fictional prototype records, not verified results.`,
  },
  {
    keywords: ['title', 'product page', 'keyword'],
    response: `Product page titles help search engines and users understand what a page offers.

For your sample fashion store, a descriptive title could be:

"Women's Cotton Anarkali Kurti | Urban Style"

A useful title should:
• Describe the actual product.
• Include a relevant search phrase naturally.
• Be unique for each important page.
• Clearly communicate the page's value.

Your sample memory timeline also contains a positive product title experiment. It recorded an 18% increase in organic clicks, but this is illustrative demo data rather than a verified causal result.`,
  },
]

function generateDemoResponse(question) {
  const normalized = question.toLowerCase()

  const matched = demoResponses.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword))
  )

  if (matched) return matched.response

  return `Thanks for your question!

I'm currently running in frontend prototype mode. I can demonstrate basic responses about previous SEO experiments, keyword optimization and recommendations using the sample records.

Once the team connects the actual AI agent and Hindsight memory backend, this interface will display responses generated using your website context and retrieved SEO memories.

For now, try asking:
"What should I optimize next for my website?"`
}

export default function AIAgent() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello! I'm RankWise AI, your memory-powered SEO assistant.

I can help you explore previous SEO experiments, understand what worked and identify possible next steps.

What would you like to know about your website?`,
    },
  ])

  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  const sendMessage = (text = input) => {
    const question = text.trim()
    if (!question || thinking) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: question },
    ])

    setInput('')
    setThinking(true)

    // Temporary local demo response.
    // Replace with the Member 3 agent API during integration.
    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          content: generateDemoResponse(question),
        },
      ])
      setThinking(false)
    }, 700)
  }

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: `Hello again! I'm RankWise AI.

Your conversation has been reset. What would you like to explore?`,
      },
    ])
    setInput('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-blue-400 text-sm font-medium">YOUR SEO ASSISTANT</p>
          <h2 className="text-2xl font-bold text-white mt-2">RankWise AI Agent</h2>
          <p className="text-gray-400 mt-1">
            Explore SEO insights through conversational interaction.
          </p>
        </div>

        <button
          onClick={clearChat}
          className="flex items-center justify-center gap-2 border border-gray-700 hover:bg-gray-800 text-gray-300 rounded-xl px-4 py-2.5 text-sm"
        >
          <RotateCcw size={16} />
          New conversation
        </button>
      </div>

      <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
        <Sparkles size={20} className="text-blue-400 shrink-0" />
        <p className="text-sm text-blue-200">
          Frontend demo mode: responses use temporary local rules and sample
          memories. The actual AI agent will be connected by Member 3.
        </p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden flex flex-col min-h-[620px]">
        <div className="p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-600/20 flex items-center justify-center">
            <Bot className="text-blue-400" size={24} />
          </div>

          <div>
            <h3 className="text-white font-semibold">RankWise Assistant</h3>
            <p className="text-xs text-green-400 mt-1">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5" />
              Prototype available
            </p>
          </div>
        </div>

        <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[520px]">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  message.role === 'user'
                    ? 'bg-purple-600/20'
                    : 'bg-blue-600/20'
                }`}
              >
                {message.role === 'user' ? (
                  <User size={18} className="text-purple-400" />
                ) : (
                  <Bot size={18} className="text-blue-400" />
                )}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-sm'
                    : 'bg-[#1f2937] text-gray-200 rounded-tl-sm'
                }`}
              >
                <p className="text-sm leading-7 whitespace-pre-wrap">
                  {message.content}
                </p>
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600/20 flex items-center justify-center">
                <Bot size={18} className="text-blue-400" />
              </div>
              <div className="bg-[#1f2937] rounded-xl px-4 py-3 text-gray-400 text-sm">
                Preparing demo response...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="border-t border-gray-800 p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {suggestedQuestions.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.question}
                  onClick={() => sendMessage(item.question)}
                  disabled={thinking}
                  className="flex items-center gap-2 text-xs text-gray-300 border border-gray-700 hover:border-blue-500 hover:text-blue-400 rounded-full px-3 py-2 transition disabled:opacity-50"
                >
                  <Icon size={14} />
                  {item.question}
                </button>
              )
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
            className="flex gap-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask RankWise about your SEO..."
              className="flex-1 min-w-0 bg-[#0b1220] border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 text-sm"
            />

            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-5 py-3 transition"
            >
              <Send size={19} />
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-3">
            Prototype responses are illustrative, not live AI-generated advice.
          </p>
        </div>
      </div>
    </div>
  )
}
