// components/product/ProductCard.tsx
import type { Product } from "@/types/Product";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import AddToCartButton from "@/components/AddToCartButton";
import {
  calcularPorcentajeDescuento,
  formatearPrecio,
} from "@/lib/precios";

type ProductCardProps = {
  product: Product;
};

// Colores por categoría (clases completas, así Tailwind las detecta)
const acentos: Record<string, { chip: string; barra: string }> = {
  "juegos-de-mesa": {
    chip: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
    barra: "from-purple-500 to-fuchsia-500",
  },
  vehiculos: {
    chip: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    barra: "from-sky-500 to-cyan-400",
  },
  munecas: {
    chip: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
    barra: "from-pink-500 to-rose-400",
  },
  bebes: {
    chip: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
    barra: "from-teal-400 to-emerald-400",
  },
  construccion: {
    chip: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
    barra: "from-orange-500 to-amber-400",
  },
  arte: {
    chip: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
    barra: "from-indigo-500 to-violet-400",
  },
  "aire-libre": {
    chip: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
    barra: "from-green-500 to-lime-400",
  },
  "libreria-comercial": {
    chip: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    barra: "from-yellow-400 to-amber-400",
  },
};

const acentoDefault = {
  chip: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  barra: "from-red-500 to-orange-400",
};

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappMessage = encodeURIComponent(
    `Hola! Quisiera consultar por el producto ${product.nombre}.`,
  );
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${whatsappMessage}`;

  const categoria = categories.find(
    (item) => item.slug === product.categoriaTienda,
  );
  const acento = (categoria && acentos[categoria.slug]) || acentoDefault;
  const tienePrecio = product.precio > 0;
  const descuento = calcularPorcentajeDescuento();

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      {/* franja de color de la categoría */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${acento.barra}`} />

      {/* capa invisible: hace clickeable toda la card para ir al producto */}
      <Link
        href={`/producto/${product.slug}`}
        aria-label={`Ver ${product.nombre}`}
        className="absolute inset-0 z-10"
      />

      {/* zona de la imagen con fondo festivo */}
      <div className="fondo-festivo relative flex h-36 items-center justify-center overflow-hidden sm:h-56">
        <Image
          src={product.imagen}
          alt={product.nombre}
          width={350}
          height={350}
          className="max-h-28 w-auto object-contain drop-shadow-md transition duration-300 group-hover:scale-105 sm:max-h-48"
        />

        {/* cartel de descuento */}
        {tienePrecio && (
          <span className="absolute left-2 top-2 z-20 -rotate-3 rounded-lg bg-red-600 px-2 py-1 text-[11px] font-black leading-none text-white shadow-md sm:text-sm">
            {descuento}% OFF
          </span>
        )}

        {/* botón de WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Consultar por ${product.nombre} por WhatsApp`}
          className="absolute bottom-2 right-2 z-20 rounded-full bg-green-600 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg transition-all duration-300 hover:bg-green-700 sm:text-xs sm:opacity-0 sm:group-hover:opacity-100"
        >
          Consultar
        </a>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-4">
        {categoria && (
          <span
            className={`w-fit rounded-full px-2 py-0.5 text-[10px] font-bold sm:text-xs ${acento.chip}`}
          >
            {categoria.emoji} {categoria.name}
          </span>
        )}

        {product.marca && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
            {product.marca}
          </p>
        )}

        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-tight text-zinc-900 sm:text-base dark:text-white">
          {product.nombre}
        </h3>

        {tienePrecio ? (
          <div className="mt-auto pt-1">
            <p className="text-xl font-black leading-none text-red-600 sm:text-2xl dark:text-red-400">
              ${formatearPrecio(product.precio)}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-green-700 sm:text-xs dark:text-green-400">
              Efectivo o transferencia
            </p>
            <p className="mt-1 text-[11px] text-zinc-500 sm:text-xs dark:text-zinc-400">
              Lista ${formatearPrecio(product.precioLista ?? 0)}
            </p>
            <p className="mt-1.5 rounded-md bg-amber-50 px-1.5 py-1 text-[10px] font-semibold leading-tight text-amber-800 sm:text-xs dark:bg-amber-900/30 dark:text-amber-200">
              3 cuotas sin interés de ${formatearPrecio(product.cuota3 ?? 0)}
            </p>
          </div>
        ) : (
          <p className="mt-auto pt-1 text-base font-black text-red-600 sm:text-lg dark:text-red-400">
            Consultar precio
          </p>
        )}

        <AddToCartButton producto={product} />
      </div>
    </div>
  );
}
