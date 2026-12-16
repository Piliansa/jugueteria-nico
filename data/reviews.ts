// data/reviews.ts
//
// Datos de la sección "Lo que dicen nuestros clientes" (reseñas de Google).
// Está escrito a mano a propósito: así no dependemos de ningún widget externo
// que tenga límite de visitas o cobre por mes.
//
// CÓMO AGREGAR UNA RESEÑA: copiá el texto de la reseña desde Google Maps y
// agregá un bloque más a la lista "resenas" (con coma al final). Conviene
// avisarle a la persona o poner solo el nombre de pila.

export const googleInfo = {
  // Datos de la ficha de Google del local de 9 de Julio 1733.
  // (El local de Galarza 796 tiene otra ficha en Google, con otro puntaje.)
  puntaje: 5,
  cantidad: 5, // cantidad de opiniones que muestra Google
  sucursal: "9 de Julio",
  // Link al botón "Ver reseñas en Google". Cuando tengas el link exacto de tu
  // ficha de Google Maps, reemplazalo acá (Maps > tu local > Compartir > Copiar enlace).
  urlResenas:
    "https://www.google.com/maps/search/?api=1&query=Jugueter%C3%ADa+Nico+Concepci%C3%B3n+del+Uruguay",
};

export type Resena = {
  autor: string;
  texto: string;
};

export const resenas: Resena[] = [
  {
    autor: "Sonia V.",
    texto: "Excelente la atención y calidad del producto. Super recomiendo.",
  },
  // Para sumar otra: { autor: "Nombre", texto: "Texto tal cual está en Google." },
];
