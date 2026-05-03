import type { Metadata } from 'next'
import CodeBlock from '@/components/CodeBlock'

export const metadata: Metadata = {
  title: 'Docs — Eion',
  description: 'Quickstart guide for the Eion Python and JavaScript SDK.',
}

const PYTHON_INSTALL = `pip install eion-sdk`

const JS_INSTALL = `npm install @eion/sdk`

const PYTHON_QUICKSTART = `import eion

# Initialize client
client = eion.Client(api_key="eion_sk_7f3a9d...")

# Write to shared memory
client.memory.write(
    namespace="pipeline-7f3a",
    key="task_context",
    value={"phase": "retrieval", "step": 3},
    agent_id="planner-2",
)

# Read from shared memory
ctx = client.memory.read(
    namespace="pipeline-7f3a",
    key="task_context",
)
# => {"phase": "retrieval", "step": 3}

# List all keys in a namespace
keys = client.memory.list(namespace="pipeline-7f3a")
# => ["task_context", "retrieved_docs", "context_window"]

# Delete a key
client.memory.delete(namespace="pipeline-7f3a", key="task_context")

# Subscribe to changes (async)
@client.memory.on_change("pipeline-7f3a", "task_context")
async def handle_change(event):
    print(f"Changed: {event.key} => {event.value}")`

const JS_QUICKSTART = `import { EionClient } from '@eion/sdk'

// Initialize client
const client = new EionClient({ apiKey: 'eion_sk_7f3a9d...' })

// Write to shared memory
await client.memory.write({
  namespace: 'pipeline-7f3a',
  key: 'task_context',
  value: { phase: 'retrieval', step: 3 },
  agentId: 'planner-2',
})

// Read from shared memory
const ctx = await client.memory.read({
  namespace: 'pipeline-7f3a',
  key: 'task_context',
})
// => { phase: 'retrieval', step: 3 }

// List all keys
const keys = await client.memory.list({ namespace: 'pipeline-7f3a' })
// => ['task_context', 'retrieved_docs', 'context_window']

// Subscribe to changes (WebSocket)
client.memory.subscribe('pipeline-7f3a', 'task_context', (event) => {
  console.log('Changed:', event.key, '=>', event.value)
})`

const REST_EXAMPLE = `# Write a key
curl -X PUT https://api.eion.dev/v1/memory \\
  -H "Authorization: Bearer eion_sk_7f3a9d..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "namespace": "pipeline-7f3a",
    "key": "task_context",
    "value": {"phase": "retrieval", "step": 3},
    "agent_id": "planner-2"
  }'

# Read a key
curl https://api.eion.dev/v1/memory/pipeline-7f3a/task_context \\
  -H "Authorization: Bearer eion_sk_7f3a9d..."

# List namespace keys
curl https://api.eion.dev/v1/namespaces/pipeline-7f3a/keys \\
  -H "Authorization: Bearer eion_sk_7f3a9d..."`

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Installation', href: '#install' },
  { label: 'Quickstart', href: '#quickstart' },
  { label: 'Python SDK', href: '#python' },
  { label: 'JavaScript SDK', href: '#javascript' },
  { label: 'REST API', href: '#rest' },
  { label: 'Namespaces', href: '#namespaces' },
  { label: 'Conflict Resolution', href: '#conflicts' },
  { label: 'TTL & Expiry', href: '#ttl' },
]

export default function DocsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-16">

        {/* Sidebar */}
        <aside className="hidden md:block">
          <div className="sticky top-24">
            <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-4">
              Documentation
            </p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block font-mono text-xs text-eion-muted hover:text-eion-accent transition-colors duration-150 py-1.5 border-l-2 border-transparent hover:border-eion-accent pl-3"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-eion-border">
              <p className="font-mono text-[10px] text-eion-muted mb-2">SDK VERSION</p>
              <p className="font-mono text-xs text-eion-accent">v0.4.2 — stable</p>
              <p className="font-mono text-[10px] text-eion-muted mt-1">
                build 7b8e386
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0">

          {/* Overview */}
          <section id="overview" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">01</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-eion-ink mb-4">
              Overview
            </h1>
            <p className="font-mono text-sm text-eion-muted leading-relaxed max-w-[65ch] mb-6">
              Eion provides a persistent, synchronized memory layer for multi-agent systems.
              Agents read and write shared state via a simple key-value API — no message
              queues, no custom sync logic. Changes propagate in under 5ms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Write latency (p50)', value: '4.2ms' },
                { label: 'Max throughput', value: '47.3k ops/s' },
                { label: 'Uptime SLA', value: '99.7%' },
              ].map((stat) => (
                <div key={stat.label} className="border border-eion-border p-4">
                  <p className="font-mono text-xs text-eion-muted mb-1">{stat.label}</p>
                  <p className="font-mono text-xl font-bold text-eion-accent">{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Installation */}
          <section id="install" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">02</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-6">Installation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CodeBlock code={PYTHON_INSTALL} language="bash" filename="Python" />
              <CodeBlock code={JS_INSTALL} language="bash" filename="Node.js" />
            </div>
          </section>

          {/* Python SDK */}
          <section id="python" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">03</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-2">Python SDK</h2>
            <p className="font-mono text-xs text-eion-muted mb-6">
              Supports Python 3.9+. Async-first with sync wrappers available.
            </p>
            <CodeBlock code={PYTHON_QUICKSTART} language="python" filename="quickstart.py" />
          </section>

          {/* JavaScript SDK */}
          <section id="javascript" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">04</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-2">JavaScript / TypeScript SDK</h2>
            <p className="font-mono text-xs text-eion-muted mb-6">
              ESM + CJS bundles. Full TypeScript types included.
            </p>
            <CodeBlock code={JS_QUICKSTART} language="typescript" filename="quickstart.ts" />
          </section>

          {/* REST API */}
          <section id="rest" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">05</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-2">REST API</h2>
            <p className="font-mono text-xs text-eion-muted mb-6">
              Base URL: <span className="text-eion-accent">https://api.eion.dev/v1</span>
            </p>
            <CodeBlock code={REST_EXAMPLE} language="bash" filename="curl examples" />

            <div className="mt-8 border border-eion-border">
              <div className="border-b border-eion-border px-4 py-2 bg-eion-surface">
                <p className="font-mono text-xs text-eion-muted">API REFERENCE — ENDPOINTS</p>
              </div>
              <table className="w-full font-mono text-xs">
                <thead>
                  <tr className="border-b border-eion-border">
                    <th className="text-left px-4 py-2 text-eion-muted font-normal">Method</th>
                    <th className="text-left px-4 py-2 text-eion-muted font-normal">Path</th>
                    <th className="text-left px-4 py-2 text-eion-muted font-normal">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-eion-border">
                  {[
                    { method: 'GET', path: '/memory/:ns/:key', desc: 'Read a key' },
                    { method: 'PUT', path: '/memory', desc: 'Write a key' },
                    { method: 'DELETE', path: '/memory/:ns/:key', desc: 'Delete a key' },
                    { method: 'GET', path: '/namespaces/:ns/keys', desc: 'List namespace keys' },
                    { method: 'DELETE', path: '/namespaces/:ns', desc: 'Flush a namespace' },
                    { method: 'GET', path: '/namespaces', desc: 'List all namespaces' },
                    { method: 'WS', path: '/subscribe/:ns/:key', desc: 'Stream changes' },
                  ].map((row) => (
                    <tr key={row.path} className="hover:bg-eion-surface transition-colors duration-100">
                      <td className="px-4 py-2.5">
                        <span className={`${
                          row.method === 'GET' ? 'text-eion-info' :
                          row.method === 'PUT' ? 'text-eion-accent' :
                          row.method === 'DELETE' ? 'text-eion-error' :
                          'text-eion-warn'
                        }`}>{row.method}</span>
                      </td>
                      <td className="px-4 py-2.5 text-eion-ink">{row.path}</td>
                      <td className="px-4 py-2.5 text-eion-muted">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Namespaces */}
          <section id="namespaces" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">06</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-4">Namespaces</h2>
            <p className="font-mono text-sm text-eion-muted leading-relaxed max-w-[65ch]">
              Namespaces isolate memory between pipeline runs, teams, or environments.
              They are created automatically on first write. Use dot-notation for hierarchy:
              <span className="text-eion-accent"> prod.pipeline-7f3a</span>,
              <span className="text-eion-accent"> staging.pipeline-7f3a</span>.
            </p>
          </section>

          {/* Conflict Resolution */}
          <section id="conflicts" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">07</span>
              <div className="flex-1 h-px bg-eion-border" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-4">Conflict Resolution</h2>
            <p className="font-mono text-sm text-eion-muted leading-relaxed max-w-[65ch] mb-4">
              When two agents write the same key concurrently, Eion applies last-writer-wins
              by default (wall-clock + Lamport clock tiebreak). Use <span className="text-eion-accent">cas_token</span> for
              compare-and-swap semantics.
            </p>
            <div className="flex gap-4 flex-wrap">
              {['last-writer-wins', 'compare-and-swap', 'merge (json-patch)', 'custom resolver'].map((s) => (
                <span key={s} className="font-mono text-xs border border-eion-border px-3 py-1 text-eion-muted">
                  {s}
                </span>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
