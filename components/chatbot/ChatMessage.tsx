"use client";

import type { ChatMessage as ChatMessageType } from "@/types/chatbot";
import AssistantAvatar from "./AssistantAvatar";

type ChatMessageProps = {
  message: ChatMessageType;
  children?: React.ReactNode;
};

function getMessageAvatarLabel(message: ChatMessageType) {
  if (message.role !== "user") {
    return "AI";
  }

  if (!message.authorName?.trim()) {
    return "U";
  }

  const firstName = message.authorName.trim().split(/\s+/)[0];
  return firstName.charAt(0).toUpperCase() || "U";
}

export default function ChatMessage({ message, children }: ChatMessageProps) {
  const isUser = message.role === "user";
  const avatarLabel = getMessageAvatarLabel(message);

  const bubbleClasses = isUser
    ? "rounded-br-none bg-slate-100 border border-slate-200 text-slate-900 shadow-sm"
    : "rounded-bl-none bg-white border border-slate-200 text-slate-900 shadow-sm";

  return (
    <div
      className={`flex animate-[fadeInUp_0.22s_ease-out] items-start gap-2 ${
        isUser ? "flex-row-reverse justify-start" : "justify-start"
      }`}
    >
      {isUser ? (
        <div className="flex h-6 w-6 shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-[9px] font-bold text-white shadow-md">
          {avatarLabel}
        </div>
      ) : (
        <AssistantAvatar size="sm" />
      )}
      <div
        className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-5 sm:max-w-xs sm:text-sm sm:leading-6 ${bubbleClasses}`}
      >
        <p className="whitespace-pre-line break-words">{message.content}</p>
        {children ? <div className="mt-2">{children}</div> : null}
      </div>
    </div>
  );
}
