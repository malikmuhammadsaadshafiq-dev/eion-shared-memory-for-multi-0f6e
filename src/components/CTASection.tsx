import Link from 'next/link'
import { ArrowRight, Terminal } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="border-b border-eion-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">

          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-eion-accent animate-pulse" />
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
                get started
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Your agents are waiting<br />
              for a memory layer.
            </h2>
            <p className="font-mono text-sm text-eion-muted max-w-[50ch]">
              Free tier includes 10,000 operations per month.
              No credit card required. Production-ready in under 10 minutes.
            </p>
          </div>

          {/* Right: action block */}
          <div className="border border-eion-border p-8 bg-eion-surface min-w-[280px]">
            <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-4">
              QUICK START
            </p>
            <div className="space-y-2 mb-6">
              {[
                '$ pip install eion-sdk',
                '$ npm install @eion/sdk',
              ].map((cmd) => (
                <div key={cmd} className="bg-eion-bg border border-eion-border px-3 py-2">
                  <span className="font-mono text-xs text-eion-muted">{cmd}</span>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <Link
                href="/docs"
                className="flex items-center justify-between font-mono text-xs border border-eion-accent text-eion-accent px-4 py-2.5 hover:bg-eion-accent hover:text-eion-bg transition-colors duration-150 active:scale-[0.98] group"
              >
                <span className="flex items-center gap-2">
                  <Terminal size={12} />
                  Start Building
                </span>
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
              <Link
                href="/playground"
                className="flex items-center justify-between font-mono text-xs border border-eion-line text-eion-muted px-4 py-2.5 hover:border-eion-ink hover:text-eion-ink transition-colors duration-150 active:scale-[0.98]"
              >
                Try Playground
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
