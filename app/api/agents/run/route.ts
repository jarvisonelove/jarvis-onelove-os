import { NextRequest, NextResponse } from 'next/server'
import { getAgent } from '@/lib/agents'
import { callAgent } from '@/lib/openrouter'

export const runtime = 'nodejs'

// POST /api/agents/run
// Body: { agentId: string, prompt: string }
export async function POST(req: NextRequest) {
  let body: { agentId?: string; prompt?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 })
  }

  const { agentId, prompt } = body
  if (!agentId || !prompt) {
    return NextResponse.json({ ok: false, error: 'agentId and prompt required' }, { status: 400 })
  }

  const agent = getAgent(agentId)
  if (!agent) {
    return NextResponse.json({ ok: false, error: `Unknown agent: ${agentId}` }, { status: 404 })
  }

  try {
    const result = await callAgent(agent, prompt)
    return NextResponse.json({ ok: true, agent: agent.name, text: result.text })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
