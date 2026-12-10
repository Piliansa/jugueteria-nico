import { siteConfig } from "@/config/site";

/**
 * Invitación a seguir el perfil de Instagram. Va en el cuerpo del inicio.
 * El link sale de config/site.ts (siteConfig.instagram), así si cambia el perfil
 * se actualiza en un solo lugar.
 */
export default function InstagramInvite() {
  return (
    <section className="mx-auto max-w-7xl px-3 py-10 sm:px-5 sm:py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fuchsia-600 via-pink-600 to-orange-500 px-6 py-8 text-center text-white shadow-xl sm:px-12 sm:py-12">
        {/* adornos de fondo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 -top-4 text-7xl opacity-20 sm:text-8xl"
        >
          📸
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-2 text-7xl opacity-20 sm:text-8xl"
        >
          🧸
        </span>

        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-200">
            Seguinos en Instagram
          </p>
          <h2 className="mt-3 font-heading text-3xl font-black leading-tight sm:text-5xl">
            ¡Mirá las novedades en nuestro perfil!
          </h2>
          <p className="mt-4 text-base text-pink-50 sm:text-lg">
            Subimos los juguetes que van llegando y las ofertas del local.
            Seguinos y no te pierdas nada.
          </p>

          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border-b-4 border-pink-900 bg-white px-6 py-3 font-heading text-lg font-black text-pink-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:translate-y-0.5 active:border-b-2 sm:text-xl"
          >
            <span aria-hidden="true">📸</span>
            Ir a @jugueteria_nico
          </a>
        </div>
      </div>
    </section>
  );
}
