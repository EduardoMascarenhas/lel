import Image from "next/image";
import Header from "@/components/Header";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50">
      <Header />

      <section className="border-b border-zinc-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <Image
            src="/logo-2.png"
            alt="L&L"
            width={160}
            height={160}
            className="mx-auto h-auto w-40 object-contain"
          />
          <p className="mx-auto mt-4 max-w-xl text-zinc-600">
            Confira nosso catálogo digital com os produtos disponíveis na loja.
            Preços e disponibilidade sujeitos a alteração.
          </p>
        </div>
      </section>

      <Catalog />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
