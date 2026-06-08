import type { FAQItem } from "@/types/chatbot";

export const CHATBOT_FAQS: FAQItem[] = [
  {
    id: "what-is-amerck-care",
    question: "What is Amerck Care?",
    answer:
      "Amerck Care is a comprehensive healthcare technology platform designed to digitalize workflows across clinics, hospitals, laboratories, and pharmacies with integrated EMR and software solutions.",
    category: "Product",
    keywords: ["product", "platform", "overview"],
  },
  {
    id: "request-demo",
    question: "How can I request a live demo?",
    answer:
      "Type 'Request a Demo' in the chat or click the 'Request a Demo' card on the home screen. We'll show a quick form directly in the conversation.",
    category: "Demo",
    keywords: ["demo", "trial", "pricing"],
  },
  {
    id: "features",
    question: "What features are included?",
    answer:
      "Amerck Care includes EMR, automated scheduling, lab order management, e-prescriptions, pharmacy inventory tracking, and billing software.",
    category: "Product",
    keywords: ["features", "emr", "scheduling"],
  },
  {
    id: "data-security",
    question: "Is my patient data secure?",
    answer:
      "Amerck Care is designed with secure access and healthcare data protection in mind. It supports role-based access and privacy-focused workflows to help teams manage patient information responsibly.",
    category: "Security",
    keywords: ["security", "privacy", "data"],
  },
  {
    id: "contact-support",
    question: "How do I contact customer support?",
    answer:
      "Support is available via Phone (+94 11 2555915), WhatsApp, or Email (info@amerck.care). Type 'contact support' in the chat for direct buttons.",
    category: "Support",
    keywords: ["contact", "support", "help"],
  },
];
