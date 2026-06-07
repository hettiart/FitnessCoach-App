export interface Level {
  level: number
  name: string
  min: number
}

export const LEVELS: Level[] = [
  { level: 1, name: "Couch Potato", min: 0 },
  { level: 2, name: "First Step", min: 5 },
  { level: 3, name: "Gym Rookie", min: 10 },
  { level: 4, name: "Regular", min: 15 },
  { level: 5, name: "Fitness Enthusiast", min: 20 },
  { level: 6, name: "Weekend Warrior", min: 25 },
  { level: 7, name: "Athlete", min: 30 },
  { level: 8, name: "Beast Mode", min: 35 },
  { level: 9, name: "Elite", min: 40 },
  { level: 10, name: "Legend", min: 45 },
]

export function getLevel(totalMessages: number): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalMessages >= LEVELS[i].min) return LEVELS[i]
  }
  return LEVELS[0]
}

export function getNextLevel(current: Level): Level | null {
  const idx = LEVELS.findIndex((l) => l.level === current.level)
  return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null
}

export function getLevelProgress(totalMessages: number, current: Level, next: Level | null): number {
  if (!next) return 100
  const range = next.min - current.min
  const done = totalMessages - current.min
  return Math.min(100, Math.round((done / range) * 100))
}
