import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800/60">
      <nav
        className="max-w-screen-2xl mx-auto h-full px-4 lg:px-8 flex items-center justify-between"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-[#39ff14]/10 border border-[#39ff14]/30 flex items-center justify-center group-hover:bg-[#39ff14]/20 transition-colors">
            <svg className="w-4 h-4 text-[#39ff14]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
            </svg>
          </div>
          <div>
            <span className="font-bold text-gray-100 text-sm tracking-wide">Don Arii</span>
            <span className="block text-[10px] text-[#39ff14] leading-none tracking-widest uppercase">Gamerstore</span>
          </div>
        </Link>

        {/* Links centro */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {[
            { href: "/productos", label: "Catálogo" },
            { href: "#", label: "Ofertas" },
            { href: "#", label: "Armá tu PC" },
          ].map(({ href, label }) => (
            <li key={label}>
              <Link
                href={href}
                className="
                  text-sm text-gray-400 hover:text-[#39ff14] transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                  focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded
                "
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Acciones */}
        <div className="flex items-center gap-2">
          {/* Buscador */}
          <button
            aria-label="Buscar productos"
            className="
              p-2 rounded-lg text-gray-400 hover:text-[#39ff14] hover:bg-gray-800
              transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
              focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
            "
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Carrito */}
          <button
            aria-label="Ver carrito de compras"
            className="
              relative p-2 rounded-lg text-gray-400 hover:text-[#39ff14] hover:bg-gray-800
              transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
              focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
            "
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span
              aria-label="3 items en el carrito"
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#39ff14] text-black text-[10px] font-bold flex items-center justify-center"
            >
              3
            </span>
          </button>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/5491100000000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="
              hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              bg-[#39ff14]/10 border border-[#39ff14]/30 text-[#39ff14] text-xs font-semibold
              hover:bg-[#39ff14]/20 hover:border-[#39ff14]/60
              transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
              focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
            "
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.529 5.856L0 24l6.316-1.498A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.893 0-3.68-.5-5.23-1.375l-.374-.222-3.748.888.936-3.641-.243-.389A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
