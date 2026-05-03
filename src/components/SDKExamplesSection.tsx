import CodeBlock from '@/components/CodeBlock'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const PYTHON_CODE = `import eion

client = eion.Client(api_key="eion_sk_7f3a9d...")

# Write context from the planner agent
client.memory.write(
    namespace="pipeline-7f3a",
    key="task_context",
    value={"phase": "retrieval", "step": 3},
    agent_id="planner-2",
)

# Retrieval agent reads and stores results
docs = run_retrieval()
client.memory.write(
    namespace="pipeline-7f3a",
    key="retrieved_docs",
    value=docs,
    agent_id="retrieval-3",
    ttl=300,  # expires in 300s
)

# Reasoning agent reads both keys
ctx = client.memory.read("pipeline-7f3a", "task_context")
docs = client.memory.read("pipeline-7f3a", "retrieved_docs")`

const TS_CODE = `import { EionClient } from '@eion/sdk'

const client = new EionClient({ apiKey: 'eion_sk_7f3a9d...' })

// Planner writes task context
await client.memory.write({
  namespace: 'pipeline-7f3a',
  key: 'task_context',
  value: { phase: 'retrieval', step: 3 },
  agentId: 'planner-2',
})

// Retrieval agent stores docs with TTL
const docs = await runRetrieval()
await client.memory.write({
  namespace: 'pipeline-7f3a',
  key: 'retrieved_docs',
  value: docs,
  agentId: 'retrieval-3',
  ttl: 300,
})

// Reasoner subscribes to context changes
client.memory.subscribe('pipeline-7f3a', 'task_context', (event) => {
  console.log('Context updated:', event.value)
})`

export default function SDKExamplesSection() {
  return (
    <section className="border-b border-eion-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-20">

        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">

          {/* Left label */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-eion-muted tracking-widest uppercase">
                sdk examples
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight mb-4">
              Two lines to coordinate<br />any number of agents.
            </h2>
            <p className="font-mono text-xs text-eion-muted leading-relaxed mb-8 max-w-[40ch]">
              The SDK wraps the REST API and WebSocket layer.
              No boilerplate. Import, write, read. Done.
            </p>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 font-mono text-xs border border-eion-border text-eion-muted px-4 py-2.5 hover:border-eion-accent hover:text-eion-accent transition-colors duration-150 active:scale-[0.98]"
            >
              Full API reference
              <ArrowRight size={12} />
            </Link>
          </div>

          {/* Right: code blocks */}
          <div className="space-y-4">
            <CodeBlock code={PYTHON_CODE} language="python" filename="multi_agent_pipeline.py" />
            <CodeBlock code={TS_CODE} language="typescript" filename="pipeline.ts" />
          </div>

        </div>
      </div>
    </section>
  )
}
