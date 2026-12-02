import {MessageCircle} from 'lucide-react';
import {formatWhatsAppUrl} from '../lib/siteContent';

interface FloatingWhatsAppProps {
  phone: string;
  label: string;
}

export function FloatingWhatsApp({phone, label}: FloatingWhatsAppProps) {
  const whatsappUrl = formatWhatsAppUrl(phone);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${phone})`}
      title={`${label} (${phone})`}
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[var(--hw-primary)] hover:bg-[var(--hw-accent)] text-white border border-white/20 rounded-full shadow-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hw-primary)] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">{label}</span>
    </a>
  );
}
