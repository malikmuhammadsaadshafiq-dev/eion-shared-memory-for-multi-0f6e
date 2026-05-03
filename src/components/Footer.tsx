import Link from 'next/link'

const LINKS = {
  Product: [
    { label: 'Playground', href: '/playground' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Changelog', href: '#' },
  ],
  Docs: [
    { label: 'Quickstart', href: '/docs' },
    { label: 'Python SDK', href: '/docs#python' },
    { label: 'JavaScript SDK', href: '/docs#javascript' },
    { label: 'REST API', href: '/docs#rest' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Contact', href: 'mailto:hello@eion.dev' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-eion-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-5 h-5 border border-eion-accent flex items-center justify-center">
                <div className="w-2 h-2 bg-eion-accent" />
              </div>
              <span className="font-mono text-sm font-bold tracking-widest text-eion-ink">EION</span>
            </div>
            <p className="font-mono text-xs text-eion-muted leading-relaxed max-w-[30ch] mb-6">
              Shared memory infrastructure for multi-agent AI systems.
            </p>
            <div className="space-y-1">
              <p className="font-mono text-[10px] text-eion-dim">v0.4.2 — stable</p>
              <p className="font-mono text-[10px] text-eion-dim">build/7b8e386</p>
              <p className="font-mono text-[10px] text-eion-dim">MIT License</p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-4">
                {group}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="font-mono text-xs text-eion-muted hover:text-eion-ink transition-colors duration-150"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-eion-border pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-eion-dim">
            2024 Eion Systems, Inc. — Built for multi-agent futures.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Security'].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-mono text-[10px] text-eion-dim hover:text-eion-muted transition-colors duration-150"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
