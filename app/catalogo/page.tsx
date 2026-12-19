import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import CategoriesNav from "@/components/layout/CategoriesNav";
import AvisoCatalogo from "@/components/common/AvisoCatalogo";
import PromoStrip from "@/components/common/PromoStrip";
import ProductSearch from "@/components/layout/ProductSearch";
import OrdenarProductos from "@/components/common/OrdenarProductos";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";
import { getProducts } from "@/lib/products";
import { mezclarPriorizando } from "@/lib/mezclar";
import { leerOrden, ordenarProductos } from "@/lib/ordenar";

// La página se arma en cada visita: así el orden aleatorio cambia cada vez que
// alguien entra al catálogo (si se guardara en caché, todos verían el mismo orden).
export const dynamic = "force-dynamic";

type CatalogPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    orden?: string | string[];
  }>;
};

function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;

  const rawQuery = typeof params.q === "string" ? params.q.trim() : "";
  const query = normalizeText(rawQuery);
  const orden = leerOrden(params.orden);

  const products = await getProducts();

  const productsFiltrados = products.filter((product) => {
    const searchableText = normalizeText(
      `${product.nombre} ${product.marca} ${product.categoria} ${product.edad}`,
    );

    return searchableText.includes(query);
  });

  // Si la persona eligió un orden (precio, nombre), se respeta.
  // Si no: sin búsqueda, orden aleatorio con los productos con foto real primero
  // (los que muestran el regalo de relleno van al final);
  // con búsqueda, orden alfabético para recorrer fácil los resultados.
  const filteredProducts = orden
    ? ordenarProductos(productsFiltrados, orden)
    : query
    ? productsFiltrados
    : mezclarPriorizando(
        productsFiltrados,
        (product) => product.imagen !== "/products/placeholder.png",
      );

  return (
    <>
      <TopBar />
      <Header ocultarBuscador />
      <CategoriesNav />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-3 py-8 sm:px-5 sm:py-12">
          <PromoStrip />
          <div className="h-6" />
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-600">
            Juguetería Nico
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1
                id="catalogo"
                className="scroll-mt-4 text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl dark:text-white"
              >
                Catálogo
              </h1>

              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                {rawQuery
                  ? `Resultados para “${rawQuery}”`
                  : "Explorá todos nuestros productos."}
              </p>
            </div>

            <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "producto" : "productos"}
            </p>
          </div>

          {/* buscador a la vista, justo debajo del título */}
          <div className="mt-5 max-w-2xl">
            <ProductSearch key={rawQuery} valorInicial={rawQuery} grande />
            {rawQuery && (
              <Link
                href="/catalogo#catalogo"
                className="mt-2 inline-block text-sm font-bold text-red-600 hover:underline dark:text-red-400"
              >
                ✕ Quitar búsqueda y ver todo
              </Link>
            )}
          </div>

          <AvisoCatalogo />

          {filteredProducts.length > 0 ? (
            <>
              <OrdenarProductos
                rutaBase="/catalogo"
                valorActual={orden ?? ""}
                busqueda={rawQuery}
              />
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <h2 className="text-xl font-bold text-zinc-900">
                No encontramos productos
              </h2>

              <p className="mt-2 text-zinc-600">
                Probá buscar por marca, categoría o nombre.
              </p>

              <Link
                href="/catalogo"
                className="mt-6 inline-block rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
              >
                Ver todo el catálogo
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
