import { JARVIS } from './jarvis'
import { PEPPER } from './pepper'
import { VISION } from './vision'
import { FRIDAY } from './friday'
import { RHODEY } from './rhodey'
import { SHIELD } from './shield'
import { DUM_E } from './dum-e'
import type { Agent } from './types'

export const AGENTS: Record<string, Agent> = {
  jarvis: JARVIS,
  pepper: PEPPER,
  vision: VISION,
  friday: FRIDAY,
  rhodey: RHODEY,
  shield: SHIELD,
  'dum-e': DUM_E,
}

export function getAgent(id: string): Agent | undefined {
  return AGENTS[id]
}

export type { Agent }
