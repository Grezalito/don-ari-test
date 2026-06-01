import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center gap-8">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#39ff14]/30 bg-[#39ff14]/5 text-[#39ff14] text-xs font-semibold tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] animate-pulse" />
        Hardware & Gaming Store
      </div>

      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-gray-100 max-w-4xl leading-none">
        El mejor{" "}
        <span className="text-[#39ff14] drop-shadow-[0_0_20px_rgba(57,255,20,0.4)]">
          hardware gaming
        </span>{" "}
        de Argentina
      </h1>

      <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
        CPUs, GPUs, RAM, monitores y periféricos. Productos nuevos y usados con garantía real.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/productos"
          className="
            px-8 py-3.5 rounded-xl font-bold text-sm
            bg-[#39ff14] text-black
            hover:bg-[#39ff14]/90 hover:shadow-[0_0_30px_rgba(57,255,20,0.4)]
            transition-all duration-200 active:scale-95
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
            focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
          "
        >
          Ver Catálogo
        </Link>
        <a
          href="https://wa.me/5491100000000"
          target="_blank"
          rel="noopener noreferrer"
          className="
            px-8 py-3.5 rounded-xl font-bold text-sm
            border border-[#39ff14]/50 text-[#39ff14]
            hover:bg-[#39ff14]/10 hover:border-[#39ff14]
            transition-all duration-200 active:scale-95
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
            focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
          "
        >
          Consultar por WhatsApp
        </a>
      </div>

      {/* Categorías rápidas */}
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {["CPUs", "GPUs", "RAM", "Monitores", "Periféricos"].map((cat) => (
          <Link
            key={cat}
            href={`/productos?cat=${cat}`}
            className="
              px-3 py-1.5 rounded-lg text-xs font-medium
              bg-gray-900 border border-gray-700 text-gray-400
              hover:border-[#39ff14]/50 hover:text-[#39ff14] hover:bg-gray-800
              transition-all duration-150
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
              focus-visible:ring-offset-1 focus-visible:ring-offset-[#0a0a0a]
            "
          >
            {cat}
          </Link>
        ))}
      </div>
    </section>
  );
}
