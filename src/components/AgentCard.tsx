import { Activity } from 'lucide-react'

export interface AgentData {
  id: string
  name: string
  status: 'active' | 'idle' | 'error'
  lastWrite: string
  reads: number
  writes: number
  namespace: string
}

const STATUS_LABEL: Record<AgentData['status'], string> = {
  active: 'ACTIVE',
  idle: 'IDLE',
  error: 'ERROR',
}

const STATUS_COLOR: Record<AgentData['status'], string> = {
  active: 'text-eion-accent',
  idle: 'text-eion-warn',
  error: 'text-eion-error',
}

const STATUS_BG: Record<AgentData['status'], string> = {
  active: 'bg-eion-accent',
  idle: 'bg-eion-warn',
  error: 'bg-eion-error',
}

export default function AgentCard({ agent }: { agent: AgentData }) {
  return (
    <div className="border border-eion-border bg-eion-surface p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-mono text-[10px] text-eion-muted tracking-widest uppercase mb-1">
            agent
          </p>
          <p className="font-mono text-sm font-bold text-eion-ink">{agent.name}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${STATUS_BG[agent.status]} ${agent.status === 'active' ? 'animate-pulse' : ''}`} />
          <span className={`font-mono text-[10px] ${STATUS_COLOR[agent.status]}`}>
            {STATUS_LABEL[agent.status]}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-eion-border mb-4" />

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="font-mono text-[10px] text-eion-muted mb-1">reads</p>
          <p className="font-mono text-lg font-bold text-eion-ink">{agent.reads.toLocaleString()}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-eion-muted mb-1">writes</p>
          <p className="font-mono text-lg font-bold text-eion-ink">{agent.writes.toLocaleString()}</p>
        </div>
      </div>

      {/* Namespace + last write */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-eion-muted">namespace</span>
          <span className="font-mono text-[10px] text-eion-accent">{agent.namespace}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-eion-muted">last write</span>
          <span className="font-mono text-[10px] text-eion-ink flex items-center gap-1">
            <Activity size={9} />
            {agent.lastWrite}
          </span>
        </div>
      </div>
    </div>
  )
}
