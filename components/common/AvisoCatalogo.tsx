import { siteConfig } from "@/config/site";

// Aviso de "tienda en construcción" con acceso directo a WhatsApp
export default function AvisoCatalogo() {
  return (
    <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/95 p-4 text-sm text-amber-900 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-amber-800 dark:bg-amber-950/80 dark:text-amber-100">
      <p>
        <span className="font-bold">
          🚧 Estamos sumando artículos a la tienda online.
        </span>{" "}
        Usá el <span className="font-bold">buscador</span> para encontrar lo
        que estás buscando y, si tenés cualquier duda, consultanos por
        WhatsApp: te asesoramos.
      </p>
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 rounded-xl bg-green-600 px-4 py-2 text-center font-bold text-white shadow transition hover:bg-green-700 active:scale-95"
      >
        Consultar por WhatsApp
      </a>
    </div>
  );
}
