'use client'

import { useState } from 'react'

// First wired bay: Pepper running The Workshop.
// One-button MVP — kicks off a product brainstorm against OpenRouter via /api/agents/run.
export default function WorkshopPanel() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [response, setResponse] = useState<string>('')

  async function brainstorm() {
    setLoading(true)
    setError(null)
    setResponse('')
    try {
      const res = await fetch('/api/agents/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: 'pepper',
          prompt:
            'Generate 3 fresh product concepts for a print-on-demand Etsy store this week. ' +
            'For each: product name, target buyer (one sentence), hook (one sentence), and a one-line visual brief.',
        }),
      })
      const data = await res.json()
      if (!data.ok) {
        setError(data.error ?? 'Unknown error')
      } else {
        setResponse(data.text)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-4">
      <header className="flex items-center gap-3 border-b border-arc/30 pb-3">
        <div className="h-10 w-10 rounded-full bg-arc/15 border border-arc grid place-items-center text-gold font-display">
          P
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-arc/70">The Workshop</div>
          <div className="text-sm text-gold">Pepper · <span className="text-arc-bright">Online</span></div>
        </div>
      </header>

      <div className="rounded border border-arc/20 bg-navy-deep/60 p-3 text-xs text-arc-bright/85 leading-relaxed">
        <span className="text-gold">[Pepper]</span> The product line is running. Give me a directive and I&apos;ll have
        designs queued by morning, sir.
      </div>

      <button
        onClick={brainstorm}
        disabled={loading}
        className="w-full px-4 py-2 border border-gold text-gold uppercase tracking-[0.2em] text-xs
                   hover:bg-gold/10 transition shadow-gold-glow disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? '// Brainstorming…' : 'Pull 3 Fresh Product Concepts'}
      </button>

      {error && (
        <div className="border border-red-500/40 bg-red-950/30 text-red-300 p-3 text-xs">
          <div className="uppercase tracking-widest text-[10px] mb-1">// Error</div>
          {error}
        </div>
      )}

      {response && (
        <div className="border border-arc/30 bg-navy-deep/80 p-3">
          <div className="text-[10px] uppercase tracking-[0.25em] text-arc/60 mb-2">// Pepper&apos;s output</div>
          <pre className="text-xs whitespace-pre-wrap text-arc-bright/90 leading-relaxed">{response}</pre>
        </div>
      )}

      <footer className="text-[10px] uppercase tracking-[0.25em] text-arc/40 pt-4 border-t border-arc/20">
        Model: google/gemini-2.5-flash · Routed via OpenRouter
      </footer>
    </div>
  )
}
