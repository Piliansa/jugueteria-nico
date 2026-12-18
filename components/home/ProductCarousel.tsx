"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Carrusel horizontal de productos.
 *  - Compu: se ven 3 a la vez y hay flechas para pasar de a tres.
 *  - Celular: se ven 2 a la vez y se desliza con el dedo.
 * Usa "scroll snap" del navegador, así los productos siempre quedan bien
 * encuadrados al soltar.
 */
type ProductCarouselProps = {
  children: ReactNode;
  etiqueta: string; // nombre de la sección, para lectores de pantalla
};

function Flecha({ direccion }: { direccion: "izquierda" | "derecha" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-6 w-6 ${direccion === "izquierda" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 4l8 8-8 8" />
    </svg>
  );
}

const CLASES_FLECHA =
  "absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-4 border-red-900 bg-amber-300 text-red-700 shadow-[0_4px_0_0_#7f1d1d] transition hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 disabled:pointer-events-none disabled:opacity-0 md:flex";

export default function ProductCarousel({
  children,
  etiqueta,
}: ProductCarouselProps) {
  const pista = useRef<HTMLDivElement>(null);
  const [puedeIrAtras, setPuedeIrAtras] = useState(false);
  const [puedeIrAdelante, setPuedeIrAdelante] = useState(false);

  const actualizarFlechas = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    setPuedeIrAtras(el.scrollLeft > 4);
    setPuedeIrAdelante(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    actualizarFlechas();
    const el = pista.current;
    el?.addEventListener("scroll", actualizarFlechas, { passive: true });
    window.addEventListener("resize", actualizarFlechas);
    return () => {
      el?.removeEventListener("scroll", actualizarFlechas);
      window.removeEventListener("resize", actualizarFlechas);
    };
  }, [actualizarFlechas]);

  function mover(sentido: 1 | -1) {
    const el = pista.current;
    if (!el) return;
    const sinAnimacion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: sentido * el.clientWidth,
      behavior: sinAnimacion ? "auto" : "smooth",
    });
  }

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={etiqueta}
      className="relative mt-8"
    >
      <button
        type="button"
        onClick={() => mover(-1)}
        disabled={!puedeIrAtras}
        aria-label="Ver productos anteriores"
        className={`${CLASES_FLECHA} -left-4`}
      >
        <Flecha direccion="izquierda" />
      </button>

      <div
        ref={pista}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth scroll-px-1 px-1 py-3 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (hijo) => (
          <div className="w-[calc((100%-0.75rem)/2)] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-2.5rem)/3)] [&>*]:h-full [&>*]:w-full">
            {hijo}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => mover(1)}
        disabled={!puedeIrAdelante}
        aria-label="Ver más productos"
        className={`${CLASES_FLECHA} -right-4`}
      >
        <Flecha direccion="derecha" />
      </button>

      <p className="mt-1 text-center text-sm font-semibold text-zinc-500 md:hidden dark:text-zinc-400">
        Deslizá para ver más →
      </p>
    </div>
  );
}
