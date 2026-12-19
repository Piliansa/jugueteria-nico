import type { Product } from "@/types/Product";

/**
 * Formas de ordenar los productos en el catálogo y en las categorías.
 * El orden viaja en la dirección de la página (?orden=precio-asc), así se puede
 * compartir el link y funciona el botón "atrás" del navegador.
 */
export type Orden = "precio-asc" | "precio-desc" | "nombre";

export const OPCIONES_ORDEN: { valor: Orden | ""; etiqueta: string }[] = [
  { valor: "", etiqueta: "Orden sugerido" },
  { valor: "precio-asc", etiqueta: "Precio: menor a mayor" },
  { valor: "precio-desc", etiqueta: "Precio: mayor a menor" },
  { valor: "nombre", etiqueta: "Nombre: A a Z" },
];

/** Convierte el valor de la dirección en un orden válido (o null si no hay). */
export function leerOrden(valor: string | string[] | undefined): Orden | null {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  return texto === "precio-asc" || texto === "precio-desc" || texto === "nombre"
    ? texto
    : null;
}

/**
 * Devuelve una copia ordenada. Los productos sin precio ("consultar precio")
 * van siempre al final, tanto de menor a mayor como de mayor a menor.
 */
export function ordenarProductos(
  lista: readonly Product[],
  orden: Orden,
): Product[] {
  const porNombre = (a: Product, b: Product) =>
    a.nombre.localeCompare(b.nombre, "es");

  return [...lista].sort((a, b) => {
    if (orden === "nombre") return porNombre(a, b);

    const aSinPrecio = !a.precio;
    const bSinPrecio = !b.precio;
    if (aSinPrecio !== bSinPrecio) return aSinPrecio ? 1 : -1;

    const diferencia =
      orden === "precio-asc" ? a.precio - b.precio : b.precio - a.precio;
    return diferencia !== 0 ? diferencia : porNombre(a, b);
  });
}
