'use client'

import { useState, useEffect } from 'react'
import MemoryTable, { MemoryEntry } from '@/components/MemoryTable'
import NamespaceSelector from '@/components/NamespaceSelector'
import LiveSyncIndicator from '@/components/LiveSyncIndicator'
import { Database, Key, Activity } from 'lucide-react'

const ALL_ENTRIES: MemoryEntry[] = [
  {
    id: 'e1',
    namespace: 'pipeline-7f3a',
    key: 'task_state',
    value: '{"phase":"retrieval","step":3}',
    owner: 'planner-2',
    ts: '14:32:07.441',
  },
  {
    id: 'e2',
    namespace: 'pipeline-7f3a',
    key: 'retrieved_docs',
    value: '["doc_847","doc_1203","doc_392"]',
    owner: 'retrieval-3',
    ts: '14:32:09.102',
    ttl: '300s',
  },
  {
    id: 'e3',
    namespace: 'pipeline-7f3a',
    key: 'context_window',
    value: '{"tokens":2847,"max":8192}',
    owner: 'reasoner-7',
    ts: '14:32:11.883',
  },
  {
    id: 'e4',
    namespace: 'pipeline-7f3a',
    key: 'active_tools',
    value: '["search","calculator","browser"]',
    owner: 'executor-5',
    ts: '14:32:14.221',
  },
  {
    id: 'e5',
    namespace: 'shared',
    key: 'system_prompt',
    value: '"You are a collaborative research assistant..."',
    owner: 'root',
    ts: '14:28:00.000',
  },
  {
    id: 'e6',
    namespace: 'shared',
    key: 'rate_limit',
    value: '{"rpm":60,"tpm":100000}',
    owner: 'root',
    ts: '14:28:00.000',
  },
  {
    id: 'e7',
    namespace: 'shared',
    key: 'model_config',
    value: '{"model":"kimi-k2","temperature":0.3}',
    owner: 'root',
    ts: '14:28:00.000',
  },
  {
    id: 'e8',
    namespace: 'staging-4c2b',
    key: 'test_context',
    value: '{"env":"staging","debug":true}',
    owner: 'test-agent-1',
    ts: '14:15:33.009',
    ttl: '600s',
  },
]

const ACTIVITY_LOG = [
  { agent: 'Executor-5', action: 'WRITE', key: 'active_tools', ns: 'pipeline-7f3a', ts: '14:32:14.221' },
  { agent: 'Reasoner-7', action: 'WRITE', key: 'context_window', ns: 'pipeline-7f3a', ts: '14:32:11.883' },
  { agent: 'Retrieval-3', action: 'WRITE', key: 'retrieved_docs', ns: 'pipeline-7f3a', ts: '14:32:09.102' },
  { agent: 'Planner-2', action: 'READ', key: 'task_state', ns: 'pipeline-7f3a', ts: '14:32:08.771' },
  { agent: 'Planner-2', action: 'WRITE', key: 'task_state', ns: 'pipeline-7f3a', ts: '14:32:07.441' },
  { agent: 'Observer-1', action: 'READ', key: 'system_prompt', ns: 'shared', ts: '14:32:15.003' },
  { agent: 'Reasoner-7', action: 'READ', key: 'system_prompt', ns: 'shared', ts: '14:31:59.114' },
  { agent: 'Test-Agent-1', action: 'WRITE', key: 'test_context', ns: 'staging-4c2b', ts: '14:15:33.009' },
]

const NAMESPACES = ['pipeline-7f3a', 'shared', 'staging-4c2b']

export default function DashboardPanel() {
  const [selectedNs, setSelectedNs] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  // Live tick to update "last seen" labels
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5000)
    return () => clearInterval(id)
  }, [])

  const displayedEntries = selectedNs
    ? ALL_ENTRIES.filter((e) => e.namespace === selectedNs)
    : ALL_ENTRIES

  const nsKeyCounts = NAMESPACES.map((ns) => ({
    ns,
    keys: ALL_ENTRIES.filter((e) => e.namespace === ns).length,
  }))

  const stats = [
    {
      icon: Database,
      label: 'Namespaces',
      value: String(NAMESPACES.length),
    },
    {
      icon: Key,
      label: 'Total keys',
      value: String(ALL_ENTRIES.length),
    },
    {
      icon: Activity,
      label: 'Activity (1m)',
      value: String(ACTIVITY_LOG.length),
    },
  ]

  return (
    <div className="space-y-8">

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-eion-border border border-eion-border">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-eion-bg px-6 py-5 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-2">
                  {s.label}
                </p>
                <p className="font-mono text-3xl font-bold text-eion-ink">{s.value}</p>
              </div>
              <Icon size={18} className="text-eion-dim" />
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <NamespaceSelector
            namespaces={NAMESPACES}
            selected={selectedNs ?? 'all namespaces'}
            onSelect={(ns) => setSelectedNs(ns === selectedNs ? null : ns)}
          />
          {selectedNs && (
            <button
              onClick={() => setSelectedNs(null)}
              className="font-mono text-[10px] text-eion-muted border border-eion-border px-3 py-2 hover:text-eion-ink hover:border-eion-line transition-colors duration-150"
            >
              clear filter
            </button>
          )}
        </div>
        <LiveSyncIndicator connected opCount={ACTIVITY_LOG.length} />
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8">

        {/* Memory table */}
        <div>
          <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-3">
            {selectedNs ? `namespace: ${selectedNs}` : 'all namespaces'} — {displayedEntries.length} keys
          </p>
          <MemoryTable entries={displayedEntries} />
        </div>

        {/* Activity log */}
        <div>
          <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-3">
            agent activity
          </p>
          <div className="border border-eion-border">
            <div className="border-b border-eion-border bg-eion-surface px-4 py-2">
              <p className="font-mono text-[10px] text-eion-muted">RECENT OPS — last 60s</p>
            </div>
            <div className="divide-y divide-eion-border">
              {ACTIVITY_LOG.map((log, i) => (
                <div key={i} className="px-4 py-3 hover:bg-eion-surface transition-colors duration-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-eion-info">{log.agent}</span>
                    <span className="font-mono text-[10px] text-eion-dim">{log.ts}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] ${
                        log.action === 'WRITE' ? 'text-eion-accent' : 'text-eion-warn'
                      }`}
                    >
                      {log.action}
                    </span>
                    <span className="font-mono text-[10px] text-eion-muted">{log.key}</span>
                    <span className="font-mono text-[10px] text-eion-dim">@{log.ns}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Namespace key distribution */}
          <div className="mt-6 border border-eion-border">
            <div className="border-b border-eion-border bg-eion-surface px-4 py-2">
              <p className="font-mono text-[10px] text-eion-muted">NS KEY DISTRIBUTION</p>
            </div>
            <div className="p-4 space-y-3">
              {nsKeyCounts.map(({ ns, keys }) => (
                <div key={ns}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`font-mono text-[10px] cursor-pointer ${
                        selectedNs === ns ? 'text-eion-accent' : 'text-eion-muted hover:text-eion-ink'
                      }`}
                      onClick={() => setSelectedNs(ns === selectedNs ? null : ns)}
                    >
                      {ns}
                    </span>
                    <span className="font-mono text-[10px] text-eion-dim">{keys}</span>
                  </div>
                  <div className="h-1 bg-eion-border overflow-hidden">
                    <div
                      className="h-full bg-eion-accent transition-all duration-300"
                      style={{ width: `${(keys / ALL_ENTRIES.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
