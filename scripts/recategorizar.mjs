// scripts/recategorizar.mjs
//
// Vuelve a calcular la categoría (categoria_tienda) de los productos que YA
// están en Supabase, usando las reglas de scripts/categorizar.mjs. No toca
// precios, stock, imágenes ni nada más.
//
// Cómo se usa:
//   1) node scripts/recategorizar.mjs            -> solo MUESTRA qué cambiaría
//   2) node scripts/recategorizar.mjs --aplicar  -> guarda los cambios

import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { categorizar } from "./categorizar.mjs";

config({ path: ".env.local" });

const aplicar = process.argv.includes("--aplicar");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

async function main() {
  const { data, error } = await supabase
    .from("products")
    .select("codigo, nombre, marca, categoria, categoria_tienda");

  if (error) {
    console.error("Error leyendo productos:", error.message);
    process.exit(1);
  }

  const cambios = [];
  for (const p of data) {
    const nueva = categorizar(p.nombre, p.categoria, p.marca);
    if (nueva !== p.categoria_tienda) {
      cambios.push({ ...p, nueva });
    }
  }

  console.log(`${data.length} productos revisados, ${cambios.length} cambiarían.`);
  for (const c of cambios) {
    console.log(`  ${c.nombre} [${c.marca}]: ${c.categoria_tienda} -> ${c.nueva}`);
  }

  if (!aplicar) {
    console.log("\nNo se guardó nada. Para guardar: node scripts/recategorizar.mjs --aplicar");
    return;
  }

  let ok = 0;
  for (let i = 0; i < cambios.length; i += 20) {
    const tanda = cambios.slice(i, i + 20);
    const resultados = await Promise.all(
      tanda.map((c) =>
        supabase
          .from("products")
          .update({ categoria_tienda: c.nueva })
          .eq("codigo", c.codigo),
      ),
    );
    for (const r of resultados) {
      if (r.error) console.error("Error:", r.error.message);
      else ok++;
    }
  }
  console.log(`\nListo. ${ok} productos actualizados.`);
}

main();
