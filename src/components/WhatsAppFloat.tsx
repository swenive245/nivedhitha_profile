import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppHref } from '../config/brand';

export function WhatsAppFloat() {
  const whatsappHref = getWhatsAppHref();

  if (whatsappHref) {
    return (
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#0B1D35]/95 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-emerald-400"
      >
        <MessageCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      aria-label="Enquire about a project"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#54A5FF]/40 bg-[#0B1D35]/95 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[#54A5FF]"
    >
      <MessageCircle className="h-5 w-5 text-[#54A5FF]" aria-hidden="true" />
      <span className="hidden sm:inline">Quick Enquiry</span>
    </Link>
  );
}
