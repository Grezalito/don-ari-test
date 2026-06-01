"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/mockData";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) notFound();

  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(product.price);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hola! Quiero consultar sobre: ${product.title} ($ ${product.price.toLocaleString("es-AR")})`
  );

  return (
    <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm mb-8">
        <Link
          href="/"
          className="text-gray-500 hover:text-[#39ff14] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#39ff14] rounded"
        >
          Inicio
        </Link>
        <span className="text-gray-700" aria-hidden="true">›</span>
        <Link
          href="/productos"
          className="text-gray-500 hover:text-[#39ff14] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#39ff14] rounded"
        >
          Catálogo
        </Link>
        <span className="text-gray-700" aria-hidden="true">›</span>
        <span className="text-gray-300 line-clamp-1">{product.title}</span>
      </nav>

      {/* ── Grid principal ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">

        {/* ── Columna izquierda: Imágenes ── */}
        <div className="flex flex-col gap-4">
          {/* Imagen principal */}
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
            <Image
              key={activeImage}
              src={product.images[activeImage] ?? product.image}
              alt={`${product.title} — imagen ${activeImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-opacity duration-300"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWYyOTM3Ii8+PC9zdmc+"
            />
            {/* Badge condición */}
            <span
              aria-label={`Condición: ${product.condition === "nuevo" ? "Nuevo" : "Usado"}`}
              className={`
                absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold tracking-wide
                ${product.condition === "nuevo"
                  ? "bg-[#39ff14]/15 text-[#39ff14] border border-[#39ff14]/50"
                  : "bg-gray-700/80 text-gray-400 border border-gray-600"}
              `}
            >
              {product.condition === "nuevo" ? "NUEVO" : "USADO"}
            </span>
          </div>

          {/* Miniaturas */}
          {product.images.length > 1 && (
            <div
              className="flex gap-3 overflow-x-auto pb-1"
              role="list"
              aria-label="Miniaturas de imágenes del producto"
            >
              {product.images.map((img, i) => (
                <button
                  key={i}
                  role="listitem"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Ver imagen ${i + 1} de ${product.images.length}`}
                  aria-current={activeImage === i ? "true" : undefined}
                  tabIndex={0}
                  className={`
                    relative flex-shrink-0 w-20 h-16 sm:w-24 sm:h-18 rounded-lg overflow-hidden
                    border-2 transition-all duration-200 cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                    focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
                    ${activeImage === i
                      ? "border-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.4)]"
                      : "border-gray-700 hover:border-gray-500"
                    }
                  `}
                >
                  <Image
                    src={img}
                    alt={`Miniatura ${i + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Columna derecha: Info ── */}
        <div className="flex flex-col gap-6">
          {/* Categoría + título */}
          <div>
            <span className="text-[#39ff14] text-xs font-semibold tracking-wider uppercase">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-100 mt-1 leading-tight">
              {product.title}
            </h1>
          </div>

          {/* Precio */}
          <div className="flex items-end gap-3">
            <p
              className="text-4xl sm:text-5xl font-black text-[#39ff14] drop-shadow-[0_0_15px_rgba(57,255,20,0.3)]"
              aria-label={`Precio: ${formattedPrice}`}
            >
              {formattedPrice}
            </p>
            {product.condition === "usado" && (
              <span className="text-gray-500 text-sm mb-1 line-clamp-1">
                (precio usado)
              </span>
            )}
          </div>

          {/* Rating + Stock */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" aria-label={`Calificación: ${product.rating} de 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.round(product.rating) ? "text-[#39ff14]" : "text-gray-700"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-gray-400 text-sm">{product.rating.toFixed(1)}</span>
            </div>
            <span
              className={`text-sm font-medium ${product.stock > 3 ? "text-green-400" : product.stock > 0 ? "text-yellow-400" : "text-red-400"}`}
              aria-live="polite"
            >
              {product.stock > 0 ? `${product.stock} en stock` : "Sin stock"}
            </span>
          </div>

          {/* Descripción */}
          <p className="text-gray-400 leading-relaxed text-sm">
            {product.description}
          </p>

          {/* Tabla de especificaciones */}
          <div>
            <h2 className="text-gray-200 font-semibold text-sm uppercase tracking-wider mb-3">
              Especificaciones
            </h2>
            <table className="w-full text-sm border-collapse">
              <caption className="sr-only">Especificaciones técnicas de {product.title}</caption>
              <tbody>
                {product.specs.map(({ label, value }, i) => (
                  <tr
                    key={label}
                    className={`border-b border-gray-800/50 ${
                      i % 2 === 0 ? "bg-gray-900/50" : "bg-gray-800/30"
                    }`}
                  >
                    <td className="py-2.5 px-3 text-gray-500 font-medium w-2/5">{label}</td>
                    <td className="py-2.5 px-3 text-gray-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {/* Agregar al carrito */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              aria-live="polite"
              aria-label={addedToCart ? "¡Producto agregado al carrito!" : `Agregar ${product.title} al carrito`}
              className={`
                flex-1 flex items-center justify-center gap-2
                py-3.5 px-6 rounded-xl font-bold text-sm
                transition-all duration-200 active:scale-95
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
                disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
                ${addedToCart
                  ? "bg-[#39ff14]/80 text-black shadow-[0_0_20px_rgba(57,255,20,0.5)]"
                  : "bg-[#39ff14] text-black hover:bg-[#39ff14]/90 hover:shadow-[0_0_25px_rgba(57,255,20,0.4)]"
                }
              `}
            >
              {addedToCart ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  ¡Agregado!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Agregar al Carrito
                </>
              )}
            </button>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/5491100000000?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por WhatsApp sobre ${product.title}`}
              className="
                flex-1 flex items-center justify-center gap-2
                py-3.5 px-6 rounded-xl font-bold text-sm
                border-2 border-[#39ff14]/60 text-[#39ff14]
                hover:bg-[#39ff14]/10 hover:border-[#39ff14]
                transition-all duration-200 active:scale-95
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
              "
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.529 5.856L0 24l6.316-1.498A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.893 0-3.68-.5-5.23-1.375l-.374-.222-3.748.888.936-3.641-.243-.389A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Consultar por WhatsApp
            </a>
          </div>

          {/* Garantías / info adicional */}
          <div className="flex flex-wrap gap-3 pt-1">
            {[
              { icon: "🛡️", text: "Garantía incluida" },
              { icon: "📦", text: "Envío a todo el país" },
              { icon: "✅", text: "Producto verificado" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-xs text-gray-500 bg-gray-900/60 border border-gray-800 rounded-lg px-3 py-2"
              >
                <span aria-hidden="true">{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Back link */}
      <div className="mt-12">
        <Link
          href="/productos"
          className="
            inline-flex items-center gap-2 text-sm text-gray-500
            hover:text-[#39ff14] transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
            focus-visible:ring-offset-1 focus-visible:ring-offset-[#0a0a0a] rounded
          "
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}
