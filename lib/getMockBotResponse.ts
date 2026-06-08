import {
  CONTACT_PROMPT,
  DEFAULT_INTRO,
  DEMO_PROMPT,
  FALLBACK_RESPONSE,
  GREETING_CLOSING,
  PRODUCT_OVERVIEW,
} from "@/data/chatbotResponses";
import type { BotResponse } from "@/types/chatbot";

export function getMockBotResponse(message: string): BotResponse {
  const normalized = message.toLowerCase().trim();

  if (/(thank you|thanks|bye|goodbye)/i.test(normalized)) {
    return { content: GREETING_CLOSING };
  }

  if (/(demo|request demo|pricing|trial)/i.test(normalized)) {
    return {
      content: DEMO_PROMPT,
      action: "demo-form",
    };
  }

  if (/(contact|call|phone|whatsapp|email|support)/i.test(normalized)) {
    return {
      content: CONTACT_PROMPT,
      action: "contact-buttons",
    };
  }

  if (
    /(amerck care|what is|product|features|emr|clinic|hospital|laborator|pharmac|healthcare)/i.test(
      normalized
    )
  ) {
    return { content: PRODUCT_OVERVIEW };
  }

  if (/(help|hi|hello|hey)/i.test(normalized)) {
    return { content: DEFAULT_INTRO };
  }

  return {
    content: FALLBACK_RESPONSE,
    isFallback: true,
  };
}
