interface Props {
  role: "user" | "coach"
  content: string
}

export default function MessageBubble({ role, content }: Props) {
  const isUser = role === "user"
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-[#a3fb4e] text-black font-medium"
            : "border border-zinc-800 bg-zinc-900 text-zinc-100"
        }`}
      >
        {!isUser && (
          <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#a3fb4e]">
            Coach Fit
          </div>
        )}
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  )
}
