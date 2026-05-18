'use client'

import { useEffect, useRef } from 'react'

type Props = {
  onRoomSelect: (roomId: string) => void
}

// 3x3 grid of workshop bays. Center is the arc core (locked).
// Order matters — index 0 is top-left, index 8 is bottom-right.
const ROOMS = [
  { id: 'lab',      name: 'THE LAB',        sub: 'F.R.I.D.A.Y.' },
  { id: 'bridge',   name: 'THE BRIDGE',     sub: 'J.A.R.V.I.S.' },
  { id: 'radar',    name: 'RADAR STATION',  sub: 'S.H.I.E.L.D.' },
  { id: 'workshop', name: 'THE WORKSHOP',   sub: 'PEPPER' },
  { id: 'arc',      name: 'ARC CORE',       sub: '— LOCKED —' },
  { id: 'media',    name: 'MEDIA BAY',      sub: 'VISION' },
  { id: 'vault',    name: 'THE VAULT',      sub: 'RHODEY' },
  { id: 'archives', name: 'THE ARCHIVES',   sub: 'DUM-E' },
  { id: 'reserved', name: 'RESERVED',       sub: '— STANDBY —' },
] as const

export default function WorkshopCanvas({ onRoomSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gameRef = useRef<any>(null)
  // Keep the latest callback without retriggering the boot effect.
  const callbackRef = useRef(onRoomSelect)
  callbackRef.current = onRoomSelect

  useEffect(() => {
    let cancelled = false

    async function boot() {
      const Phaser = (await import('phaser')).default
      if (cancelled || !containerRef.current) return

      const WIDTH = 900
      const HEIGHT = 600

      class WorkshopScene extends Phaser.Scene {
        constructor() {
          super('workshop')
        }

        create() {
          // Faint inner blueprint grid (the page already has one, this adds depth).
          const g = this.add.graphics()
          g.lineStyle(1, 0x378add, 0.07)
          for (let x = 0; x <= WIDTH; x += 24) g.lineBetween(x, 0, x, HEIGHT)
          for (let y = 0; y <= HEIGHT; y += 24) g.lineBetween(0, y, WIDTH, y)

          // Outer compound frame
          this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH - 12, HEIGHT - 12)
            .setStrokeStyle(1, 0x378add, 0.35)
            .setFillStyle(0x050b14, 0)

          // Tile geometry
          const cols = 3
          const rows = 3
          const pad = 40
          const gap = 18
          const tileW = (WIDTH - pad * 2 - gap * (cols - 1)) / cols
          const tileH = (HEIGHT - pad * 2 - gap * (rows - 1)) / rows

          ROOMS.forEach((room, i) => {
            const col = i % cols
            const row = Math.floor(i / cols)
            const x = pad + col * (tileW + gap)
            const y = pad + row * (tileH + gap)
            this.buildBay(x, y, tileW, tileH, room)
          })
        }

        private buildBay(
          x: number,
          y: number,
          w: number,
          h: number,
          room: { id: string; name: string; sub: string },
        ) {
          const locked = room.id === 'arc' || room.id === 'reserved'
          const cx = x + w / 2
          const cy = y + h / 2

          const rect = this.add.rectangle(cx, cy, w, h, 0x0a1628, 0.92)
            .setStrokeStyle(1, locked ? 0x1f5c9c : 0x378add, locked ? 0.4 : 0.75)
            .setInteractive({ useHandCursor: !locked })

          // Corner brackets — Stark panel detailing
          const accent = this.add.graphics()
          const drawCorners = (color: number, alpha: number) => {
            accent.clear()
            accent.lineStyle(2, color, alpha)
            const len = 14
            const ax = x, ay = y, bx = x + w, by = y + h
            accent.lineBetween(ax, ay, ax + len, ay); accent.lineBetween(ax, ay, ax, ay + len)
            accent.lineBetween(bx, ay, bx - len, ay); accent.lineBetween(bx, ay, bx, ay + len)
            accent.lineBetween(ax, by, ax + len, by); accent.lineBetween(ax, by, ax, by - len)
            accent.lineBetween(bx, by, bx - len, by); accent.lineBetween(bx, by, bx, by - len)
          }
          drawCorners(locked ? 0x8b7548 : 0xc9a96e, locked ? 0.35 : 0.85)

          // Tile ID strip — top-left, monospace, dim
          this.add.text(x + 8, y + 6, room.id.toUpperCase().padEnd(3, '·').slice(0, 3), {
            fontFamily: 'monospace',
            fontSize: '9px',
            color: '#1F5C9C',
          })

          const title = this.add.text(cx, cy - 10, room.name, {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: locked ? '#8B7548' : '#C9A96E',
            fontStyle: 'bold',
          }).setOrigin(0.5)

          this.add.text(cx, cy + 12, room.sub, {
            fontFamily: 'monospace',
            fontSize: '10px',
            color: locked ? '#1F5C9C' : '#5BB0FF',
          }).setOrigin(0.5).setAlpha(0.75)

          if (locked) return

          rect.on('pointerover', () => {
            rect.setStrokeStyle(2, 0x5bb0ff, 1)
            rect.setFillStyle(0x152238, 0.95)
            drawCorners(0xe8c887, 1)
            title.setColor('#E8C887')
          })
          rect.on('pointerout', () => {
            rect.setStrokeStyle(1, 0x378add, 0.75)
            rect.setFillStyle(0x0a1628, 0.92)
            drawCorners(0xc9a96e, 0.85)
            title.setColor('#C9A96E')
          })
          rect.on('pointerdown', () => {
            callbackRef.current(room.id)
          })
        }
      }

      gameRef.current = new Phaser.Game({
        type: Phaser.AUTO,
        parent: containerRef.current,
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: '#050B14',
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        scene: WorkshopScene,
      })
    }

    boot()

    return () => {
      cancelled = true
      gameRef.current?.destroy(true)
      gameRef.current = null
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full max-w-[1000px] aspect-[3/2] border border-arc/40 shadow-arc-glow rounded-md overflow-hidden bg-navy-deep"
    />
  )
}
