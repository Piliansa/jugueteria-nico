/**
 * Devuelve una copia de la lista en orden aleatorio (algoritmo Fisher-Yates).
 * No modifica la lista original.
 */
export function mezclar<T>(lista: readonly T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Mezcla la lista al azar pero deja primero los elementos que cumplen la
 * condición (por ejemplo, los productos con foto) y después el resto.
 * Dentro de cada grupo el orden es aleatorio.
 */
export function mezclarPriorizando<T>(
  lista: readonly T[],
  prioritario: (elemento: T) => boolean,
): T[] {
  const primeros = lista.filter(prioritario);
  const resto = lista.filter((elemento) => !prioritario(elemento));
  return [...mezclar(primeros), ...mezclar(resto)];
}
