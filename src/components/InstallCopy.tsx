'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

const CMD = 'npm install @eion/sdk'

export default function InstallCopy() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CMD).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-3 font-mono text-xs bg-eion-surface border border-eion-line px-5 py-3 text-eion-muted hover:border-eion-accent hover:text-eion-accent transition-colors duration-150 active:scale-[0.98] group"
    >
      <span className="text-eion-accent select-none">$</span>
      <span>{CMD}</span>
      {copied ? (
        <Check size={12} className="text-eion-accent shrink-0" />
      ) : (
        <Copy size={12} className="shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  )
}
