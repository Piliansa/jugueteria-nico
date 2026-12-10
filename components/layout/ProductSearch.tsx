"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProducts } from "@/lib/products";
import { siteConfig } from "@/config/site";
import type { Product } from "@/types/Product";

function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

type ProductSearchProps = {
  // texto con el que arranca el buscador (por ejemplo la búsqueda actual del catálogo)
  valorInicial?: string;
  // versión más grande, para usarla dentro de la página del catálogo
  grande?: boolean;
};

export default function ProductSearch({
  valorInicial = "",
  grande = false,
}: ProductSearchProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState(valorInicial);
  const [isOpen, setIsOpen] = useState(false);
  const contenedorRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  // cierra el desplegable si el clic fue afuera del buscador entero
  // (input + lista de sugerencias) — sin depender de ningún cronómetro,
  // así no hay carrera con el clic sobre una sugerencia
  useEffect(() => {
    function manejarClicAfuera(event: MouseEvent) {
      if (
        contenedorRef.current &&
        !contenedorRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", manejarClicAfuera);
    return () => document.removeEventListener("mousedown", manejarClicAfuera);
  }, []);

  const normalizedQuery = normalizeText(query.trim());

  const suggestions = products
    .filter((product) => {
      const searchableText = normalizeText(
        `${product.nombre} ${product.marca} ${product.categoria}`,
      );

      return searchableText.includes(normalizedQuery);
    })
    .slice(0, 5);

  const showSuggestions = isOpen && normalizedQuery.length > 0;
  const showHelp = isOpen && normalizedQuery.length === 0;

  return (
    <form
      ref={contenedorRef}
      action="/catalogo"
      className="relative flex flex-1"
      role="search"
    >
      <label className="sr-only" htmlFor="search">
        Buscar productos
      </label>

      <input
        id="search"
        name="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onFocus={() => setIsOpen(true)}
        placeholder="Buscá juguetes, marcas o librería..."
        autoComplete="off"
        className={`${grande ? "h-14 text-lg" : "h-11"} min-w-0 flex-1 rounded-l-xl border border-zinc-300 bg-white px-4 text-zinc-900 outline-none ring-red-500 placeholder:text-zinc-500 focus:ring-2`}
      />

      <button
        className={`rounded-r-xl bg-red-600 font-bold text-white transition hover:bg-red-700 ${grande ? "px-6 text-lg" : "px-5"}`}
        type="submit"
      >
        Buscar
      </button>

      {showSuggestions && (
        <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl">
          {suggestions.length > 0 ? (
            <>
              <p className="px-4 pt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                Productos sugeridos
              </p>

              <ul className="mt-2">
                {suggestions.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/producto/${product.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                        <Image
                          src={product.imagen}
                          alt=""
                          width={44}
                          height={44}
                          className="max-h-9 w-auto object-contain"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-bold text-zinc-900">
                          {product.nombre}
                        </p>

                        <p className="text-sm text-zinc-500">{product.marca}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={`/catalogo?q=${encodeURIComponent(query)}`}
                onClick={() => setIsOpen(false)}
                className="block border-t border-zinc-200 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                Ver todos los resultados para “{query}”
              </Link>
            </>
          ) : (
            <div className="px-4 py-4 text-sm text-zinc-600">
              <p>No encontramos productos para “{query}”.</p>
              <p className="mt-2">
                Puede que todavía no lo hayamos cargado.{" "}
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-green-700 hover:underline"
                >
                  Consultanos por WhatsApp
                </a>{" "}
                y te asesoramos.
              </p>
            </div>
          )}
        </div>
      )}

      {showHelp && (
        <div className="absolute top-full z-50 mt-2 w-full rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 shadow-xl">
          <p className="font-bold">💡 ¿Qué estás buscando?</p>
          <p className="mt-1">
            Escribí el nombre, la marca o el tipo de juguete (por ejemplo
            “muñeca”, “autos” o “rasti”). Estamos sumando artículos a la
            tienda: si no lo encontrás, escribinos por WhatsApp y te
            asesoramos.
          </p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-green-700"
          >
            Consultar por WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
