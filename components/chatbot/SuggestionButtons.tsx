"use client";

import { QUICK_SUGGESTIONS } from "@/data/chatbotSuggestions";

type SuggestionButtonsProps = {
  onSelect: (message: string) => void;
};

export default function SuggestionButtons({ onSelect }: SuggestionButtonsProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      {QUICK_SUGGESTIONS.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          onClick={() => onSelect(suggestion)}
          className="glass glass-hover w-full touch-target rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-gray-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 sm:rounded-xl sm:text-sm"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
