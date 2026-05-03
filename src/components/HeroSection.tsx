import Link from 'next/link'
import { ArrowRight, Terminal } from 'lucide-react'
import AgentNetworkAnimation from '@/components/AgentNetworkAnimation'
import InstallCopy from '@/components/InstallCopy'

export default function HeroSection() {
  return (
    <section className="min-h-[100dvh] border-b border-eion-border flex items-center">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full py-20">

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">

          {/* Left: content */}
          <div className="max-w-[600px]">
            {/* Version badge */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 border border-eion-border px-3 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-eion-accent animate-pulse" />
                <span className="font-mono text-[10px] text-eion-muted tracking-widest">
                  v0.4.2 — stable
                </span>
              </div>
              <div className="h-px w-12 bg-eion-border" />
              <span className="font-mono text-[10px] text-eion-muted">build/7b8e386</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[2.6rem] md:text-[3.5rem] lg:text-[4rem] font-bold tracking-tight leading-[1.05] text-eion-ink mb-6">
              Shared Memory<br />
              for Multi-Agent<br />
              <span className="text-eion-accent">Systems</span>
            </h1>

            {/* Description */}
            <p className="font-mono text-sm text-eion-muted leading-relaxed max-w-[55ch] mb-10">
              Give your agents a persistent, synchronized memory layer.
              Write once. Read everywhere. Coordinate without collisions.
              Sub-5ms propagation across your entire pipeline.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <InstallCopy />
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 font-mono text-xs border border-eion-line text-eion-muted px-5 py-3 hover:border-eion-ink hover:text-eion-ink transition-colors duration-150 active:scale-[0.98]"
              >
                <Terminal size={13} />
                Read Docs
                <ArrowRight size={12} />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-0 border-t border-eion-border pt-8">
              {[
                { label: 'write latency p50', value: '4.2ms' },
                { label: 'max throughput', value: '47.3k/s' },
                { label: 'uptime (30d)', value: '99.7%' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`pr-6 ${i > 0 ? 'pl-6 border-l border-eion-border' : ''}`}
                >
                  <p className="font-mono text-xl font-bold text-eion-ink">{stat.value}</p>
                  <p className="font-mono text-[10px] text-eion-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: animation */}
          <div className="w-full md:w-[420px] lg:w-[480px] shrink-0">
            <div className="border border-eion-border p-1 bg-eion-surface">
              <div className="border-b border-eion-border px-3 py-2 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-eion-error opacity-60" />
                  <div className="w-2 h-2 rounded-full bg-eion-warn opacity-60" />
                  <div className="w-2 h-2 rounded-full bg-eion-accent opacity-60" />
                </div>
                <span className="font-mono text-[10px] text-eion-muted">
                  eion — live network
                </span>
              </div>
              <AgentNetworkAnimation />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
