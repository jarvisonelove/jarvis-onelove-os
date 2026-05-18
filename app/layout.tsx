import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ONELOVE OS',
  description: 'Personal AI Operating System — Powered by J.A.R.V.I.S.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}
