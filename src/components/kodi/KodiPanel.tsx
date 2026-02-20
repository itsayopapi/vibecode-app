'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { useKodiStore } from '@/store'
import { getRandomWelcome, shouldCelebrate, type KodiMode } from '@/lib/kodi'

// Kodi is a helper tool inside the editor.
// It lives in a panel on the right — you summon it, it doesn't demand attention.
// The tone is: friendly tutor in the room, not a chatbot product.

const MODES: { id: KodiMode; icon: string; label: string; desc: string }[] = [
  { id:'guide',     icon:'🗺️', label:'Guide me',       desc:'Hints before answers'       },
  { id:'explain',   icon:'📖', label:'Explain',         desc:'Full detailed explanations'  },
  { id:'challenge', icon:'⚡', label:'Challenge me',    desc:'Kodi asks YOU questions'     },
  { id:'review',    icon:'🔍', label:'Review my code',  desc:'Kind, detailed code review'  },
]

const QUICK_PROMPTS = [
  "Why is my code broken?",
  "Explain this step by step",
  "Give me a hint, not the answer",
  "What should I try next?",
  "Review my code so far",
  "I'm completely stuck 😔",
]

interface Props { width?: number }

export default function KodiPanel({ width = 320 }: Props) {
  const { messages, mode, isThinking, addMessage, setMode, setThinking, clearMessages } = useKodiStore()
  const [input,      setInput]      = useState('')
  const [greeted,    setGreeted]    = useState(false)
  const messagesEnd  = useRef<HTMLDivElement>(null)
  const textareaRef  = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!greeted && messages.length === 0) {
      addMessage({ role:'assistant', content: getRandomWelcome() })
      setGreeted(true)
    }
  }, [greeted, messages.length, addMessage])

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior:'smooth' })
  }, [messages, isThinking])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || isThinking) return
    addMessage({ role:'user', content: text })
    setInput('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
    setThinking(true)
    try {
      const res  = await fetch('/api/kodi', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ messages:[...messages,{role:'user',content:text}], mode }),
      })
      const data = await res.json()
      addMessage({ role:'assistant', content: data.reply || "Hit a snag — try again 🙏" })
    } catch {
      addMessage({ role:'assistant', content:"Oops, something went wrong. Try again 😅" })
    } finally {
      setThinking(false)
    }
  }, [input, isThinking, messages, mode, addMessage, setThinking])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const autoResize = (el: HTMLTextAreaElement) => {
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 120) + 'px'
  }

  // Render message content with basic markdown-lite formatting
  const fmt = (text: string) => {
    let t = text
    t = t.replace(/```(\w+)?\n?([\s\S]*?)```/g,
      '<pre class="bg-black/40 border border-white/10 rounded-xl p-3 my-2 overflow-x-auto text-xs leading-relaxed text-lime font-mono whitespace-pre-wrap"><code>$2</code></pre>')
    t = t.replace(/`([^`]+)`/g, '<code class="bg-lime/10 text-lime px-1.5 py-0.5 rounded font-mono text-xs">$1</code>')
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
    t = t.replace(/\n\n/g, '</p><p class="mt-2">').replace(/\n/g, '<br/>')
    return `<p>${t}</p>`
  }

  return (
    <div className="flex-shrink-0 border-l border-white/[0.07] bg-surface flex flex-col overflow-hidden" style={{ width }}>

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-lime/15 border border-lime/25 flex items-center justify-center text-sm">🤖</div>
          <div>
            <div className="font-syne font-bold text-sm">Kodi</div>
            <div className="flex items-center gap-1 font-mono text-xs text-lime">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />online
            </div>
          </div>
        </div>
        <button onClick={clearMessages} title="Clear chat" className="font-mono text-xs text-muted hover:text-white transition-colors">↺</button>
      </div>

      {/* Mode selector */}
      <div className="grid grid-cols-2 gap-1 p-2 border-b border-white/[0.07] flex-shrink-0">
        {MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            title={m.desc}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-mono text-xs transition-all text-left ${
              mode === m.id
                ? 'bg-lime/15 text-lime border border-lime/25'
                : 'text-muted hover:text-white hover:bg-white/[0.04] border border-transparent'
            }`}>
            <span>{m.icon}</span>
            <span className="truncate">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${
              msg.role === 'assistant'
                ? 'bg-lime/15 border border-lime/25 text-sm'
                : 'bg-blue-vc/15 border border-blue-vc/25 text-blue-vc'
            }`}>
              {msg.role === 'assistant' ? '🤖' : 'Y'}
            </div>
            <div className={`max-w-[82%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`px-3 py-2 rounded-2xl font-mono text-xs leading-relaxed ${
                  msg.role === 'assistant'
                    ? 'bg-white/[0.04] border border-white/[0.07] text-muted2 rounded-tl-sm'
                    : 'bg-blue-vc/10 border border-blue-vc/20 text-white rounded-tr-sm'
                }`}
                dangerouslySetInnerHTML={{ __html: fmt(msg.content) }}
              />
              {msg.role === 'assistant' && shouldCelebrate(msg.content) && (
                <div className="bg-lime/8 border border-lime/20 rounded-xl px-3 py-1.5 font-mono text-xs text-lime w-full text-center">
                  🎉 You're getting it!
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex gap-2 items-center">
            <div className="w-6 h-6 rounded-full bg-lime/15 border border-lime/25 flex items-center justify-center text-sm flex-shrink-0">🤖</div>
            <div className="bg-white/[0.04] border border-white/[0.07] px-3 py-2 rounded-2xl rounded-tl-sm flex gap-1.5 items-center">
              {[0,1,2].map(i => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-lime animate-bounce" style={{ animationDelay:`${i*0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEnd} />
      </div>

      {/* Quick prompts — only shown at the start */}
      {messages.length <= 1 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
          {QUICK_PROMPTS.map(p => (
            <button key={p} onClick={() => { setInput(p); textareaRef.current?.focus() }}
              className="font-mono text-xs text-muted border border-white/[0.07] px-2.5 py-1 rounded-full hover:border-lime/30 hover:text-lime hover:bg-lime/5 transition-all">
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-white/[0.07] flex-shrink-0">
        <div className="flex gap-2 items-end">
          <textarea ref={textareaRef} value={input}
            onChange={e => { setInput(e.target.value); autoResize(e.target) }}
            onKeyDown={onKey}
            placeholder="Ask Kodi anything..."
            rows={1}
            className="flex-1 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-2 font-mono text-xs text-white placeholder:text-muted outline-none focus:border-lime/30 resize-none transition-all leading-relaxed" />
          <button onClick={send} disabled={!input.trim() || isThinking}
            className="w-8 h-8 bg-lime text-bg rounded-xl flex items-center justify-center font-bold text-sm disabled:opacity-30 hover:shadow-[0_0_15px_rgba(198,241,53,0.3)] transition-all flex-shrink-0">
            →
          </button>
        </div>
        <div className="font-mono text-xs text-muted mt-1.5 text-center">Enter to send · Shift+Enter for new line</div>
      </div>
    </div>
  )
}
