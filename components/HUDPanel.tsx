'use client'

import { ReactNode } from 'react'

type Props = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export default function HUDPanel({ open, title, onClose, children }: Props) {
  if (!open) return null

  return (
    <aside
      className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-navy/95 backdrop-blur-md
                 border-l border-arc/40 shadow-arc-glow z-40 overflow-y-auto"
      role="dialog"
      aria-label={title}
    >
      <header className="flex items-center justify-between px-4 py-3 border-b border-arc/30 sticky top-0 bg-navy/95 backdrop-blur">
        <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">{title}</span>
        <button
          onClick={onClose}
          className="text-arc hover:text-gold text-xl leading-none px-2 -mr-2"
          aria-label="Close panel"
        >
          ×
        </button>
      </header>
      <div>{children}</div>
    </aside>
  )
}
