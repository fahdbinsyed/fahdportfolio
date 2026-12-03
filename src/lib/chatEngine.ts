import { chatFAQ, projects, skills, type ChatIntent } from '@/data/data'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
}

export interface ChatReply {
  text: string
  intent: string | null
}

/**
 * A responder turns the user's message (plus history) into a reply.
 * Swap `localResponder` for `remoteResponder` (or your own) to plug in an LLM.
 */
export type ChatResponder = (message: string, history: ChatMessage[]) => Promise<ChatReply>

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}#+.\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

function scoreIntent(text: string, words: Set<string>, intent: ChatIntent): number {
  let score = 0
  for (const kw of intent.keywords) {
    const k = normalize(kw)
    if (!k) continue
    if (k.includes(' ')) {
      if (text.includes(k)) score += 2
    } else if (words.has(k)) {
      score += 1.5
    } else if (k.length > 3 && [...words].some((w) => w.startsWith(k) || k.startsWith(w) && w.length > 3)) {
      score += 0.75
    }
  }
  return score
}

/** "Do you know Django?" → answer from the skills table */
function answerSpecificSkill(text: string): ChatReply | null {
  for (const cat of skills) {
    for (const sk of cat.skills) {
      const names = sk.name.split('/').map((n) => normalize(n))
      if (names.some((n) => n.length > 1 && new RegExp(`(^|\\s)${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(text))) {
        const level = sk.value >= 85 ? 'expert-level' : sk.value >= 75 ? 'strong' : sk.value >= 65 ? 'solid working' : 'working'
        return {
          intent: 'skill-detail',
          text: `Yes — ${sk.name} is part of the ${cat.title} toolkit, at ${level === 'expert-level' ? 'an expert' : `a ${level}`} level (${sk.value}%).`,
        }
      }
    }
    for (const name of cat.also ?? []) {
      const names = name.split(/[/&]/).map((n) => normalize(n))
      if (names.some((n) => n.length > 1 && ` ${text} `.includes(` ${n} `))) {
        return { intent: 'skill-detail', text: `Yes — ${name} is part of the ${cat.title} toolkit.` }
      }
    }
  }
  return null
}

/** "Tell me about GrapheneUI" → that project's details */
function answerSpecificProject(text: string): ChatReply | null {
  const p = projects.find((pr) => {
    const t = normalize(pr.title)
    const first = t.split(' ')[0] ?? t
    return text.includes(t) || (first.length > 4 && text.includes(first)) || (pr.subtitle ? text.includes(pr.subtitle) : false)
  })
  if (!p) return null
  return {
    intent: 'project-detail',
    text: `${p.title}${p.status ? ` (${p.status})` : ''} — ${p.description} Built with ${p.tags.join(', ')}.`,
  }
}

export function getLocalReply(message: string): ChatReply {
  const text = normalize(message)
  if (!text) return { text: chatFAQ.fallback, intent: null }
  const words = new Set(text.split(' '))

  const project = answerSpecificProject(text)
  if (project) return project

  let best: ChatIntent | null = null
  let bestScore = 0
  for (const intent of chatFAQ.intents) {
    const s = scoreIntent(text, words, intent)
    if (s > bestScore) {
      best = intent
      bestScore = s
    }
  }

  // A named technology beats a generic "skills" match ("do you know react?")
  const specific = answerSpecificSkill(text)
  if (specific && (!best || best.id === 'skills' || bestScore < 2)) return specific

  if (best && bestScore >= 1) return { text: best.answer, intent: best.id }
  return { text: chatFAQ.fallback, intent: null }
}

/** Local keyword/intent engine — answers only from data.ts */
export const localResponder: ChatResponder = async (message) => getLocalReply(message)

/**
 * Remote responder for an LLM backend. Expects your endpoint to accept
 * { message, history } and return { reply: string }. Falls back to the local engine on error.
 */
export const remoteResponder =
  (url: string): ChatResponder =>
  async (message, history) => {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: history.map(({ role, text }) => ({ role, content: text })),
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as { reply?: string }
      if (!data.reply) throw new Error('Empty reply')
      return { text: data.reply, intent: 'llm' }
    } catch {
      return getLocalReply(message)
    }
  }

export function getResponder(): ChatResponder {
  return chatFAQ.apiUrl ? remoteResponder(chatFAQ.apiUrl) : localResponder
}
