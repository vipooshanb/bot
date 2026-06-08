"use client";

import { useMemo, useState } from "react";
import { CHATBOT_FAQS } from "@/data/chatbotFaqs";
import {
  BackIcon,
  ChatLineIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CloseIcon,
  HelpCircleIcon,
  SearchIcon,
} from "./icons";

type FAQPanelProps = {
  onBack: () => void;
  onAskQuestion: (question: string) => void;
};

export default function FAQPanel({ onBack, onAskQuestion }: FAQPanelProps) {
  const [faqSearch, setFaqSearch] = useState("");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const query = faqSearch.toLowerCase().trim();
    if (!query) return CHATBOT_FAQS;

    return CHATBOT_FAQS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.keywords?.some((keyword) => keyword.toLowerCase().includes(query))
    );
  }, [faqSearch]);

  return (
    <div className="flex h-full flex-col bg-[#EEF2F7]">
      <div className="shrink-0 px-4 pb-3 pt-2">
        <div className="mb-3 flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-black/6 focus:outline-none focus:ring-2 focus:ring-blue-300"
            aria-label="Back to chat"
          >
            <BackIcon className="h-4 w-4" />
          </button>
          <h2 className="text-base font-bold text-gray-900">FAQs</h2>
        </div>

        <div className="glass flex items-center gap-2 px-3 py-2">
          <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
          <input
            type="search"
            placeholder="Search FAQs..."
            value={faqSearch}
            onChange={(event) => setFaqSearch(event.target.value)}
            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            aria-label="Search FAQs"
          />
          {faqSearch ? (
            <button
              type="button"
              onClick={() => setFaqSearch("")}
              className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
              aria-label="Clear search"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto px-3 pb-4 no-scrollbar">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isOpen = expandedFaqId === faq.id;
            const answerId = `faq-answer-${faq.id}`;

            return (
              <div key={faq.id} className="glass overflow-hidden rounded-xl">
                <button
                  type="button"
                  onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-gray-800 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-300"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span className="line-clamp-2">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUpIcon className="h-4 w-4 shrink-0 text-gray-400" />
                  ) : (
                    <ChevronDownIcon className="h-4 w-4 shrink-0 text-gray-400" />
                  )}
                </button>
                <div
                  id={answerId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-72 border-t border-white/20" : "max-h-0"
                  }`}
                >
                  <div className="px-3 pb-3 pt-2.5 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    <p>{faq.answer}</p>
                    <button
                      type="button"
                      onClick={() => onAskQuestion(faq.question)}
                      className="mt-2 flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                      <ChatLineIcon className="h-3.5 w-3.5" />
                      Ask in chat
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <HelpCircleIcon className="mb-2 h-8 w-8 text-gray-300" />
            <p className="text-sm font-semibold text-gray-400">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}
