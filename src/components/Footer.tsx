import { whatsappContacts, whatsappLink } from "@/lib/contact";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  return (
    <footer id="contato" className="mt-auto border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-xl font-bold text-zinc-900">Fale conosco</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Faça seu pedido diretamente pelo WhatsApp com uma de nossas lojas.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {whatsappContacts.map((contact) => (
            <a
              key={contact.phone}
              href={whatsappLink(contact.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {contact.label}
            </a>
          ))}
        </div>

        <p className="mt-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} L&L. Catálogo digital apenas para consulta.
        </p>
      </div>
    </footer>
  );
}
