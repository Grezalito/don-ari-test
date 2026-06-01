"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, CATEGORIES, type Category, type Condition } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";

const SORT_OPTIONS = [
  { value: "default", label: "Relevancia" },
  { value: "price-asc", label: "Precio: Menor a Mayor" },
  { value: "price-desc", label: "Precio: Mayor a Menor" },
  { value: "name-asc", label: "Nombre A-Z" },
];

export default function ProductosPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<Condition[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [sortBy, setSortBy] = useState("default");

  // Toggle de categoría: null = limpiar todo
  const handleCategoryChange = (cat: Category | null) => {
    if (cat === null) {
      setSelectedCategories([]);
      setSelectedConditions([]);
      return;
    }
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleConditionChange = (cond: Condition) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  // Productos filtrados y ordenados
  const filtered = useMemo(() => {
    let result = PRODUCTS.filter((p) => {
      const catOk = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const condOk = selectedConditions.length === 0 || selectedConditions.includes(p.condition);
      const priceOk = p.price >= priceRange[0] && p.price <= priceRange[1];
      return catOk && condOk && priceOk;
    });

    switch (sortBy) {
      case "price-asc":  return [...result].sort((a, b) => a.price - b.price);
      case "price-desc": return [...result].sort((a, b) => b.price - a.price);
      case "name-asc":   return [...result].sort((a, b) => a.title.localeCompare(b.title));
      default:           return result;
    }
  }, [selectedCategories, selectedConditions, priceRange, sortBy]);

  const activeFiltersCount =
    selectedCategories.length + selectedConditions.length + (priceRange[1] < 2000000 ? 1 : 0);

  return (
    <>
      {/* Page SEO metadata */}
      <title>Catálogo | Don Arii Gamerstore</title>

      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
        {/* ── Header de la sección ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-100">
              Catálogo de Productos
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {filtered.length} producto{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Botón filtros mobile */}
            <button
              onClick={() => setSidebarOpen(true)}
              aria-expanded={sidebarOpen}
              aria-controls="filter-panel"
              className="
                lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                bg-gray-900 border border-gray-700 text-gray-300
                hover:border-[#39ff14]/50 hover:text-[#39ff14]
                transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
              "
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filtros
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#39ff14] text-black text-xs font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Ordenar */}
            <div className="relative flex-1 sm:flex-none">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar productos"
                className="
                  w-full sm:w-auto appearance-none pl-3 pr-8 py-2 rounded-lg text-sm
                  bg-gray-900 border border-gray-700 text-gray-300
                  hover:border-[#39ff14]/50 hover:text-gray-100
                  transition-colors cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                  focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
                "
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value} className="bg-gray-900">
                    {o.label}
                  </option>
                ))}
              </select>
              <svg
                className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* ── Active filter chips ── */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label="Filtros activos">
            {selectedCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                role="listitem"
                className="
                  flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                  bg-[#39ff14]/10 border border-[#39ff14]/30 text-[#39ff14]
                  hover:bg-[#39ff14]/20 transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                "
              >
                {cat}
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            ))}
            {selectedConditions.map((cond) => (
              <button
                key={cond}
                onClick={() => handleConditionChange(cond)}
                role="listitem"
                className="
                  flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                  bg-[#39ff14]/10 border border-[#39ff14]/30 text-[#39ff14]
                  hover:bg-[#39ff14]/20 transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                "
              >
                {cond === "nuevo" ? "Nuevo" : "Usado"}
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {/* ── Layout: Sidebar + Grid ── */}
        <div className="flex gap-6 lg:gap-8 items-start">
          {/* Sidebar */}
          <FilterSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            selectedCategories={selectedCategories}
            onCategoryChange={handleCategoryChange as (cat: Category) => void}
            selectedConditions={selectedConditions}
            onConditionChange={handleConditionChange}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
          />

          {/* Grilla de productos */}
          <div className="flex-1 min-w-0">
            {filtered.length > 0 ? (
              <ul
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-2 gap-6"
                role="list"
                aria-label="Listado de productos"
              >
                {filtered.map((product, i) => (
                  <li
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <ProductCard
                      id={product.id}
                      title={product.title}
                      price={product.price}
                      image={product.image}
                      condition={product.condition}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              /* Estado vacío */
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-400 font-medium">Sin resultados</p>
                <p className="text-gray-600 text-sm">Probá con otros filtros</p>
                <button
                  onClick={() => handleCategoryChange(null)}
                  className="
                    px-4 py-2 rounded-lg text-sm font-medium
                    border border-[#39ff14]/30 text-[#39ff14]
                    hover:bg-[#39ff14]/10 transition-colors
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff14]
                    focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]
                  "
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
