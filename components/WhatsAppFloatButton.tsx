import { site, whatsappLink } from "@/lib/site-config";

export default function WhatsAppFloatButton() {
  return (
    <a
      href={whatsappLink(site.phones[0].href)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gill Furniture on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-lg transition-transform hover:scale-105 hover:bg-brass sm:hidden"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
        <path d="M12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0 0 12.02 22C17.54 22 22 17.52 22 12S17.54 2 12.02 2Zm5.84 14.19c-.25.7-1.24 1.28-2.02 1.44-.55.11-1.26.2-3.67-.79-3.08-1.27-5.06-4.38-5.21-4.58-.15-.2-1.25-1.66-1.25-3.17s.78-2.24 1.06-2.55c.27-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.68.53.25.6.86 2.08.93 2.23.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.27 1.63 2.06 1.12 1.02 2.06 1.34 2.36 1.49.3.15.48.13.65-.07.18-.2.75-.86.95-1.16.2-.3.4-.25.66-.15.27.1 1.73.83 2.03.98.3.15.5.22.57.35.08.13.08.72-.17 1.42Z" />
      </svg>
    </a>
  );
}
