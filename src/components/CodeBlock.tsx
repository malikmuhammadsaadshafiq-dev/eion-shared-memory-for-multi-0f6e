'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
}

function applyHighlight(code: string, lang: string): string {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  if (lang === 'bash') {
    return escaped
      .replace(/(#.*$)/gm, '<span style="color:#6b6b6b">$1</span>')
      .replace(/(\$\s)/g, '<span style="color:#00ff88">$1</span>')
      .replace(/(--[\w-]+)/g, '<span style="color:#4af0ff">$1</span>')
      .replace(/("([^"]*)")/g, '<span style="color:#ffb347">$1</span>')
      .replace(/(\\\s*\n)/g, '<span style="color:#6b6b6b">$1</span>')
  }

  return escaped
    .replace(/(#.*$)/gm, '<span style="color:#6b6b6b">$1</span>')
    .replace(/(\/\/.*$)/gm, '<span style="color:#6b6b6b">$1</span>')
    .replace(
      /\b(import|from|async|await|const|let|var|function|return|class|export|default|def|if|else|elif|for|while|try|except|with|as|None|True|False|null|undefined|true|false|new|interface|type)\b/g,
      '<span style="color:#00ff88">$1</span>'
    )
    .replace(/("(?:[^"\\]|\\.)*")/g, '<span style="color:#ffb347">$1</span>')
    .replace(/('(?:[^'\\]|\\.)*')/g, '<span style="color:#ffb347">$1</span>')
    .replace(/(`(?:[^`\\]|\\.)*`)/g, '<span style="color:#ffb347">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#4af0ff">$1</span>')
    .replace(/(client\.\w+)/g, '<span style="color:#f5f5f5">$1</span>')
}

export default function CodeBlock({ code, language = 'typescript', filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const highlighted = applyHighlight(code, language)

  return (
    <div className="border border-eion-border bg-eion-surface overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-eion-border px-4 py-2 bg-eion-bg">
        <div className="flex items-center gap-3">
          {filename && (
            <span className="font-mono text-[10px] text-eion-muted">{filename}</span>
          )}
          <span className="font-mono text-[10px] text-eion-dim border border-eion-border px-1.5 py-0.5">
            {language}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 font-mono text-[10px] text-eion-muted hover:text-eion-accent transition-colors duration-150 active:scale-[0.98]"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={11} className="text-eion-accent" />
              <span className="text-eion-accent">copied</span>
            </>
          ) : (
            <>
              <Copy size={11} />
              <span>copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-x-auto">
        <pre className="p-5 font-mono text-xs leading-relaxed text-eion-muted">
          <code
            dangerouslySetInnerHTML={{ __html: highlighted }}
            className="block"
          />
        </pre>
      </div>
    </div>
  )
}
