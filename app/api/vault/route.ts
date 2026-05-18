import { NextResponse } from 'next/server'
import { readJSON } from '@/lib/data'

export const runtime = 'nodejs'

type Vault = {
  totalRevenue: number
  costs: number
  profit: number
  ledger: unknown[]
}

export async function GET() {
  const vault = await readJSON<Vault>('vault.json', {
    totalRevenue: 0,
    costs: 0,
    profit: 0,
    ledger: [],
  })
  return NextResponse.json(vault)
}
