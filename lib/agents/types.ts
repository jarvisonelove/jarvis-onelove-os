export type Agent = {
  /** URL-safe id, used as the routing key in /api/agents/run */
  id: string
  /** Display name (may contain dots, e.g. "J.A.R.V.I.S.") */
  name: string
  /** Single character or two-letter initials for chat-bubble avatars */
  initials: string
  /** Workshop bay id this agent lives in */
  room: string
  /** OpenRouter model slug */
  model: string
  personality: string
  specialty: string
  /** System prompt body */
  instructions: string
}
