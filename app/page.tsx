'use client'

import { CSSProperties, useState } from 'react'
import RevenueTicker from '@/components/RevenueTicker'

type Room = {
  id: string
  name: string
  label: string
  purpose: string
  action: string
  status: string
  metric: string
  x: number
  y: number
}

const rooms: Room[] = [
  { id: 'command-core', name: 'Command Core', label: 'CORE', purpose: 'Daily mission control, priorities, and business health.', action: 'Open daily command brief', status: 'Online', metric: '12 systems linked', x: 50, y: 11 },
  { id: 'agent-control', name: 'Agent Control Room', label: 'AGENTS', purpose: 'Monitor research agents, builders, automations, and active jobs.', action: 'Review agent roster', status: 'Online', metric: '6 agents planned', x: 74, y: 17 },
  { id: 'memory-vault', name: 'Memory Vault', label: 'MEMORY', purpose: 'Obsidian brain, feedback patterns, business context, and decisions.', action: 'Open memory graph', status: 'Synced', metric: 'Jarvis Vault active', x: 88, y: 35 },
  { id: 'research-war-room', name: 'Research War Room', label: 'RESEARCH', purpose: 'Market scans, Reddit pain, trend maps, and opportunity evidence.', action: 'Run research scan', status: 'Ready', metric: 'Scout V1 active', x: 88, y: 63 },
  { id: 'kdp-studio', name: 'KDP Publishing Studio', label: 'KDP', purpose: 'Niche research, book pipeline, manuscripts, covers, and publishing status.', action: 'Open KDP pipeline', status: 'Priority', metric: '0 books live', x: 74, y: 81 },
  { id: 'music-command', name: 'ONELOVE Music Command', label: 'MUSIC', purpose: 'Releases, fan capture, streaming, sync targets, and artist growth.', action: 'Open music board', status: 'Active', metric: '$5K-$10K/mo', x: 50, y: 89 },
  { id: 'lumen-deal-room', name: 'Lumen Sound Deal Room', label: 'LUMEN', purpose: 'Commercial scoring leads, client pipeline, and 36-hour delivery system.', action: 'Review client pipeline', status: 'Needs wiring', metric: '36-hour edge', x: 26, y: 81 },
  { id: 'content-engine', name: 'Content Engine Studio', label: 'CONTENT', purpose: 'Faceless YouTube, newsletter, social clips, and content calendars.', action: 'Open content queue', status: 'Planned', metric: 'Next stream', x: 12, y: 63 },
  { id: 'automation-engine', name: 'Automation Engine', label: 'AUTO', purpose: 'Triggers, schedules, scripts, workflow health, and system checks.', action: 'Inspect automations', status: 'Online', metric: 'Mac Mini 24/7', x: 12, y: 35 },
  { id: 'opportunity-scout', name: 'Opportunity Scout Room', label: 'SCOUT', purpose: 'AI business ideas, scoring, feedback, Build Tests, and prospect research.', action: 'Open opportunity scout', status: 'V1 built', metric: '5 ideas loaded', x: 26, y: 17 },
  { id: 'analytics-bridge', name: 'Analytics Bridge', label: 'METRICS', purpose: 'Revenue, growth, lead flow, calendars, and cross-business dashboards.', action: 'Open analytics bridge', status: 'Shell', metric: 'Data links pending', x: 35, y: 50 },
  { id: 'build-lab', name: 'Build Lab', label: 'BUILD', purpose: 'Code projects, test benches, deploys, and system blueprints.', action: 'Open build queue', status: 'Active', metric: 'Jarvis OS V1', x: 65, y: 50 },
]

const activeSystems = ['OpenClaw', 'Telegram', 'Obsidian', 'Google Workspace', 'Research Agents', 'Jarvis OS']

export default function Home() {
  const [activeRoom, setActiveRoom] = useState<Room>(rooms[0])

  return (
    <main className="os-shell">
      <div className="lab-atmosphere" />
      <header className="os-header">
        <div className="brand-block">
          <span className="live-dot" />
          <div>
            <p className="eyebrow">Personal AI Operating System</p>
            <h1>JARVIS OS</h1>
          </div>
        </div>
        <div className="header-status">
          <RevenueTicker />
          <span>Mac Mini Core Online</span>
        </div>
      </header>

      <section className="hero-grid">
        <aside className="mission-panel glass-panel">
          <p className="eyebrow">Mission</p>
          <h2>Build the command facility for Jack's businesses.</h2>
          <p>One visual operating system for KDP, ONELOVE, Lumen Sound, research agents, automations, memory, and build work.</p>
          <div className="system-list">
            {activeSystems.map((system) => (
              <span key={system}>{system}</span>
            ))}
          </div>
        </aside>

        <section className="facility-stage glass-panel" aria-label="JARVIS OS room map">
          <div className="stage-grid" />
          <div className="connector-ring ring-one" />
          <div className="connector-ring ring-two" />
          <div className="core-spire">
            <div className="core-orb">
              <span>J</span>
            </div>
            <p>Central Hub</p>
            <strong>12 Rooms</strong>
          </div>

          {rooms.map((room, index) => (
            <button
              key={room.id}
              type="button"
              className={`room-node ${activeRoom.id === room.id ? 'active' : ''}`}
              style={{ '--x': `${room.x}%`, '--y': `${room.y}%`, '--delay': `${index * 0.08}s` } as CSSProperties}
              onClick={() => setActiveRoom(room)}
            >
              <span>{room.label}</span>
              <strong>{room.name}</strong>
              <em>{room.status}</em>
            </button>
          ))}
        </section>

        <aside className="room-panel glass-panel">
          <p className="eyebrow">Selected Room</p>
          <h2>{activeRoom.name}</h2>
          <p>{activeRoom.purpose}</p>
          <dl>
            <div>
              <dt>Status</dt>
              <dd>{activeRoom.status}</dd>
            </div>
            <div>
              <dt>Signal</dt>
              <dd>{activeRoom.metric}</dd>
            </div>
            <div>
              <dt>Primary Action</dt>
              <dd>{activeRoom.action}</dd>
            </div>
          </dl>
          <button className="primary-action" type="button">
            {activeRoom.action}
          </button>
        </aside>
      </section>

      <section className="lower-deck">
        <div className="glass-panel telemetry-panel">
          <p className="eyebrow">System Telemetry</p>
          <div className="telemetry-grid">
            <span><strong>24/7</strong>Runtime</span>
            <span><strong>12</strong>Rooms</span>
            <span><strong>V1</strong>Visual Shell</span>
            <span><strong>Safe</strong>Manual Approval</span>
          </div>
        </div>
        <div className="glass-panel next-panel">
          <p className="eyebrow">Next Build Layer</p>
          <h3>Wire real data into each room.</h3>
          <p>Visual shell first. Then each room gets its own dashboard, data source, and command actions.</p>
        </div>
      </section>
    </main>
  )
}
