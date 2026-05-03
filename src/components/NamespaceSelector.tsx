'use client'

import { useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'

interface NamespaceSelectorProps {
  namespaces: string[]
  selected: string
  onSelect: (ns: string) => void
}

export default function NamespaceSelector({
  namespaces,
  selected,
  onSelect,
}: NamespaceSelectorProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 border border-eion-border bg-eion-surface px-4 py-2 font-mono text-xs text-eion-ink hover:border-eion-accent transition-colors duration-150"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-eion-muted text-[10px] tracking-widest uppercase mr-1">NS</span>
        <span className="text-eion-accent">{selected}</span>
        <ChevronDown
          size={12}
          className={`text-eion-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 w-64 border border-eion-border bg-eion-surface z-20">
          <div className="border-b border-eion-border px-3 py-2">
            <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
              NAMESPACES ({namespaces.length})
            </p>
          </div>
          <ul role="listbox">
            {namespaces.map((ns) => (
              <li key={ns}>
                <button
                  role="option"
                  aria-selected={ns === selected}
                  onClick={() => {
                    onSelect(ns)
                    setOpen(false)
                  }}
                  className={`w-full text-left font-mono text-xs px-4 py-2.5 flex items-center justify-between hover:bg-eion-bg transition-colors duration-100 ${
                    ns === selected ? 'text-eion-accent' : 'text-eion-muted'
                  }`}
                >
                  {ns}
                  {ns === selected && (
                    <span className="text-[10px] text-eion-accent">selected</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-eion-border p-2">
            <button className="flex items-center gap-2 w-full font-mono text-[10px] text-eion-dim hover:text-eion-muted px-2 py-1.5 transition-colors duration-100">
              <Plus size={10} />
              New namespace
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
