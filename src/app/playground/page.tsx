import type { Metadata } from 'next'
import PlaygroundPanel from '@/components/PlaygroundPanel'

export const metadata: Metadata = {
  title: 'Playground — Eion',
  description: 'Live demo: spawn mock agents and watch shared memory sync in real time.',
}

export default function PlaygroundPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            interactive demo
          </span>
          <div className="flex-1 h-px bg-eion-border" />
          <span className="font-mono text-[10px] text-eion-muted">v0.4.2</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-eion-ink mb-3">
          Playground
        </h1>
        <p className="font-mono text-sm text-eion-muted max-w-[65ch]">
          Spawn mock agents, write keys, and watch memory synchronize across agents in real time.
          No account needed.
        </p>
      </div>
      <PlaygroundPanel />
    </div>
  )
}
