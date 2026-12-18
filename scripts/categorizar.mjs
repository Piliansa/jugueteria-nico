// scripts/categorizar.mjs
//
// Decide la categoría de la tienda de cada producto. Lo usan tanto
// import-products.mjs (al subir el Excel) como recategorizar.mjs (para
// corregir lo que ya está en Supabase). Si hay que ajustar categorías, se
// toca SOLO este archivo.

// --- Categorización -----------------------------------------------------
//
// Orden en que se decide la categoría de cada producto (gana el PRIMER paso
// que encuentra algo):
//   1) Rubro LIBRERIA                -> "Librería comercial".
//   2) Líneas de producto            -> la primera palabra del nombre dice todo
//                                       (ej: "BIMBI ..." siempre es de bebés,
//                                       "RASTI ..." / "BLOCKY ..." construcción).
//   3) Palabras de peso              -> palabras muy claras que pisan a la marca
//                                       (ej: "plastilina" siempre es arte, aunque
//                                       la marca haga juegos de mesa).
//   4) Marcas 100% seguras           -> Ruibal, Implas, etc. (juegos de mesa).
//   5) Palabras generales del nombre -> vehículos, muñecas, juegos, etc.
//   6) Marca de respaldo             -> solo si el nombre no dijo nada.
//   7) Si nada coincide              -> "Juegos de mesa" por defecto.
//
// Las palabras se buscan al COMIENZO de una palabra del nombre (así "camion"
// encuentra "camiones", pero "oca" ya no se confunde con "tocador").
// Los textos se comparan sin tildes ni mayúsculas.

const MARCAS_ABSOLUTAS = {
  RUIBAL: "juegos-de-mesa",
  IMPLAS: "juegos-de-mesa", // las excepciones van en LINEAS / PALABRAS_DE_PESO
  PLASTIGAL: "juegos-de-mesa",
  BONTUS: "juegos-de-mesa",
  "TOP TOYS": "juegos-de-mesa",
  TOYCO: "juegos-de-mesa",
  HABANO: "juegos-de-mesa",
  YETEM: "juegos-de-mesa",
  MALDON: "juegos-de-mesa",
};

// Paso 2: línea de producto (palabra con la que empieza el nombre).
const LINEAS = [
  { slug: "bebes", palabras: ["bimbi"] },
  {
    slug: "construccion",
    palabras: ["rasti", "blocky", "blokoco", "armatron", "crico", "blocks"],
  },
  { slug: "munecas", palabras: ["flokys"] },
  { slug: "arte", palabras: ["duramasa"] },
];

// Pasos 3 y 5: reglas por palabras. Cada grupo se revisa de arriba hacia abajo.
const PALABRAS_DE_PESO = [
  {
    // juegos de rol / hogar: van a "Muñecas" (cocinitas, tocadores, valijas...)
    slug: "munecas",
    palabras: [
      "cocina",
      "microondas",
      "supermercado",
      "mini market",
      "tocador",
      "valija",
      "fabrica de helados",
      "juego de mate",
      "balanza",
      "kit cozinha",
      "corazon coqueto",
      "tabla planchar",
      "casita",
      "casa del arbol",
      "set de mesa y silla",
      "maquillaje",
      "huevo sorpresa",
      "mi bebe",
      "accesorio",
      "bebe",
      "caballo",
      "sairy",
      "babycorn",
      "acc",
    ],
  },
  {
    slug: "arte",
    palabras: [
      "plastilina",
      "yeso",
      "velas artisticas",
      "smooshi",
      "slime",
      "pintura",
      "pinturita",
      "crayon",
      "marcador",
      "acuarela",
    ],
  },
  {
    slug: "construccion",
    palabras: [
      "armatodo",
      "blocks",
      "bloque",
      "work center",
      "banco de trabajo",
      "banco de herramientas",
      "herramientas",
      "para construir",
    ],
  },
  {
    slug: "bebes",
    palabras: [
      "andador",
      "caminador",
      "sonajero",
      "mordillo",
      "baby gym",
      "baby bus",
      "peluche",
      "banera",
      "cuna",
      "mamadera",
      "chupete",
      "apilable",
      "primeras formas",
      "piramide",
      "trompita",
      "gusanito",
      "musical",
      "xilofon",
      "maraca",
    ],
  },
  {
    slug: "aire-libre",
    palabras: [
      "nerf",
      "x-shot",
      "pistola",
      "pileta",
      "inflable",
      "buceo",
      "hamaca",
      "tobogan",
      "calesita",
      "patin",
      "monopatin",
      "casco",
      "pelota",
      "arco futbol",
      "bicicleta",
      "basketball",
      "caballito",
      "mecedora",
      "balde",
      "carretilla",
      "agua",
      "r/c",
      "shot",
    ],
  },
];

const PALABRAS_GENERALES = [
  {
    slug: "vehiculos",
    palabras: [
      "auto",
      "moto",
      "camion",
      "camioneta",
      "tren",
      "locomotora",
      "wagon",
      "avion",
      "barco",
      "pista",
      "grua",
      "guinche",
      "tractor",
      "excavadora",
      "volcador",
      "bus",
      "jeep",
      "kart",
      "cuatriciclo",
      "parking",
      "car wash",
      "estacion servicio",
      "hot wheels",
      "welly",
      "maisto",
      "monster jam",
      "metal machines",
      "die-cast",
      "pinypon action",
      "usb",
    ],
  },
  {
    slug: "juegos-de-mesa",
    palabras: [
      "monopoly",
      "domino",
      "ajedrez",
      "damas",
      "backgammon",
      "reversi",
      "ludo",
      "naipes",
      "cartas",
      "loteria",
      "bingo",
      "ruleta",
      "twister",
      "metegol",
      "puzzle",
      "rompecabezas",
      "juego de",
      "uno",
      "oca",
      "hielo",
      "monos",
    ],
  },
  {
    slug: "munecas",
    palabras: [
      "muneca",
      "muneco",
      "bebota",
      "doll",
      "barbie",
      "pony",
      "polly",
      "lol omg",
      "dora la",
      "pinypon",
      "soldadito",
      "playmobil",
      "robot",
    ],
  },
  {
    slug: "construccion",
    palabras: [
      "rasti",
      "ladrillo",
      "construccion",
      "encastre",
      "lego",
      "constructor",
    ],
  },
  {
    slug: "arte",
    palabras: ["manualidad", "dibujo", "masa", "taller"],
  },
  {
    slug: "aire-libre",
    palabras: ["piscina", "patineta", "futbol", "sunca", "arco", "agua"],
  },
  {
    slug: "bebes",
    palabras: ["bebe", "baby"],
  },
];

// Paso 6: marcas de respaldo (solo si el nombre no dijo nada).
const MARCAS_RESPALDO = {
  DIMARE: "construccion",
  ANTEX: "juegos-de-mesa",
  DURAVIT: "vehiculos",
  "VEGHER PLAST": "aire-libre",
  "BRAVA KIDS": "aire-libre",
  RODALY: "aire-libre",
  MAPED: "libreria-comercial",
  HASBRO: "juegos-de-mesa",
  CAFFARO: "munecas",
  MATTEL: "munecas",
  "LIONELS ARGENTINA": "vehiculos",
  CALESITA: "bebes",
  RONDI: "bebes",
  RIVAPLAST: "bebes",
  WABRO: "munecas",
};

const CATEGORIA_POR_DEFECTO = "juegos-de-mesa";

function normalizarParaBuscar(texto) {
  return texto
    .toString()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// true si alguna palabra/frase aparece al comienzo de una palabra del nombre
function contieneAlguna(nombreNormalizado, palabras) {
  return palabras.some((palabra) =>
    new RegExp(`(^|[^a-z0-9])${escaparRegex(palabra)}`).test(nombreNormalizado),
  );
}

function primeraCategoria(nombreNormalizado, reglas) {
  for (const regla of reglas) {
    if (contieneAlguna(nombreNormalizado, regla.palabras)) return regla.slug;
  }
  return null;
}

function buscarMarcaEnDiccionario(marcaNormalizada, diccionario) {
  for (const [marcaConocida, categoria] of Object.entries(diccionario)) {
    if (marcaNormalizada === normalizarParaBuscar(marcaConocida)) {
      return categoria;
    }
  }
  return null;
}

export function categorizar(nombre, rubro, marca) {
  const rubroNormalizado = normalizarParaBuscar(rubro || "");
  if (rubroNormalizado.includes("libreria")) return "libreria-comercial";

  const nombreNormalizado = normalizarParaBuscar(nombre);
  const marcaNormalizada = normalizarParaBuscar(marca || "");

  // 2) línea de producto: solo mira la PRIMERA palabra del nombre
  const primeraPalabra = nombreNormalizado.split(/\s+/)[0] || "";
  for (const linea of LINEAS) {
    if (linea.palabras.includes(primeraPalabra)) return linea.slug;
  }

  // 3) palabras de peso (pisan a la marca)
  const dePeso = primeraCategoria(nombreNormalizado, PALABRAS_DE_PESO);
  if (dePeso) return dePeso;

  // 4) marcas 100% seguras
  const categoriaAbsoluta = buscarMarcaEnDiccionario(
    marcaNormalizada,
    MARCAS_ABSOLUTAS,
  );
  if (categoriaAbsoluta) return categoriaAbsoluta;

  // 5) palabras generales
  const general = primeraCategoria(nombreNormalizado, PALABRAS_GENERALES);
  if (general) return general;

  // 6) marca de respaldo
  const categoriaRespaldo = buscarMarcaEnDiccionario(
    marcaNormalizada,
    MARCAS_RESPALDO,
  );
  if (categoriaRespaldo) return categoriaRespaldo;

  return CATEGORIA_POR_DEFECTO;
}
// -----------------------------------------------------------------------
