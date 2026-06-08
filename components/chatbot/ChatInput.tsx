"use client";

import { FormEvent, RefObject } from "react";
import { SendIcon } from "./icons";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
};

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  inputRef,
}: ChatInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="glass flex items-center gap-2 px-3 py-2 transition-all focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ask about Amerck Care..."
          className="flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
          aria-label="Type your message"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={!canSend}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Send message"
        >
          <SendIcon className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
