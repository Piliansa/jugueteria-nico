import Image from "next/image";
import Link from "next/link";
import ProductSearch from "@/components/layout/ProductSearch";
import ThemeToggle from "@/components/common/ThemeToggle";
import CartLink from "@/components/CartLink";

type HeaderProps = {
  // en el catálogo el buscador va debajo del título, así que acá se esconde
  ocultarBuscador?: boolean;
};

export default function Header({ ocultarBuscador = false }: HeaderProps) {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center">
        <Link href="/" className="shrink-0" aria-label="Ir al inicio">
          <Image
            src="/logo.png"
            alt="Juguetería Nico"
            width={160}
            height={70}
            priority
            className="h-auto w-[160px]"
          />
        </Link>
        <CartLink/>
        {ocultarBuscador ? (
          <div aria-hidden="true" className="hidden flex-1 lg:block" />
        ) : (
          <ProductSearch />
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
