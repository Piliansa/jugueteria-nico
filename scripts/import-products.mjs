// scripts/import-products.mjs
//
// Lee el Excel exportado de Apollo GesCom y actualiza la tabla "products" en
// Supabase. La categoría de cada producto para el menú de la web se decide en
// scripts/categorizar.mjs (ahí está explicado el orden de las reglas).
//
// Cómo lo corrés (cada vez que cambian precios/stock):
//   1) Exportá el Excel desde Apollo GesCom, guardalo como productos.xlsx en scripts/.
//   2) node scripts/import-products.mjs
//
// Instalación (una sola vez): npm install xlsx @supabase/supabase-js dotenv

import xlsx from "xlsx";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { categorizar } from "./categorizar.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

config({ path: ".env.local" });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXCEL_PATH = path.join(__dirname, "productos.xlsx");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

// La lógica de categorías está en scripts/categorizar.mjs

function normalizeSlugPart(text) {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function limpiarNombre(nombreCrudo) {
  return nombreCrudo
    .toString()
    .replace(/\*+/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

function limpiarClaves(rowCrudo) {
  const limpio = {};
  for (const [key, value] of Object.entries(rowCrudo)) {
    limpio[key.trim()] = value;
  }
  return limpio;
}

function readExcelRows() {
  const workbook = xlsx.readFile(EXCEL_PATH);
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

  const filasCrudas = xlsx.utils.sheet_to_json(firstSheet, { header: 1 });
  const indiceEncabezado = filasCrudas.findIndex((fila) =>
    fila.some((celda) => celda?.toString().trim() === "Código"),
  );

  if (indiceEncabezado === -1) {
    throw new Error(
      'No encontré una fila con la columna "Código" en el Excel.',
    );
  }

  return xlsx.utils.sheet_to_json(firstSheet, {
    defval: "",
    range: indiceEncabezado,
  });
}

function mapRowToProduct(rowCrudo) {
  const row = limpiarClaves(rowCrudo);

  const valorML = (row["ML"] ?? "").toString().trim().toUpperCase();
  if (valorML !== "S") return null;

  const codigo = row["Código"]?.toString().trim();
  const nombreCrudo = row["Artículo"];
  if (!codigo || !nombreCrudo) return null;

  const nombre = limpiarNombre(nombreCrudo);
  const rubro = (row["Rubro"] || "JUGUETERIA").toString().trim();
  const marca = (row["Marca"] || "").toString().trim();

  return {
    codigo,
    nombre,
    slug: normalizeSlugPart(nombre) + "-" + normalizeSlugPart(codigo),
    marca,
    categoria: rubro,
    categoria_tienda: categorizar(nombre, rubro, marca),
    descripcion: "",
    edad: "Consultar",
    precio: Math.round(Number(row["Final $"]) || 0),
    stock: Math.floor(Number(row["Existencia"]) || 0),
    codigo_barras: row["Cod. Barras"]
      ? row["Cod. Barras"].toString().trim()
      : null,
  };
}

async function main() {
  console.log("Leyendo Excel...");
  const rows = readExcelRows();
  console.log(`  ${rows.length} filas encontradas.`);

  const products = rows.map(mapRowToProduct).filter(Boolean);
  console.log("PRIMEROS PRODUCTOS:");
  console.log(products.slice(0, 10));
  console.log(
    `  ${products.length} productos habilitados (ML = "S") para importar.`,
  );

  if (products.length === 0) {
    console.log(
      "No hay nada para importar. Encabezados detectados en la primera fila de datos:",
    );
    console.log(Object.keys(rows[0] ?? {}));
    return;
  }

  const { data, error } = await supabase
    .from("products")
    .upsert(products, { onConflict: "codigo" })
    .select("codigo, nombre");

  if (error) {
    console.error("Error al importar:", error.message);
    process.exit(1);
  }

  console.log(
    `Listo. ${data.length} productos actualizados/creados en Supabase.`,
  );
}

main();
