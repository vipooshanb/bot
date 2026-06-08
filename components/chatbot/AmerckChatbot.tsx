"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CHAT_ERROR_MESSAGE } from "@/data/chatbotResponses";
import { sendChatMessage } from "@/lib/chatbotApi";
import { AMERCK_LOGO_SRC } from "@/lib/constants";
import type { ChatAction, ChatMessage, ChatTab, HomeAction } from "@/types/chatbot";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatWindow from "./ChatWindow";
import { ChatBubbleFilledIcon, QuestionCircleIcon } from "./icons";

export default function AmerckChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ChatTab>("chat");
  const [hasChat, setHasChat] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;

    const frame = window.requestAnimationFrame(() => {
      if (activeTab === "chat") {
        inputRef.current?.focus();
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setActiveTab("chat");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const addAssistantMessage = useCallback((content: string, action?: ChatAction) => {
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content,
        action,
        createdAt: new Date().toISOString(),
      },
    ]);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      setHasChat(true);
      setInput("");
      setActiveTab("chat");

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "user",
          content: trimmed,
          authorName: "U",
          createdAt: new Date().toISOString(),
        },
      ]);

      setIsTyping(true);

      try {
        const response = await sendChatMessage(trimmed);
        addAssistantMessage(response.content, response.action);
      } catch {
        addAssistantMessage(CHAT_ERROR_MESSAGE);
      } finally {
        setIsTyping(false);
      }
    },
    [addAssistantMessage, isTyping]
  );

  const handleClose = () => {
    setIsOpen(false);
    setActiveTab("chat");
  };

  const handleHomeAction = (action: HomeAction) => {
    if (action.tab) {
      setActiveTab(action.tab);
      return;
    }

    if (action.message) {
      void sendMessage(action.message);
    }
  };

  const handleBackToHome = () => {
    setHasChat(false);
    setMessages([]);
    setActiveTab("chat");
  };

  const handleFaqAsk = (question: string) => {
    setActiveTab("chat");
    void sendMessage(question);
  };

  return (
    <div className="fixed bottom-3 right-3 z-50 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6">
      <div
        ref={dialogRef}
        id="amerck-chatbot-dialog"
        role="dialog"
        aria-modal={isOpen}
        aria-label="Amerck Care AI Assistant"
        aria-hidden={!isOpen}
        className={`mb-3 overflow-hidden border border-slate-200/80 bg-white/95 shadow-[0_24px_64px_rgba(0,0,0,0.14)] transition-all duration-300 ease-out sm:mb-4 ${
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-5 scale-95 opacity-0"
        } max-sm:fixed max-sm:inset-0 max-sm:m-0 max-sm:h-[100dvh] max-sm:rounded-none max-sm:border-0 max-sm:shadow-none sm:h-[600px] sm:w-[360px] sm:rounded-[24px] md:h-[700px] md:w-[400px] md:rounded-[28px]`}
      >
        <div className="flex h-full flex-col">
          <ChatHeader onClose={handleClose} />

          <ChatWindow
            activeTab={activeTab}
            hasChat={hasChat}
            messages={messages}
            isTyping={isTyping}
            bottomRef={bottomRef}
            onHomeAction={handleHomeAction}
            onBackToHome={handleBackToHome}
            onFaqBack={() => setActiveTab("chat")}
            onFaqAsk={handleFaqAsk}
            onDemoSuccess={addAssistantMessage}
          />

          <div className="shrink-0 space-y-2 border-t border-slate-100 bg-white/80 px-3.5 pb-3.5 pt-2 backdrop-blur-sm">
            {activeTab === "chat" ? (
              <ChatInput
                value={input}
                onChange={setInput}
                onSubmit={() => void sendMessage(input)}
                disabled={isTyping}
                inputRef={inputRef}
              />
            ) : null}

            <div className="glass flex items-center gap-1 rounded-xl p-1" role="tablist" aria-label="Chat sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "chat"}
                onClick={() => setActiveTab("chat")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                  activeTab === "chat"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <ChatBubbleFilledIcon className="h-4 w-4" />
                Chat
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "faq"}
                onClick={() => setActiveTab("faq")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                  activeTab === "faq"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <QuestionCircleIcon className="h-4 w-4" />
                FAQ
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className={`relative h-14 w-14 overflow-hidden rounded-full shadow-[0_8px_28px_rgba(37,99,235,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300 sm:h-14 sm:w-14 md:h-16 md:w-16 ${
          isOpen ? "max-sm:hidden" : ""
        }`}
        aria-label={isOpen ? "Close Amerck Care assistant" : "Open Amerck Care assistant"}
        aria-expanded={isOpen}
        aria-controls="amerck-chatbot-dialog"
      >
        <img
          src={AMERCK_LOGO_SRC}
          alt=""
          className="h-full w-full object-cover"
        />
        {!isOpen ? (
          <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-white bg-emerald-400" />
        ) : null}
      </button>
    </div>
  );
}
