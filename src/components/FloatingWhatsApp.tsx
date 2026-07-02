import { whatsappContacts, whatsappLink } from "@/lib/contact";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2">
      {whatsappContacts.map((contact) => (
        <a
          key={contact.phone}
          href={whatsappLink(contact.phone)}
          target="_blank"
          rel="noopener noreferrer"
          title={contact.label}
          aria-label={contact.label}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform hover:scale-105"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      ))}
    </div>
  );
}
