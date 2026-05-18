import type { Agent } from './agents/types'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

export type AgentResponse = {
  text: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raw: any
}

// Compose the system prompt from an agent's static config.
function buildSystemPrompt(agent: Agent): string {
  return [
    `You are ${agent.name}.`,
    `Personality: ${agent.personality}`,
    `Specialty: ${agent.specialty}`,
    `Instructions: ${agent.instructions}`,
  ].join('\n')
}

export async function callAgent(agent: Agent, userMessage: string): Promise<AgentResponse> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not set. Copy .env.local.example to .env.local and add your key.')
  }

  const res = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      // OpenRouter uses these for analytics / leaderboards; optional but recommended.
      'HTTP-Referer': process.env.ONELOVE_SITE_URL || 'http://localhost:3000',
      'X-Title': 'ONELOVE OS',
    },
    body: JSON.stringify({
      model: agent.model,
      messages: [
        { role: 'system', content: buildSystemPrompt(agent) },
        { role: 'user', content: userMessage },
      ],
    }),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`OpenRouter ${res.status}: ${body || res.statusText}`)
  }

  const data = await res.json()
  const text: string = data?.choices?.[0]?.message?.content ?? ''
  return { text, raw: data }
}
