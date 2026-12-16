// components/common/GoogleReviews.tsx
//
// Sección de reseñas de Google. Es un componente propio (sin widgets externos),
// así no tiene límite de visitas ni costo. Los datos están en data/reviews.ts.

import { googleInfo, resenas } from "@/data/reviews";

function Estrellas({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="5 estrellas de 5"
      className={`tracking-widest text-amber-400 ${className}`}
    >
      ★★★★★
    </span>
  );
}

export default function GoogleReviews() {
  return (
    <section className="mx-auto max-w-7xl px-3 py-10 sm:px-5 sm:py-14">
      <h2 className="text-center font-heading text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
        Lo que dicen nuestros clientes
      </h2>

      <div className="mx-auto mt-5 flex max-w-3xl flex-col items-center gap-4 rounded-2xl bg-white p-5 text-center text-zinc-900 shadow-md sm:flex-row sm:justify-center sm:gap-10 sm:p-6 sm:text-left">
        <div className="flex items-center gap-4">
          <span className="font-heading text-5xl font-black leading-none">
            {googleInfo.puntaje.toFixed(1).replace(".", ",")}
          </span>
          <span className="flex flex-col items-center sm:items-start">
            <Estrellas className="text-2xl" />
            <span className="text-sm font-medium text-zinc-600">
              {googleInfo.cantidad} opiniones en Google · sucursal{" "}
              {googleInfo.sucursal}
            </span>
          </span>
        </div>

        <a
          href={googleInfo.urlResenas}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-b-4 border-red-900 bg-red-600 px-5 py-2 font-bold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:translate-y-0.5 active:border-b-2"
        >
          Ver reseñas en Google
        </a>
      </div>

      {resenas.length > 0 && (
        <div className="mt-5 flex flex-wrap justify-center gap-4">
          {resenas.map((resena) => (
            <figure
              key={`${resena.autor}-${resena.texto.slice(0, 20)}`}
              className="w-full rounded-2xl bg-white p-5 text-center text-zinc-900 shadow-md sm:w-[22rem]"
            >
              <Estrellas className="text-lg" />
              <blockquote className="mt-3 text-zinc-700">
                “{resena.texto}”
              </blockquote>
              <figcaption className="mt-3 text-sm font-bold text-zinc-900">
                {resena.autor}
                <span className="ml-1 font-normal text-zinc-500">
                  · reseña en Google
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
