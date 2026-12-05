import { MessageCircle } from "lucide-react"

import { site } from "@/lib/site"

// Lucide has no brand logos, so a chat icon on WhatsApp's dark green (white icon 4.1:1)
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Sandip on WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center border-2 border-primary bg-[#128C7E] text-white shadow-[4px_4px_0_0_var(--primary)] transition-transform duration-200 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  )
}
