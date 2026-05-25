"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(
        siteConfig.contact.whatsapp,
        `Hi ${siteConfig.designerName}, I'd like to discuss a design project.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
