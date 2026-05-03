'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'

export interface MemoryEntry {
  id: string
  namespace: string
  key: string
  value: string
  owner: string
  ts: string
  ttl?: string
  isNew?: boolean
}

interface MemoryTableProps {
  entries: MemoryEntry[]
  onDelete?: (id: string) => void
  filterNs?: string
}

export default function MemoryTable({ entries, onDelete, filterNs }: MemoryTableProps) {
  const [sortKey, setSortKey] = useState<'ts' | 'key' | 'owner'>('ts')

  const filtered = filterNs
    ? entries.filter((e) => e.namespace === filterNs)
    : entries

  const sorted = [...filtered].sort((a, b) => {
    if (sortKey === 'ts') return b.ts.localeCompare(a.ts)
    if (sortKey === 'key') return a.key.localeCompare(b.key)
    return a.owner.localeCompare(b.owner)
  })

  const COLS = [
    { id: 'namespace', label: 'NAMESPACE', sortable: false },
    { id: 'key', label: 'KEY', sortable: true },
    { id: 'value', label: 'VALUE', sortable: false },
    { id: 'owner', label: 'OWNER', sortable: true },
    { id: 'ts', label: 'TIMESTAMP', sortable: true },
    { id: 'ttl', label: 'TTL', sortable: false },
  ]

  return (
    <div className="border border-eion-border overflow-hidden">
      {/* Table header */}
      <div className="border-b border-eion-border bg-eion-bg px-4 py-2 flex items-center justify-between">
        <p className="font-mono text-[10px] text-eion-muted tracking-widest">
          MEMORY ENTRIES — {sorted.length} records
        </p>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-eion-dim">sort:</span>
          {(['ts', 'key', 'owner'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setSortKey(k)}
              className={`font-mono text-[10px] px-2 py-0.5 border transition-colors duration-100 ${
                sortKey === k
                  ? 'border-eion-accent text-eion-accent'
                  : 'border-eion-border text-eion-muted hover:text-eion-ink'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full font-mono text-xs min-w-[700px]">
          <thead>
            <tr className="border-b border-eion-border bg-eion-surface">
              {COLS.map((col) => (
                <th
                  key={col.id}
                  className="text-left px-4 py-2.5 text-eion-dim font-normal tracking-widest text-[10px]"
                >
                  {col.label}
                </th>
              ))}
              {onDelete && <th className="px-4 py-2.5 w-8" />}
            </tr>
          </thead>
          <tbody className="divide-y divide-eion-border">
            {sorted.length === 0 ? (
              <tr>
                <td
                  colSpan={COLS.length + (onDelete ? 1 : 0)}
                  className="px-4 py-12 text-center text-eion-dim"
                >
                  No entries in this namespace.
                  <br />
                  <span className="text-[10px]">
                    Write a key to get started.
                  </span>
                </td>
              </tr>
            ) : (
              sorted.map((entry) => (
                <tr
                  key={entry.id}
                  className={`hover:bg-eion-surface transition-colors duration-100 ${
                    entry.isNew ? 'bg-[rgba(0,255,136,0.04)]' : ''
                  }`}
                >
                  <td className="px-4 py-2.5 text-eion-accent">{entry.namespace}</td>
                  <td className="px-4 py-2.5 text-eion-ink">{entry.key}</td>
                  <td className="px-4 py-2.5 text-eion-muted max-w-[200px] truncate">
                    {entry.value}
                  </td>
                  <td className="px-4 py-2.5 text-eion-info">{entry.owner}</td>
                  <td className="px-4 py-2.5 text-eion-dim">{entry.ts}</td>
                  <td className="px-4 py-2.5 text-eion-dim">{entry.ttl ?? '∞'}</td>
                  {onDelete && (
                    <td className="px-4 py-2.5">
                      <button
                        onClick={() => onDelete(entry.id)}
                        className="text-eion-dim hover:text-eion-error transition-colors duration-150"
                        aria-label="Delete entry"
                      >
                        <Trash2 size={11} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
