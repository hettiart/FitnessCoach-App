"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import ChatPanel, { Message } from "@/components/ChatPanel"
import GamificationPanel from "@/components/GamificationPanel"
import GoalSelector from "@/components/GoalSelector"
import LevelUpToast from "@/components/LevelUpToast"
import { getLevel } from "@/lib/levels"
import { AppState, incrementMessages, loadState, saveState } from "@/lib/storage"

interface Toast {
  levelName: string
  levelNumber: number
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>({
    sessionId: "",
    totalMessages: 0,
    goal: null,
  })
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const prevLevelRef = useRef(1)

  useEffect(() => {
    const state = loadState()
    setAppState(state)
    prevLevelRef.current = getLevel(state.totalMessages).level
  }, [])

  const handleGoalSelect = useCallback(
    (goal: string) => {
      const next = { ...appState, goal }
      setAppState(next)
      saveState(next)
    },
    [appState]
  )

  const handleSend = useCallback(
    async (text: string) => {
      if (!appState.goal) return

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
      }
      setMessages((prev) => [...prev, userMsg])
      setLoading(true)

      const nextState = incrementMessages(appState)
      setAppState(nextState)

      const newLevel = getLevel(nextState.totalMessages)
      if (newLevel.level > prevLevelRef.current) {
        setToast({ levelName: newLevel.name, levelNumber: newLevel.level })
      }
      prevLevelRef.current = newLevel.level

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            sessionId: nextState.sessionId,
            goal: nextState.goal,
          }),
        })

        const data = await res.json()
        const coachMsg: Message = {
          id: `c-${Date.now()}`,
          role: "coach",
          content: data.response ?? "Sorry, I couldn't get a response. Try again.",
        }
        setMessages((prev) => [...prev, coachMsg])
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "coach",
            content: "Connection error — check your internet and try again.",
          },
        ])
      } finally {
        setLoading(false)
      }
    },
    [appState]
  )

  const GOAL_EMOJI: Record<string, string> = {
    "Weight Loss": "🔥",
    "Muscle Gain": "💪",
    Endurance: "⚡",
    "General Health": "🌱",
  }

  return (
    <div className="flex h-full flex-col">
      {!appState.goal && <GoalSelector onSelect={handleGoalSelect} />}

      <header className="flex shrink-0 items-center justify-between border-b border-zinc-800 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="text-[#a3fb4e]">⚡</span>
          <span className="text-sm font-black uppercase tracking-[0.2em] text-white">
            Fitness Coach
          </span>
        </div>
        {appState.goal && (
          <button
            onClick={() => {
              const next = { ...appState, goal: null }
              setAppState(next)
              saveState(next)
            }}
            className="flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-white"
          >
            <span>{GOAL_EMOJI[appState.goal] ?? ""}</span>
            <span className="uppercase tracking-widest">{appState.goal}</span>
            <span className="text-zinc-600">▼</span>
          </button>
        )}
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="flex w-[70%] flex-col border-r border-zinc-800">
          <ChatPanel messages={messages} loading={loading} onSend={handleSend} />
        </div>
        <div className="w-[30%]">
          <GamificationPanel
            totalMessages={appState.totalMessages}
            goal={appState.goal}
          />
        </div>
      </div>

      {toast && (
        <LevelUpToast
          levelName={toast.levelName}
          levelNumber={toast.levelNumber}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  )
}
