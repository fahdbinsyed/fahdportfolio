import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Send, Sparkles, X } from 'lucide-react'
import { chatFAQ } from '@/data/data'
import { getResponder, type ChatMessage } from '@/lib/chatEngine'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

const uid = () => Math.random().toString(36).slice(2, 10)

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** "Ask Fahd AI" floating chat. Answers from data.ts via lib/chatEngine (LLM-ready). */
export default function AskAIChat({ open, onOpenChange }: Props) {
  const reduced = useReducedMotion()
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet', role: 'assistant', text: chatFAQ.greeting },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const responder = useRef(getResponder())

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [messages, typing, reduced])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false)
        launcherRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const ask = async (text: string) => {
    const q = text.trim()
    if (!q || typing) return
    const userMsg: ChatMessage = { id: uid(), role: 'user', text: q }
    const history = [...messages, userMsg]
    setMessages(history)
    setInput('')
    setTyping(true)
    const started = performance.now()
    const reply = await responder.current(q, history)
    // short natural typing delay for the local engine
    const minDelay = reduced ? 0 : 650
    const wait = Math.max(0, minDelay - (performance.now() - started))
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: uid(), role: 'assistant', text: reply.text }])
      setTyping(false)
    }, wait)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void ask(input)
  }

  const userHasAsked = messages.some((m) => m.role === 'user')

  return (
    <div className="no-print fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3 md:bottom-8 md:right-8" data-print-hide>
      <AnimatePresence>
        {open && (
          <motion.div
            id="ask-ai-panel"
            role="dialog"
            aria-label={chatFAQ.title}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(560px,calc(100dvh-7rem))] [@media(max-height:480px)]:h-[calc(100dvh-2.5rem)] w-[min(380px,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line-strong bg-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <header className="flex items-center gap-3 border-b border-line px-5 py-4 [@media(max-height:480px)]:py-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-grad text-white">
                <Sparkles className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold leading-tight text-heading">{chatFAQ.title}</p>
                <p className="text-xs text-muted">{chatFAQ.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false)
                  launcherRef.current?.focus()
                }}
                aria-label="Close chat"
                className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-card-hover hover:text-heading"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </header>

            <div
              ref={listRef}
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 [@media(max-height:480px)]:py-3"
              aria-live="polite"
              aria-relevant="additions"
              data-lenis-prevent
            >
              {messages.map((m) => (
                <div key={m.id} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                  <p
                    className={cn(
                      'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                      m.role === 'user'
                        ? 'rounded-br-md bg-[var(--brand-3)] text-white'
                        : 'rounded-bl-md border border-line bg-card-hover text-body',
                    )}
                  >
                    <span className="sr-only">{m.role === 'user' ? 'You: ' : `${chatFAQ.title}: `}</span>
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <span className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-card-hover px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-typing rounded-full bg-[var(--muted)]"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                </div>
              )}
            </div>

            {!userHasAsked && (
              <div className="no-scrollbar flex flex-wrap gap-2 px-4 pb-3 [@media(max-height:480px)]:flex-nowrap [@media(max-height:480px)]:overflow-x-auto">
                {chatFAQ.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void ask(s)}
                    className="shrink-0 rounded-full border border-line px-3 py-2 text-xs text-body transition-colors hover:bg-card-hover hover:text-heading"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3 [@media(max-height:480px)]:p-2">
              <label htmlFor="ask-ai-input" className="sr-only">
                {chatFAQ.placeholder}
              </label>
              <input
                id="ask-ai-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chatFAQ.placeholder}
                autoComplete="off"
                maxLength={300}
                className="h-11 min-w-0 flex-1 rounded-full border border-input bg-bg px-4 text-base sm:text-sm text-heading placeholder:text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-grad text-white transition-opacity disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-controls="ask-ai-panel"
        className={cn(
          open && '[@media(max-height:480px)]:hidden',
          'group inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full bg-grad sm:w-auto sm:pl-4 sm:pr-5 font-medium text-white shadow-[0_16px_40px_-12px_rgba(53,98,233,0.7)] transition-transform hover:-translate-y-0.5',
        )}
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Sparkles className="h-5 w-5" aria-hidden />}
        <span className="sr-only text-sm sm:not-sr-only">{chatFAQ.launcherLabel}</span>
      </button>
    </div>
  )
}
