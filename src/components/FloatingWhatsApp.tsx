import {MessageCircle} from 'lucide-react';
import {WHATSAPP_URL} from '../lib/constants';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Harborway Logistics on WhatsApp"
      title="Chat on WhatsApp (01151561905)"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#0B1F3A] hover:bg-[#9B1B30] text-white border border-white/20 rounded-full shadow-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
