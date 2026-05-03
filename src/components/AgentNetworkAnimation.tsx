'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'

const CENTER = { x: 240, y: 240 }
const RADIUS = 155

const AGENTS = [
  { id: 'reasoner-7', label: 'Reasoner-7', angleDeg: -90, status: 'active', ops: '2.1k' },
  { id: 'retrieval-3', label: 'Retrieval-3', angleDeg: -18, status: 'active', ops: '847' },
  { id: 'planner-2', label: 'Planner-2', angleDeg: 54, status: 'idle', ops: '412' },
  { id: 'executor-5', label: 'Executor-5', angleDeg: 126, status: 'active', ops: '1.7k' },
  { id: 'observer-1', label: 'Observer-1', angleDeg: 198, status: 'active', ops: '329' },
]

function getPos(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: CENTER.x + RADIUS * Math.cos(rad),
    y: CENTER.y + RADIUS * Math.sin(rad),
  }
}

const STATUS_COLOR: Record<string, string> = {
  active: '#00ff88',
  idle: '#ffb347',
  error: '#ff4444',
}

const AgentNetworkAnimation = memo(function AgentNetworkAnimation() {
  const agents = AGENTS.map((a) => ({ ...a, pos: getPos(a.angleDeg) }))
  const activeAgents = agents.filter((a) => a.status === 'active')

  return (
    <div className="relative w-full max-w-[480px] mx-auto select-none">
      <svg viewBox="0 0 480 480" className="w-full h-auto" aria-hidden="true">
        {/* Grid dots */}
        <defs>
          <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#1e1e1e" />
          </pattern>
        </defs>
        <rect width="480" height="480" fill="url(#dots)" opacity="0.6" />

        {/* Connection lines */}
        {agents.map((agent) => (
          <motion.line
            key={`line-${agent.id}`}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={agent.pos.x}
            y2={agent.pos.y}
            stroke={agent.status === 'active' ? '#2a2a2a' : '#1a1a1a'}
            strokeWidth="1"
            animate={{
              opacity: agent.status === 'active' ? [0.5, 1, 0.5] : [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: agents.indexOf(agent) * 0.3,
            }}
          />
        ))}

        {/* Outbound data packets (agent → memory) */}
        {activeAgents.map((agent, i) => (
          <motion.circle
            key={`pkt-out-${agent.id}`}
            r={2.5}
            fill="#00ff88"
            initial={{ cx: agent.pos.x, cy: agent.pos.y, opacity: 0 }}
            animate={{
              cx: [agent.pos.x, CENTER.x, CENTER.x],
              cy: [agent.pos.y, CENTER.y, CENTER.y],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: i * 0.55,
              ease: 'linear',
            }}
          />
        ))}

        {/* Return packets (memory → agent) */}
        {activeAgents.map((agent, i) => (
          <motion.circle
            key={`pkt-ret-${agent.id}`}
            r={2}
            fill="#4af0ff"
            initial={{ cx: CENTER.x, cy: CENTER.y, opacity: 0 }}
            animate={{
              cx: [CENTER.x, agent.pos.x, agent.pos.x],
              cy: [CENTER.y, agent.pos.y, agent.pos.y],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: i * 0.55 + 0.9,
              ease: 'linear',
            }}
          />
        ))}

        {/* Agent nodes */}
        {agents.map((agent) => (
          <g key={`node-${agent.id}`}>
            {/* Outer pulse ring */}
            {agent.status === 'active' && (
              <motion.circle
                cx={agent.pos.x}
                cy={agent.pos.y}
                r={22}
                fill="none"
                stroke="#00ff88"
                strokeWidth="1"
                animate={{ r: [22, 28, 22], opacity: [0.3, 0.05, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: agents.indexOf(agent) * 0.4 }}
              />
            )}
            {/* Node body */}
            <circle
              cx={agent.pos.x}
              cy={agent.pos.y}
              r={16}
              fill="#111111"
              stroke={STATUS_COLOR[agent.status]}
              strokeWidth="1"
            />
            {/* Status indicator */}
            <circle
              cx={agent.pos.x + 11}
              cy={agent.pos.y - 11}
              r={3.5}
              fill={STATUS_COLOR[agent.status]}
            />
            {/* Label */}
            <text
              x={agent.pos.x}
              y={agent.pos.y + 34}
              textAnchor="middle"
              fill="#6b6b6b"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {agent.label}
            </text>
            <text
              x={agent.pos.x}
              y={agent.pos.y + 44}
              textAnchor="middle"
              fill={agent.status === 'active' ? '#00ff88' : '#3a3a3a'}
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {agent.ops} ops
            </text>
          </g>
        ))}

        {/* Central memory orb — outer ring pulse */}
        <motion.circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={52}
          fill="none"
          stroke="#00ff88"
          strokeWidth="1"
          animate={{ r: [52, 62, 52], opacity: [0.15, 0.03, 0.15] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Middle ring */}
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={38}
          fill="#0d1a0d"
          stroke="#00ff88"
          strokeWidth="1"
          opacity={0.5}
        />
        {/* Inner core */}
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={26}
          fill="#111a11"
          stroke="#00ff88"
          strokeWidth="1.5"
        />
        <text
          x={CENTER.x}
          y={CENTER.y - 5}
          textAnchor="middle"
          fill="#00ff88"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="bold"
          letterSpacing="1.5"
        >
          MEMORY
        </text>
        <text
          x={CENTER.x}
          y={CENTER.y + 7}
          textAnchor="middle"
          fill="#00ff88"
          fontSize="6.5"
          fontFamily="JetBrains Mono, monospace"
          opacity={0.5}
        >
          0xEION
        </text>
      </svg>

      {/* Live stats overlay */}
      <div className="absolute top-3 right-3 font-mono text-[9px] text-eion-muted space-y-1 text-right">
        <div className="flex items-center justify-end gap-1.5">
          <span className="text-eion-accent">4</span>
          <span>active</span>
        </div>
        <div>
          <span className="text-eion-info">4.2ms</span> latency
        </div>
        <div>
          <span className="text-eion-ink">47.3k</span> ops/s
        </div>
      </div>
    </div>
  )
})

export default AgentNetworkAnimation
