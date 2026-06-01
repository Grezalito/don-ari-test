import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/mockData";

// ─── Fallback SVG cuando la imagen no carga ───────────────────────────────────
function ImageFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 gap-2">
      <svg
        className="w-12 h-12 text-gray-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-gray-500 text-xs">Sin imagen</span>
    </div>
  );
}

// ─── Badge de condición ───────────────────────────────────────────────────────
function ConditionBadge({ condition }: { condition: Product["condition"] }) {
  const isNew = condition === "nuevo";
  return (
    <span
      aria-label={`Condición: ${isNew ? "Nuevo" : "Usado"}`}
      className={`
        absolute top-3 right-3 z-10
        px-2 py-0.5 rounded-full text-xs font-semibold tracking-wide
        ${
          isNew
            ? "bg-[#39ff14]/15 text-[#39ff14] border border-[#39ff14]/50"
            : "bg-gray-700/80 text-gray-400 border border-gray-600/50"
        }
      `}
    >
      {isNew ? "NUEVO" : "USADO"}
    </span>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function ProductCard({
  id,
  title,
  price,
  image,
  condition,
}: Pick<Product, "id" | "title" | "price" | "image" | "condition">) {
  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <Link
      href={`/productos/${id}`}
      aria-label={`Ver detalle de ${title}`}
      className="
        group relative flex flex-col rounded-xl overflow-hidden
        bg-gray-900 border border-gray-800
        transition-all duration-300 ease-out
        hover:border-[#39ff14] hover:shadow-[0_0_20px_rgba(57,255,20,0.25)]
        hover:-translate-y-1
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
        focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950
      "
    >
      {/* Imagen */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-800">
        <ConditionBadge condition={condition} />

        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWYyOTM3Ii8+PC9zdmc+"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />

        {/* Overlay hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3 className="text-gray-100 font-semibold text-sm leading-snug line-clamp-2 group-hover:text-white transition-colors">
          {title}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2">
          <p className="text-[#39ff14] font-bold text-lg">{formattedPrice}</p>

          <button
            aria-label={`Agregar ${title} al carrito`}
            onClick={(e) => e.preventDefault()}
            className="
              px-3 py-1.5 rounded-lg text-xs font-semibold
              border border-gray-600 text-gray-300
              transition-all duration-200
              group-hover:border-[#39ff14] group-hover:text-[#39ff14]
              hover:bg-[#39ff14]/10
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
              focus-visible:ring-offset-1 focus-visible:ring-offset-gray-900
              active:scale-95
            "
          >
            Ver Detalle
          </button>
        </div>
      </div>
    </Link>
  );
}
