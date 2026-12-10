import Link from "next/link";

/**
 * Botón grande para entrar al catálogo. Va justo debajo del menú, para que sea
 * lo primero que se ve al cerrar el cartel de bienvenida.
 *
 * Criterios de diseño:
 *  - Una sola acción principal, con el color más fuerte de la pantalla (rojo).
 *  - Verbo claro y en mayúsculas: "VER CATÁLOGO" + una línea que explica qué pasa después.
 *  - Todo el bloque es el botón (zona táctil enorme, mínimo 72 px de alto).
 *  - Flecha que se mueve y aro que late suave para llamar la atención sin molestar
 *    (se apagan si la persona tiene activado "reducir movimiento").
 */
export default function CatalogCTA() {
  return (
    <div className="bg-amber-50 px-3 pt-4 sm:px-5 sm:pt-6">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/catalogo#catalogo"
          aria-label="Ver catálogo completo de juguetes"
          className="cta-pulso group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border-b-4 border-red-900 bg-gradient-to-r from-red-600 to-red-700 px-4 py-4 text-white shadow-lg transition hover:from-red-700 hover:to-red-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:translate-y-0.5 active:border-b-2 sm:min-h-[96px] sm:px-10"
        >
          <span className="flex items-center gap-2.5 sm:gap-5">
            <span aria-hidden="true" className="text-4xl sm:text-5xl">
              🧸
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-2xl font-black uppercase leading-tight tracking-wide sm:text-4xl">
                Ver catálogo
              </span>
              <span className="mt-0.5 text-sm font-medium text-red-50 sm:text-base">
                Elegí y pedí por WhatsApp
              </span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-4 border-red-900 bg-amber-300 shadow-[0_4px_0_0_#7f1d1d] transition group-hover:scale-110 group-hover:rotate-6 sm:h-16 sm:w-16"
          >
            {/* flecha estilo dibujito animado: gorda, redondeada y con contorno grueso */}
            <svg
              viewBox="0 0 48 48"
              className="cta-flecha h-9 w-9 sm:h-11 sm:w-11"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path
                d="M7 19 H23 V9 L42 24 L23 39 V29 H7 Z"
                fill="#dc2626"
                stroke="#7f1d1d"
                strokeWidth="4"
              />
              <path
                d="M11 22.5 H25 V15"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
