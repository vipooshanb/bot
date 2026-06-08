export type ChatRole = "user" | "assistant";

export type ChatAction = "demo-form" | "contact-buttons";

export type ChatTab = "chat" | "faq";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  action?: ChatAction;
  authorName?: string;
}

export interface DemoRequestData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface ContactRequestData {
  name?: string;
  email: string;
  message: string;
  phone?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  keywords?: string[];
}

export interface BotResponse {
  content: string;
  action?: ChatAction;
  isFallback?: boolean;
}

export interface HomeAction {
  label: string;
  message?: string;
  tab?: ChatTab;
}
