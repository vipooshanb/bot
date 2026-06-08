"use client";

import { RefObject } from "react";
import type { ChatMessage as ChatMessageType, ChatTab, HomeAction } from "@/types/chatbot";
import ChatHome from "./ChatHome";
import ChatMessage from "./ChatMessage";
import ContactButtons from "./ContactButtons";
import DemoRequestForm from "./DemoRequestForm";
import FAQPanel from "./FAQPanel";
import TypingIndicator from "./TypingIndicator";
import { BackIcon } from "./icons";

type ChatWindowProps = {
  activeTab: ChatTab;
  hasChat: boolean;
  messages: ChatMessageType[];
  isTyping: boolean;
  bottomRef: RefObject<HTMLDivElement | null>;
  onHomeAction: (action: HomeAction) => void;
  onBackToHome: () => void;
  onFaqBack: () => void;
  onFaqAsk: (question: string) => void;
  onDemoSuccess: (message: string) => void;
};

export default function ChatWindow({
  activeTab,
  hasChat,
  messages,
  isTyping,
  bottomRef,
  onHomeAction,
  onBackToHome,
  onFaqBack,
  onFaqAsk,
  onDemoSuccess,
}: ChatWindowProps) {
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <div
        className={`absolute inset-0 overflow-y-auto no-scrollbar transition-opacity duration-200 ${
          activeTab === "chat" && !hasChat
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <ChatHome onAction={onHomeAction} />
      </div>

      <div
        className={`absolute inset-0 overflow-y-auto no-scrollbar px-3 pb-3 pt-2 transition-opacity duration-200 ${
          activeTab === "chat" && hasChat
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={onBackToHome}
          className="mb-2 flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <BackIcon className="h-3.5 w-3.5" />
          Back to home
        </button>

        <div className="space-y-3">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg}>
              {msg.action === "demo-form" ? (
                <DemoRequestForm onSuccess={onDemoSuccess} />
              ) : null}
              {msg.action === "contact-buttons" ? <ContactButtons /> : null}
            </ChatMessage>
          ))}

          {isTyping ? <TypingIndicator /> : null}
        </div>

        <div ref={bottomRef} className="h-1" />
      </div>

      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          activeTab === "faq" ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <FAQPanel onBack={onFaqBack} onAskQuestion={onFaqAsk} />
      </div>
    </div>
  );
}
