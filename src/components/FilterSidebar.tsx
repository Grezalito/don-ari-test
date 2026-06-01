"use client";

import { useState } from "react";
import type { Category, Condition } from "@/lib/mockData";
import { CATEGORIES } from "@/lib/mockData";

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategories: Category[];
  onCategoryChange: (cat: Category) => void;
  selectedConditions: Condition[];
  onConditionChange: (cond: Condition) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
}

const CONDITIONS: { label: string; value: Condition }[] = [
  { label: "Nuevo", value: "nuevo" },
  { label: "Usado", value: "usado" },
];

export default function FilterSidebar({
  isOpen,
  onClose,
  selectedCategories,
  onCategoryChange,
  selectedConditions,
  onConditionChange,
  priceRange,
  onPriceChange,
}: FilterSidebarProps) {
  const [localMax, setLocalMax] = useState(priceRange[1]);

  const sidebarContent = (
    <aside
      aria-label="Filtros de productos"
      className="
        w-full h-full flex flex-col
        bg-gray-900/95 border-r border-gray-800
        overflow-y-auto
      "
    >
      {/* Header del sidebar */}
      <div className="flex items-center justify-between p-5 border-b border-gray-800 sticky top-0 bg-gray-900/95 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#39ff14]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <h2 className="text-gray-100 font-semibold text-sm tracking-wide uppercase">Filtros</h2>
        </div>
        {/* Botón cerrar — solo visible en mobile */}
        <button
          onClick={onClose}
          aria-label="Cerrar filtros"
          className="
            lg:hidden p-1.5 rounded-lg text-gray-400
            hover:text-[#39ff14] hover:bg-gray-800
            transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
            focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
          "
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-5 flex flex-col gap-7">
        {/* ── Categorías ── */}
        <div>
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Categorías
          </h3>
          <ul className="flex flex-col gap-1" role="list">
            {CATEGORIES.map((cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <li key={cat}>
                  <label
                    className="
                      flex items-center gap-3 p-2 rounded-lg cursor-pointer
                      hover:bg-gray-800 transition-colors group
                    "
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => onCategoryChange(cat)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`
                        w-4 h-4 rounded border flex items-center justify-center flex-shrink-0
                        transition-all duration-150
                        ${active
                          ? "bg-[#39ff14] border-[#39ff14]"
                          : "border-gray-600 group-hover:border-[#39ff14]/50"
                        }
                      `}
                    >
                      {active && (
                        <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 12 12">
                          <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
                        </svg>
                      )}
                    </span>
                    <span className={`text-sm transition-colors ${active ? "text-[#39ff14]" : "text-gray-300 group-hover:text-gray-100"}`}>
                      {cat}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ── Condición ── */}
        <div>
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Estado
          </h3>
          <ul className="flex flex-col gap-1" role="list">
            {CONDITIONS.map(({ label, value }) => {
              const active = selectedConditions.includes(value);
              return (
                <li key={value}>
                  <label className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-800 transition-colors group">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => onConditionChange(value)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`
                        w-4 h-4 rounded border flex items-center justify-center flex-shrink-0
                        transition-all duration-150
                        ${active
                          ? "bg-[#39ff14] border-[#39ff14]"
                          : "border-gray-600 group-hover:border-[#39ff14]/50"
                        }
                      `}
                    >
                      {active && (
                        <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 12 12">
                          <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
                        </svg>
                      )}
                    </span>
                    <span className={`text-sm transition-colors ${active ? "text-[#39ff14]" : "text-gray-300 group-hover:text-gray-100"}`}>
                      {label}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ── Precio ── */}
        <div>
          <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Precio máximo
          </h3>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-xs">$ 0</span>
              <span className="text-[#39ff14] font-semibold text-sm">
                {new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(localMax)}
              </span>
            </div>
            <div className="relative">
              <input
                type="range"
                min={0}
                max={2000000}
                step={10000}
                value={localMax}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setLocalMax(v);
                  onPriceChange([0, v]);
                }}
                aria-label="Precio máximo"
                className="
                  w-full h-1.5 rounded-full appearance-none cursor-pointer
                  bg-gray-700
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-4
                  [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-[#39ff14]
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(57,255,20,0.6)]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                  focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
                "
                style={{
                  background: `linear-gradient(to right, #39ff14 0%, #39ff14 ${(localMax / 2000000) * 100}%, #374151 ${(localMax / 2000000) * 100}%, #374151 100%)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* ── Reset ── */}
        <button
          onClick={() => {
            onCategoryChange(null as unknown as Category);
            setLocalMax(2000000);
            onPriceChange([0, 2000000]);
          }}
          className="
            w-full py-2 rounded-lg text-sm font-medium
            border border-gray-700 text-gray-400
            hover:border-[#39ff14]/50 hover:text-[#39ff14] hover:bg-[#39ff14]/5
            transition-all duration-200
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
            focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
          "
        >
          Limpiar filtros
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 xl:w-72 flex-shrink-0 sticky top-20 self-start max-h-[calc(100vh-5rem)] overflow-y-auto rounded-xl border border-gray-800">
        {sidebarContent}
      </div>

      {/* Mobile: overlay + drawer */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Panel de filtros"
        >
          {/* Backdrop */}
          <button
            onClick={onClose}
            aria-label="Cerrar filtros"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default focus:outline-none"
          />
          {/* Drawer */}
          <div className="relative w-72 max-w-[85vw] h-full animate-slide-in-left">
            {sidebarContent}
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.25s ease-out;
        }
      `}</style>
    </>
  );
}
