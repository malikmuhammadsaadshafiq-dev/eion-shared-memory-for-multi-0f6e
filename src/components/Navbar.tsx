'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/docs', label: 'Docs' },
  { href: '/playground', label: 'Playground' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/pricing', label: 'Pricing' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 bg-eion-bg border-b border-eion-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-14 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-6 h-6 border border-eion-accent flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-eion-accent group-hover:animate-ping" />
          </div>
          <span className="font-mono text-sm font-bold text-eion-ink tracking-widest">EION</span>
          <span className="hidden sm:inline font-mono text-[10px] text-eion-muted border border-eion-border px-1.5 py-0.5">
            v0.4.2
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-xs transition-colors duration-150 ${
                pathname === link.href
                  ? 'text-eion-accent'
                  : 'text-eion-muted hover:text-eion-ink'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <span className="font-mono text-[10px] text-eion-muted">
            build/7b8e386
          </span>
          <Link
            href="/docs"
            className="font-mono text-xs border border-eion-accent text-eion-accent px-4 py-2 hover:bg-eion-accent hover:text-eion-bg transition-colors duration-150 active:scale-[0.98]"
          >
            Get API Key
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-eion-muted hover:text-eion-ink transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-eion-border bg-eion-bg">
          <nav className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block font-mono text-sm py-2 border-l-2 pl-3 transition-colors duration-150 ${
                  pathname === link.href
                    ? 'border-eion-accent text-eion-accent'
                    : 'border-transparent text-eion-muted hover:text-eion-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-eion-border mt-4">
              <Link
                href="/docs"
                onClick={() => setOpen(false)}
                className="block font-mono text-xs border border-eion-accent text-eion-accent px-4 py-2.5 text-center hover:bg-eion-accent hover:text-eion-bg transition-colors duration-150"
              >
                Get API Key
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
