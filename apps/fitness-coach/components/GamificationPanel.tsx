import { getLevel, getNextLevel, getLevelProgress } from "@/lib/levels"

interface Props {
  totalMessages: number
  goal: string | null
}

export default function GamificationPanel({ totalMessages, goal }: Props) {
  const current = getLevel(totalMessages)
  const next = getNextLevel(current)
  const progress = getLevelProgress(totalMessages, current, next)
  const toNext = next ? next.min - totalMessages : 0

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-6">
      {/* Level card */}
      <div className="border border-zinc-800 bg-zinc-900 p-5">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Level {current.level}
        </div>
        <div className="text-2xl font-black uppercase tracking-tight text-white">
          {current.name}
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-widest text-zinc-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-800">
            <div
              className="h-full bg-[#a3fb4e] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {next && (
          <div className="mt-3 text-[11px] text-zinc-500">
            <span className="text-zinc-300">{toNext}</span> message{toNext !== 1 ? "s" : ""} to next level
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="border border-zinc-800 bg-zinc-900 p-5">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Total Messages
        </div>
        <div className="text-4xl font-black text-white">{totalMessages}</div>
      </div>

      {/* Next level */}
      {next && (
        <div className="border border-zinc-800 bg-zinc-900 p-5">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
            Next Level
          </div>
          <div className="text-lg font-black uppercase tracking-tight text-zinc-400">
            {next.name}
          </div>
        </div>
      )}

      {/* Goal */}
      {goal && (
        <div className="border border-[#a3fb4e]/20 bg-[#a3fb4e]/5 p-5">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a3fb4e]/60">
            Active Goal
          </div>
          <div className="text-sm font-bold uppercase tracking-wide text-[#a3fb4e]">
            {goal}
          </div>
        </div>
      )}

      {/* Level legend */}
      <div className="mt-auto border border-zinc-800 bg-zinc-900 p-5">
        <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          Tier Path
        </div>
        <div className="space-y-1.5">
          {[1,2,3,4,5,6,7,8,9,10].map((lvl) => {
            const l = { level: lvl, name: ["Couch Potato","First Step","Gym Rookie","Regular","Fitness Enthusiast","Weekend Warrior","Athlete","Beast Mode","Elite","Legend"][lvl-1], min: (lvl-1)*5 }
            const isActive = lvl === current.level
            const isPast = lvl < current.level
            return (
              <div
                key={lvl}
                className={`flex items-center gap-2 text-[11px] ${
                  isActive ? "text-[#a3fb4e] font-bold" : isPast ? "text-zinc-500" : "text-zinc-700"
                }`}
              >
                <span className={`inline-block h-1 w-1 rounded-full ${isActive ? "bg-[#a3fb4e]" : isPast ? "bg-zinc-600" : "bg-zinc-800"}`} />
                <span>{l.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
