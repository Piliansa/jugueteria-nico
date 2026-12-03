import type { Product } from "@/types/Product";
import SectionHeader from "@/components/common/SectionHeader";
import ProductCard from "@/components/product/ProductCard";

type ProductShelfProps = {
  eyebrow: string;
  title: string;
  products: Product[];
  titleColorClassName?: string;
};

export default function ProductShelf({
  eyebrow,
  title,
  products,
  titleColorClassName,
}: ProductShelfProps) {
  if (!products.length) return null;
  return (
    <section className="bg-zinc-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-5">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          titleColorClassName={titleColorClassName}
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
