import { Zap, GitMerge, Users, ShieldCheck } from 'lucide-react'

const FEATURES = [
  {
    id: 'sync',
    icon: Zap,
    label: 'Real-Time Sync',
    detail: '< 5ms',
    description:
      'Memory writes propagate to all subscribed agents in under 5ms via persistent WebSocket channels. No polling. No eventual consistency lag.',
    size: 'large',
  },
  {
    id: 'context',
    icon: GitMerge,
    label: 'Context Sharing',
    detail: 'namespaced',
    description:
      'Agents share context within isolated namespaces. A retrieval agent writes; a reasoning agent reads — zero coupling in code.',
    size: 'small',
  },
  {
    id: 'collab',
    icon: Users,
    label: 'Collab Memory',
    detail: 'multi-writer',
    description:
      'Multiple agents write to the same namespace concurrently. Eion tracks ownership and write order per key.',
    size: 'small',
  },
  {
    id: 'conflict',
    icon: ShieldCheck,
    label: 'Conflict Resolution',
    detail: 'CAS + LWW',
    description:
      'Compare-and-swap prevents race conditions. Last-writer-wins with Lamport clock tiebreaking for eventual consistency workloads.',
    size: 'large',
  },
]

export default function FeatureGrid() {
  return (
    <section className="border-b border-eion-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-20">

        <div className="flex items-center gap-4 mb-14">
          <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            capabilities
          </span>
          <div className="flex-1 h-px bg-eion-border" />
          <span className="font-mono text-[10px] text-eion-muted">04 modules</span>
        </div>

        {/* Asymmetric grid: large+small / small+large */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-px bg-eion-border">

          {/* Row 1 */}
          <FeatureCard feature={FEATURES[0]} />
          <FeatureCard feature={FEATURES[1]} />

          {/* Row 2 — reversed */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-px bg-eion-border mt-px">
          <FeatureCard feature={FEATURES[2]} />
          <FeatureCard feature={FEATURES[3]} />
        </div>

      </div>
    </section>
  )
}

function FeatureCard({ feature }: { feature: typeof FEATURES[0] }) {
  const Icon = feature.icon
  return (
    <div className="bg-eion-bg p-8 md:p-10 group hover:bg-eion-surface transition-colors duration-200">
      <div className="flex items-start justify-between mb-8">
        <div className="border border-eion-border p-2.5 group-hover:border-eion-accent transition-colors duration-200">
          <Icon size={16} className="text-eion-muted group-hover:text-eion-accent transition-colors duration-200" />
        </div>
        <span className="font-mono text-[10px] text-eion-dim border border-eion-border px-2 py-1 group-hover:text-eion-muted transition-colors duration-200">
          {feature.detail}
        </span>
      </div>
      <h3 className="font-display text-lg font-bold tracking-tight text-eion-ink mb-3">
        {feature.label}
      </h3>
      <p className="font-mono text-xs text-eion-muted leading-relaxed max-w-[48ch]">
        {feature.description}
      </p>
    </div>
  )
}
