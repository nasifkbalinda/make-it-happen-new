"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { trackLead } from "@/lib/analytics";

export default function FloatingWhatsApp({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  // The contact page has its own WhatsApp button, so the floating one would only cover the form.
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/contact")) return null;

  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hi Make It Happen, I would like to talk about my business.",
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Make It Happen on WhatsApp"
      title="Chat on WhatsApp"
      onClick={() => trackLead()}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2"
    >
      <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
