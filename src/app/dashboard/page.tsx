import type { Metadata } from 'next'
import DashboardPanel from '@/components/DashboardPanel'

export const metadata: Metadata = {
  title: 'Dashboard — Eion',
  description: 'Memory namespace inspector — browse keys, values, owners, and agent activity.',
}

export default function DashboardPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            namespace inspector
          </span>
          <div className="flex-1 h-px bg-eion-border" />
          <span className="font-mono text-[10px] text-eion-accent">live</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-eion-ink mb-3">
          Dashboard
        </h1>
        <p className="font-mono text-sm text-eion-muted max-w-[65ch]">
          Browse namespaces, inspect key-value pairs, trace agent writes, and monitor activity logs.
        </p>
      </div>
      <DashboardPanel />
    </div>
  )
}
