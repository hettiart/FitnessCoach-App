export interface AppState {
  sessionId: string
  totalMessages: number
  goal: string | null
}

const KEY = "fitness-coach-state"

function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function loadState(): AppState {
  if (typeof window === "undefined") {
    return { sessionId: generateSessionId(), totalMessages: 0, goal: null }
  }
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { sessionId: generateSessionId(), totalMessages: 0, goal: null }
    return JSON.parse(raw) as AppState
  } catch {
    return { sessionId: generateSessionId(), totalMessages: 0, goal: null }
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function incrementMessages(state: AppState): AppState {
  const next = { ...state, totalMessages: state.totalMessages + 1 }
  saveState(next)
  return next
}
