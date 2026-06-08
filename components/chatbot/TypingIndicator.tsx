import AssistantAvatar from "./AssistantAvatar";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2" aria-live="polite" aria-label="Assistant is typing">
      <AssistantAvatar size="sm" className="border border-slate-200" />
      <div className="glass rounded-lg rounded-tl-none px-3 py-2 sm:rounded-2xl">
        <div className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.2s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.1s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600" />
        </div>
      </div>
    </div>
  );
}
