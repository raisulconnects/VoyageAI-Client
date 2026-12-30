export function ChatBubble({ role, children }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 leading-relaxed ${isUser ? "rounded-br-sm bg-strong text-white dark:bg-coral" : "rounded-bl-sm bg-lagoon-tint text-ink"}`}>
        {children}
      </p>
    </div>
  );
}

export function TypingDots() {
  return (
    <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-lagoon-tint px-5 py-5" role="status" aria-label="Writing a reply">
      {[0, 0.15, 0.3].map((delay) => <span key={delay} className="size-2 animate-bounce rounded-full bg-lagoon dark:bg-white" style={{ animationDelay: `${delay}s` }} />)}
    </div>
  );
}
