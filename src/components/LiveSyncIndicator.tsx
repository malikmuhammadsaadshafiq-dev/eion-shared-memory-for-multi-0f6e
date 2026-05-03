'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'

interface LiveSyncIndicatorProps {
  connected?: boolean
  opCount?: number
}

const LiveSyncIndicator = memo(function LiveSyncIndicator({
  connected = true,
  opCount = 0,
}: LiveSyncIndicatorProps) {
  return (
    <div className="flex items-center gap-3 border border-eion-border bg-eion-surface px-4 py-2.5">
      {/* Pulse dot */}
      <div className="relative w-3 h-3 flex items-center justify-center">
        {connected && (
          <motion.div
            className="absolute w-3 h-3 rounded-full bg-eion-accent"
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <div
          className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-eion-accent' : 'bg-eion-muted'}`}
        />
      </div>

      <span className="font-mono text-[10px] text-eion-muted">
        {connected ? (
          <>
            <span className="text-eion-accent">WS</span>
            {' '}connected
          </>
        ) : (
          'disconnected'
        )}
      </span>

      {connected && opCount > 0 && (
        <>
          <div className="w-px h-3 bg-eion-border" />
          <span className="font-mono text-[10px] text-eion-muted">
            <span className="text-eion-ink">{opCount}</span> ops
          </span>
        </>
      )}
    </div>
  )
})

export default LiveSyncIndicator
