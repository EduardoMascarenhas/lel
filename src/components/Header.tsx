import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/logo-1.png"
            alt="L&L"
            width={100}
            height={60}
            className="rounded-lg object-contain"
          />
        </div>
        <a
          href="#contato"
          className="rounded-full bg-brand-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-navy-dark"
        >
          Fale conosco
        </a>
      </div>
    </header>
  );
}
