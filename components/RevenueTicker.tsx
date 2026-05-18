'use client'

import { useEffect, useState } from 'react'

export default function RevenueTicker() {
  const [revenue, setRevenue] = useState<number | null>(null)

  useEffect(() => {
    let mounted = true
    fetch('/api/vault')
      .then((r) => r.json())
      .then((d) => mounted && setRevenue(Number(d?.totalRevenue ?? 0)))
      .catch(() => mounted && setRevenue(0))
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="flex items-baseline gap-3 font-mono">
      <span className="text-[10px] uppercase tracking-[0.25em] text-arc/60">Revenue</span>
      <span className="text-gold text-sm tabular-nums">
        {revenue === null ? '— — —' : `$${revenue.toFixed(2)}`}
      </span>
    </div>
  )
}
