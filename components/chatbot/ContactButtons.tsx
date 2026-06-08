"use client";

import { SUPPORT_EMAIL, SUPPORT_PHONE, WHATSAPP_URL } from "@/lib/constants";

const contacts = [
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    className: "bg-emerald-600 text-white hover:bg-emerald-700",
    external: true,
  },
  {
    label: "Call Now",
    href: `tel:${SUPPORT_PHONE}`,
    className: "bg-blue-600 text-white hover:bg-blue-700",
    external: false,
  },
  {
    label: "Email",
    href: `mailto:${SUPPORT_EMAIL}`,
    className: "bg-slate-900 text-white hover:bg-slate-800",
    external: false,
  },
];

export default function ContactButtons() {
  return (
    <div className="grid grid-cols-1 gap-2">
      {contacts.map((contact) => (
        <a
          key={contact.label}
          href={contact.href}
          {...(contact.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className={`glass glass-hover rounded-lg px-3 py-2 text-center text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-300 sm:rounded-xl sm:text-sm ${contact.className}`}
        >
          {contact.label}
        </a>
      ))}
    </div>
  );
}
