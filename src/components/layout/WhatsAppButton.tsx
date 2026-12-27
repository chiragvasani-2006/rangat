import Link from "next/link";
import { getWhatsAppUrl } from "@/data/site";

function WhatsAppIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.12-1.52A9.92 9.92 0 1 0 12.04 2Zm0 18.08a8.12 8.12 0 0 1-4.14-1.14l-.3-.18-3.04.9.92-2.96-.2-.3a8.13 8.13 0 1 1 6.76 3.68Zm4.46-6.08c-.24-.12-1.44-.71-1.66-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.28.18-.52.06a6.65 6.65 0 0 1-1.96-1.2 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.5.12-.11.25-.28.37-.43.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.04s.88 2.36 1 2.52c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const whatsappUrl = getWhatsAppUrl();
  const baseClasses =
    "fixed right-4 bottom-4 z-30 inline-flex min-h-13 items-center gap-2 rounded-full bg-[#167C46] px-4 text-sm font-semibold text-white shadow-lg transition-[transform,filter] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] sm:right-6 sm:bottom-6 sm:px-5";

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={baseClasses}
      >
        <WhatsAppIcon />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      aria-label="Message RANGAT Digital"
      className={baseClasses}
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">Chat with us</span>
    </Link>
  );
}
