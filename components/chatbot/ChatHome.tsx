"use client";

import { HOME_ACTIONS } from "@/data/chatbotSuggestions";
import { HEALTHCARE_DISCLAIMER } from "@/lib/constants";
import type { HomeAction } from "@/types/chatbot";
import AssistantAvatar from "./AssistantAvatar";

type ChatHomeProps = {
  onAction: (action: HomeAction) => void;
};

export default function ChatHome({ onAction }: ChatHomeProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 pb-4 pt-4 sm:gap-4 sm:px-5 sm:pt-5">
      <div className="relative mb-1">
        <AssistantAvatar
          alt="Amerck Care"
          className="h-16 w-16 shadow-[0_10px_30px_rgba(37,99,235,0.32)] sm:h-20 sm:w-20 md:h-24 md:w-24"
        />
        <span className="absolute bottom-1 right-1 h-3 w-3 animate-pulse rounded-full border-2 border-[#EEF2F7] bg-emerald-400" />
      </div>

      <div className="space-y-1.5 text-center">
        <h1 className="text-lg font-bold leading-snug text-gray-900 sm:text-xl">
          Hello, I&apos;m Amerck Care AI
        </h1>
        <p className="max-w-sm text-xs leading-relaxed text-gray-500 sm:text-sm">
          Your smart healthcare assistant. Ask me about features, request a demo, or contact
          support.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        {HOME_ACTIONS.map((action, idx) => (
          <button
            key={action.label}
            type="button"
            onClick={() => onAction(action)}
            className={`glass glass-hover touch-target w-full rounded-lg px-4 py-2.5 text-left text-xs font-semibold text-gray-800 transition-all duration-200 active:scale-[0.985] sm:rounded-xl sm:text-sm ${
              idx === 0 ? "border-2 border-blue-400/50 bg-blue-400/15" : ""
            }`}
          >
            {action.label}
          </button>
        ))}
      </div>

      <p className="mt-1 max-w-sm text-center text-[10px] leading-relaxed text-slate-500 sm:text-xs">
        {HEALTHCARE_DISCLAIMER}
      </p>
    </div>
  );
}
