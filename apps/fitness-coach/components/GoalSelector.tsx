"use client"

const GOALS = [
  { id: "Weight Loss", emoji: "🔥", label: "Weight Loss" },
  { id: "Muscle Gain", emoji: "💪", label: "Muscle Gain" },
  { id: "Endurance", emoji: "⚡", label: "Endurance" },
  { id: "General Health", emoji: "🌱", label: "General Health" },
]

interface Props {
  onSelect: (goal: string) => void
}

export default function GoalSelector({ onSelect }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="w-full max-w-md px-6">
        <div className="mb-10 text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#a3fb4e]">
            Coach Fit
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tight text-white">
            What&apos;s your goal?
          </h1>
          <p className="mt-3 text-sm text-zinc-400">
            Your coach will personalise every session around this.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {GOALS.map((g) => (
            <button
              key={g.id}
              onClick={() => onSelect(g.id)}
              className="group relative flex flex-col items-start gap-2 border border-zinc-800 bg-zinc-900 p-5 text-left transition-all duration-150 hover:border-[#a3fb4e] hover:bg-zinc-800 active:scale-[0.98]"
            >
              <span className="text-2xl">{g.emoji}</span>
              <span className="text-sm font-bold uppercase tracking-wide text-white">
                {g.label}
              </span>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#a3fb4e] transition-all duration-200 group-hover:w-full" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
