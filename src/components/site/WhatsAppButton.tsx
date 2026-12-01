import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-bold text-snow shadow-lg transition-transform hover:scale-105">
      <MessageCircle className="size-5" /> Order on WhatsApp
    </a>
  );
}
