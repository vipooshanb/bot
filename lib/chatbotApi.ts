import { getMockBotResponse } from "@/lib/getMockBotResponse";
import type { BotResponse, ContactRequestData, DemoRequestData } from "@/types/chatbot";

const MOCK_DELAY_MS = 650;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Sends a chat message to the assistant.
 * Later: POST /api/chat
 */
export async function sendChatMessage(message: string): Promise<BotResponse> {
  const trimmed = message.trim();
  if (!trimmed) {
    throw new Error("Message cannot be empty.");
  }

  // Placeholder for future API integration:
  // const response = await fetch("/api/chat", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ message: trimmed }),
  // });
  // if (!response.ok) throw new Error("Chat request failed");
  // return response.json();

  await delay(MOCK_DELAY_MS);
  return getMockBotResponse(trimmed);
}

/**
 * Submits a demo request.
 * Later: POST /api/demo-request
 */
export async function submitDemoRequest(data: DemoRequestData): Promise<{ success: boolean }> {
  // Placeholder for future API integration:
  // const response = await fetch("/api/demo-request", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });
  // if (!response.ok) throw new Error("Demo request failed");
  // return response.json();

  await delay(800);
  void data;
  return { success: true };
}

/**
 * Sends a general contact request.
 * Later: POST /api/contact
 */
export async function sendContactRequest(
  data: ContactRequestData
): Promise<{ success: boolean }> {
  // Placeholder for future API integration:
  // const response = await fetch("/api/contact", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });
  // if (!response.ok) throw new Error("Contact request failed");
  // return response.json();

  await delay(600);
  void data;
  return { success: true };
}
