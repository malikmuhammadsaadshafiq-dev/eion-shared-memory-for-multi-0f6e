import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing — Eion',
  description: 'Free tier plus paid plans for production multi-agent workloads.',
}

const PLANS = [
  {
    id: 'free',
    name: 'FREE',
    price: '$0',
    period: 'forever',
    tagline: 'For prototypes and solo experiments.',
    features: [
      '10,000 operations / month',
      '1 namespace',
      '5 MB storage',
      'REST API access',
      '100ms read latency SLA',
      'Community support',
    ],
    cta: '$ get started',
    href: '/docs',
    accent: false,
  },
  {
    id: 'pro',
    name: 'PRO',
    price: '$49',
    period: '/ month',
    tagline: 'For production pipelines and small teams.',
    features: [
      '1,000,000 operations / month',
      'Unlimited namespaces',
      '10 GB storage',
      'REST API + WebSocket',
      '10ms read latency SLA',
      'TTL & key expiry',
      'Conflict resolution (CAS)',
      'Priority support',
      'Usage analytics',
    ],
    cta: '$ start free trial',
    href: '/docs',
    accent: true,
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    price: 'Custom',
    period: '',
    tagline: 'Dedicated infra for large-scale deployments.',
    features: [
      'Unlimited operations',
      'Unlimited namespaces',
      'Unlimited storage',
      'Dedicated cluster',
      '1ms read latency SLA',
      'Custom conflict resolvers',
      'SAML SSO + audit logs',
      'SLA with financial backing',
      'Dedicated solutions engineer',
    ],
    cta: '$ contact sales',
    href: 'mailto:sales@eion.dev',
    accent: false,
  },
]

export default function PricingPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            pricing
          </span>
          <div className="w-24 h-px bg-eion-border" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4">
          No hidden ops charges.<br />
          <span className="text-eion-accent">Pay for what you use.</span>
        </h1>
        <p className="font-mono text-sm text-eion-muted max-w-[55ch]">
          All plans include the full API surface. Upgrade or downgrade at any time.
          Usage resets on the 1st of each month.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-eion-border">
        {PLANS.map((plan, i) => (
          <div
            key={plan.id}
            className={`p-8 ${i < PLANS.length - 1 ? 'border-b md:border-b-0 md:border-r border-eion-border' : ''} ${
              plan.accent ? 'bg-eion-surface' : ''
            }`}
          >
            {plan.accent && (
              <div className="mb-4 -mt-2">
                <span className="font-mono text-[10px] text-eion-bg bg-eion-accent px-2 py-0.5 tracking-widest">
                  MOST POPULAR
                </span>
              </div>
            )}

            <p className="font-mono text-xs text-eion-muted tracking-widest mb-3">{plan.name}</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-display text-4xl font-bold text-eion-ink">{plan.price}</span>
              {plan.period && (
                <span className="font-mono text-sm text-eion-muted">{plan.period}</span>
              )}
            </div>
            <p className="font-mono text-xs text-eion-muted mb-8">{plan.tagline}</p>

            <div className="h-px bg-eion-border mb-8" />

            <ul className="space-y-3 mb-10">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check
                    size={12}
                    className={`mt-0.5 shrink-0 ${plan.accent ? 'text-eion-accent' : 'text-eion-muted'}`}
                  />
                  <span className="font-mono text-xs text-eion-muted leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`inline-flex items-center gap-2 font-mono text-xs px-4 py-2.5 border transition-colors duration-150 active:scale-[0.98] ${
                plan.accent
                  ? 'border-eion-accent text-eion-accent hover:bg-eion-accent hover:text-eion-bg'
                  : 'border-eion-line text-eion-muted hover:border-eion-ink hover:text-eion-ink'
              }`}
            >
              {plan.cta}
              <ArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ row */}
      <div className="mt-16 border-t border-eion-border pt-16">
        <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-8">
          Common questions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              q: 'What counts as an operation?',
              a: 'Each read, write, or delete on a single key is one operation. List and subscribe calls are not counted.',
            },
            {
              q: 'Can I exceed my monthly limit?',
              a: 'Yes. Overage is billed at $0.004 per 1,000 operations on Free and Pro. Set hard caps in your dashboard to prevent surprise charges.',
            },
            {
              q: 'Is data encrypted at rest?',
              a: 'All namespaces are encrypted with AES-256. Enterprise plans support customer-managed keys (BYOK).',
            },
            {
              q: 'What happens if I cancel?',
              a: 'You keep access until the end of your billing period. Export your data any time via the REST API or dashboard CSV export.',
            },
          ].map((item) => (
            <div key={item.q} className="border-l-2 border-eion-border pl-6">
              <p className="font-mono text-sm text-eion-ink mb-2">{item.q}</p>
              <p className="font-mono text-xs text-eion-muted leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
