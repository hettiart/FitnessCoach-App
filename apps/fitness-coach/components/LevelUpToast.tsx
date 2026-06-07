"use client"

import { useEffect } from "react"

interface Props {
  levelName: string
  levelNumber: number
  onDone: () => void
}

export default function LevelUpToast({ levelName, levelNumber, onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-slide-up border border-[#a3fb4e] bg-black px-6 py-5 shadow-[0_0_40px_rgba(163,251,78,0.15)]">
      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a3fb4e]">
        Level Up!
      </div>
      <div className="mt-1 text-xl font-black uppercase tracking-tight text-white">
        Level {levelNumber} — {levelName}
      </div>
      <div className="mt-1 text-xs text-zinc-400">Keep pushing. Your coach is impressed.</div>
    </div>
  )
}
