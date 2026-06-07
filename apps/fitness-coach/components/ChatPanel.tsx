"use client"

import { useEffect, useRef, useState } from "react"
import MessageBubble from "./MessageBubble"

export interface Message {
  id: string
  role: "user" | "coach"
  content: string
}

interface Props {
  messages: Message[]
  loading: boolean
  onSend: (text: string) => void
}

export default function ChatPanel({ messages, loading, onSend }: Props) {
  const [input, setInput] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return
    setInput("")
    onSend(text)
  }

  return (
    <div className="flex h-full flex-col">
      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <p className="text-xs uppercase tracking-widest text-zinc-600">
              Send a message to start
            </p>
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} content={m.content} />
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="border border-zinc-800 bg-zinc-900 px-4 py-3">
              <div className="flex gap-1">
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#a3fb4e] [animation-delay:0ms]" />
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#a3fb4e] [animation-delay:150ms]" />
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#a3fb4e] [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-0 border-t border-zinc-800 bg-zinc-950"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message…"
          disabled={loading}
          className="flex-1 bg-transparent px-6 py-4 text-sm text-white placeholder-zinc-600 outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#a3fb4e] transition-opacity hover:opacity-70 disabled:opacity-20"
        >
          Send →
        </button>
      </form>
    </div>
  )
}
