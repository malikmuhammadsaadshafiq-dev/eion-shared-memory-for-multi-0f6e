'use client'

import { useState, useEffect, useCallback } from 'react'
import AgentCard, { AgentData } from '@/components/AgentCard'
import MemoryTable, { MemoryEntry } from '@/components/MemoryTable'
import LiveSyncIndicator from '@/components/LiveSyncIndicator'
import { Send, AlertCircle } from 'lucide-react'

const INITIAL_AGENTS: AgentData[] = [
  {
    id: 'reasoner-7',
    name: 'Reasoner-7',
    status: 'active',
    lastWrite: '120ms ago',
    reads: 847,
    writes: 213,
    namespace: 'demo-pipeline',
  },
  {
    id: 'retrieval-3',
    name: 'Retrieval-3',
    status: 'active',
    lastWrite: '340ms ago',
    reads: 1203,
    writes: 89,
    namespace: 'demo-pipeline',
  },
  {
    id: 'planner-2',
    name: 'Planner-2',
    status: 'idle',
    lastWrite: '2.1s ago',
    reads: 412,
    writes: 34,
    namespace: 'demo-pipeline',
  },
]

const INITIAL_ENTRIES: MemoryEntry[] = [
  {
    id: 'e1',
    namespace: 'demo-pipeline',
    key: 'task_state',
    value: '{"phase":"retrieval","step":3}',
    owner: 'planner-2',
    ts: '14:32:07.441',
    ttl: '∞',
  },
  {
    id: 'e2',
    namespace: 'demo-pipeline',
    key: 'retrieved_docs',
    value: '["doc_847","doc_1203","doc_392"]',
    owner: 'retrieval-3',
    ts: '14:32:09.102',
    ttl: '300s',
  },
  {
    id: 'e3',
    namespace: 'demo-pipeline',
    key: 'context_window',
    value: '{"tokens":2847,"max":8192}',
    owner: 'reasoner-7',
    ts: '14:32:11.883',
    ttl: '∞',
  },
]

const AUTO_WRITES = [
  { owner: 'retrieval-3', key: 'search_score', value: '{"top":0.924,"threshold":0.7}' },
  { owner: 'reasoner-7', key: 'reasoning_trace', value: '"Step 4: cross-referencing doc_847..."' },
  { owner: 'planner-2', key: 'next_action', value: '{"type":"synthesize","priority":1}' },
  { owner: 'retrieval-3', key: 'cache_hit', value: '{"rate":0.713,"saved_ms":234}' },
]

function nowTs() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}.${String(d.getMilliseconds()).padStart(3, '0')}`
}

export default function PlaygroundPanel() {
  const [entries, setEntries] = useState<MemoryEntry[]>(INITIAL_ENTRIES)
  const [agents, setAgents] = useState<AgentData[]>(INITIAL_AGENTS)
  const [opCount, setOpCount] = useState(0)
  const [form, setForm] = useState({ key: '', value: '', agentId: 'reasoner-7' })
  const [error, setError] = useState('')
  const [autoIdx, setAutoIdx] = useState(0)

  // Simulate agent auto-writes every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const write = AUTO_WRITES[autoIdx % AUTO_WRITES.length]
      const newEntry: MemoryEntry = {
        id: `auto-${Date.now()}`,
        namespace: 'demo-pipeline',
        key: write.key,
        value: write.value,
        owner: write.owner,
        ts: nowTs(),
        ttl: '∞',
        isNew: true,
      }

      setEntries((prev) => {
        const filtered = prev.filter((e) => e.key !== write.key)
        return [newEntry, ...filtered].slice(0, 12)
      })

      setAgents((prev) =>
        prev.map((a) =>
          a.id === write.owner
            ? { ...a, writes: a.writes + 1, lastWrite: 'just now', status: 'active' as const }
            : a
        )
      )

      setOpCount((c) => c + 1)
      setAutoIdx((i) => i + 1)

      // Clear "isNew" highlight after 1.5s
      setTimeout(() => {
        setEntries((prev) =>
          prev.map((e) => (e.id === newEntry.id ? { ...e, isNew: false } : e))
        )
      }, 1500)
    }, 4000)

    return () => clearInterval(interval)
  }, [autoIdx])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      setError('')

      if (!form.key.trim()) {
        setError('Key is required.')
        return
      }
      if (!form.value.trim()) {
        setError('Value is required.')
        return
      }

      const newEntry: MemoryEntry = {
        id: `user-${Date.now()}`,
        namespace: 'demo-pipeline',
        key: form.key.trim(),
        value: form.value.trim(),
        owner: form.agentId,
        ts: nowTs(),
        ttl: '∞',
        isNew: true,
      }

      setEntries((prev) => {
        const filtered = prev.filter((e) => e.key !== newEntry.key)
        return [newEntry, ...filtered].slice(0, 12)
      })

      setAgents((prev) =>
        prev.map((a) =>
          a.id === form.agentId
            ? { ...a, writes: a.writes + 1, lastWrite: 'just now' }
            : a
        )
      )

      setOpCount((c) => c + 1)
      setForm({ key: '', value: '', agentId: form.agentId })

      setTimeout(() => {
        setEntries((prev) =>
          prev.map((e) => (e.id === newEntry.id ? { ...e, isNew: false } : e))
        )
      }, 1500)
    },
    [form]
  )

  const handleDelete = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  return (
    <div className="space-y-8">
      {/* Agent cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            spawned agents — demo-pipeline
          </p>
          <LiveSyncIndicator connected opCount={opCount} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Write form */}
      <div className="border border-eion-border bg-eion-surface">
        <div className="border-b border-eion-border px-5 py-3">
          <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
            Write to shared memory
          </p>
        </div>
        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto_auto] gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-eion-muted">KEY</label>
              <input
                type="text"
                value={form.key}
                onChange={(e) => setForm((f) => ({ ...f, key: e.target.value }))}
                placeholder="e.g. task_context"
                className="bg-eion-bg border border-eion-border px-3 py-2 font-mono text-xs text-eion-ink placeholder:text-eion-dim focus:border-eion-accent outline-none transition-colors duration-150"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-eion-muted">VALUE</label>
              <input
                type="text"
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
                placeholder='e.g. {"status":"ok"}'
                className="bg-eion-bg border border-eion-border px-3 py-2 font-mono text-xs text-eion-ink placeholder:text-eion-dim focus:border-eion-accent outline-none transition-colors duration-150"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-eion-muted">AGENT</label>
              <select
                value={form.agentId}
                onChange={(e) => setForm((f) => ({ ...f, agentId: e.target.value }))}
                className="bg-eion-bg border border-eion-border px-3 py-2 font-mono text-xs text-eion-ink focus:border-eion-accent outline-none transition-colors duration-150"
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 font-mono text-xs border border-eion-accent text-eion-accent px-4 py-2 hover:bg-eion-accent hover:text-eion-bg transition-colors duration-150 active:scale-[0.98] mt-auto"
            >
              <Send size={11} />
              Write
            </button>
          </div>

          {error && (
            <div className="mt-3 flex items-center gap-2 text-eion-error font-mono text-xs">
              <AlertCircle size={12} />
              {error}
            </div>
          )}
        </form>
      </div>

      {/* Memory table */}
      <div>
        <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-4">
          Namespace: demo-pipeline
        </p>
        <MemoryTable
          entries={entries}
          onDelete={handleDelete}
          filterNs="demo-pipeline"
        />
      </div>
    </div>
  )
}
