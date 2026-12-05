import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import CategoriesNav from "@/components/layout/CategoriesNav";
import AvisoCatalogo from "@/components/common/AvisoCatalogo";
import PromoStrip from "@/components/common/PromoStrip";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/lib/products";

export const revalidate = 300;

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = await getProductsByCategory(slug);

  return (
    <>
      <TopBar />
      <Header />
      <CategoriesNav />

      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-3 py-8 sm:px-5 sm:py-12">
          <PromoStrip />
          <div className="h-6" />
          <Link
            href="/catalogo"
            className="text-sm font-bold text-red-600 hover:text-red-700"
          >
            ← Volver al catálogo
          </Link>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-4xl">{category.emoji}</p>

              <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
                {category.name}
              </h1>

              <p className="mt-3 text-zinc-600 dark:text-zinc-300">
                Productos disponibles en esta categoría.
              </p>
            </div>

            <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
              {categoryProducts.length}{" "}
              {categoryProducts.length === 1 ? "producto" : "productos"}
            </p>
          </div>

          <AvisoCatalogo />

          {categoryProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <h2 className="text-xl font-bold text-zinc-900">
                Todavía no hay productos en esta categoría
              </h2>

              <p className="mt-2 text-zinc-600">
                Pronto vamos a cargar novedades.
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
