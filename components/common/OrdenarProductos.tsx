"use client";

import { useRouter } from "next/navigation";
import type { ChangeEvent } from "react";
import { OPCIONES_ORDEN } from "@/lib/ordenar";

type OrdenarProductosProps = {
  rutaBase: string; // ej: "/catalogo" o "/categoria/vehiculos"
  valorActual: string; // orden elegido ("" = orden sugerido)
  busqueda?: string; // si hay una búsqueda activa, se conserva al cambiar el orden
};

export default function OrdenarProductos({
  rutaBase,
  valorActual,
  busqueda = "",
}: OrdenarProductosProps) {
  const router = useRouter();

  function alCambiar(evento: ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams();
    if (busqueda) params.set("q", busqueda);
    if (evento.target.value) params.set("orden", evento.target.value);

    const texto = params.toString();
    // scroll:false => la pantalla no salta al principio al cambiar el orden
    router.push(texto ? `${rutaBase}?${texto}` : rutaBase, { scroll: false });
  }

  return (
    <div className="mt-6 flex items-center justify-end gap-3">
      <label
        htmlFor="orden-productos"
        className="text-sm font-bold text-zinc-700 dark:text-zinc-200"
      >
        Ordenar por
      </label>
      <select
        id="orden-productos"
        value={valorActual}
        onChange={alCambiar}
        className="h-11 min-w-[11rem] rounded-xl border border-zinc-300 bg-white px-3 font-semibold text-zinc-900 outline-none ring-red-500 focus:ring-2"
      >
        {OPCIONES_ORDEN.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </option>
        ))}
      </select>
    </div>
  );
}
