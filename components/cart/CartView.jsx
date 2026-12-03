"use client";

// Vista del carrito: lista de productos, cantidades, total y botón que
// arma el pedido y lo manda por WhatsApp al número del negocio.

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/config/site";
import { construirMensajePedido, construirUrlWhatsapp } from "@/lib/whatsapp";
import { formatearPrecio } from "@/lib/precios";

export default function CartView() {
  const {
    items,
    actualizarCantidad,
    quitarProducto,
    vaciarCarrito,
    total,
    cargado,
  } = useCart();

  // Mientras se lee el carrito guardado, no mostramos "vacío" por error
  if (!cargado) {
    return <div className="mx-auto max-w-3xl px-4 py-16" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-6xl">🧸</p>
        <h1 className="mt-4 font-heading text-3xl text-zinc-900 dark:text-white">
          Tu carrito está vacío
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Elegí tus juguetes favoritos y armamos el pedido juntos.
        </p>
        <Link
          href="/catalogo"
          className="mt-6 inline-block rounded-xl bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
        >
          Ver el catálogo
        </Link>
      </div>
    );
  }

  const mensaje = construirMensajePedido(items);
  const linkWhatsApp = construirUrlWhatsapp(mensaje, siteConfig.whatsapp);

  return (
    <div className="mx-auto max-w-3xl px-3 py-8 sm:px-5 sm:py-12">
      <h1 className="font-heading text-3xl text-zinc-900 dark:text-white">
        🛒 Tu carrito
      </h1>

      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li
            key={item.codigo}
            className="flex gap-3 rounded-2xl border border-zinc-100 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="fondo-festivo flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-24 sm:w-24">
              {item.imagen && (
                <Image
                  src={item.imagen}
                  alt={item.nombre}
                  width={120}
                  height={120}
                  className="max-h-16 w-auto object-contain sm:max-h-20"
                />
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                {item.slug ? (
                  <Link
                    href={`/producto/${item.slug}`}
                    className="line-clamp-2 text-sm font-bold text-zinc-900 hover:text-red-600 dark:text-white"
                  >
                    {item.nombre}
                  </Link>
                ) : (
                  <p className="line-clamp-2 text-sm font-bold text-zinc-900 dark:text-white">
                    {item.nombre}
                  </p>
                )}
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {item.precio > 0
                    ? `$${formatearPrecio(item.precio)} c/u`
                    : "Precio a consultar"}
                </p>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <button
                    type="button"
                    aria-label="Quitar uno"
                    onClick={() =>
                      actualizarCantidad(item.codigo, item.cantidad - 1)
                    }
                    className="h-8 w-8 text-lg font-bold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-zinc-900 dark:text-white">
                    {item.cantidad}
                  </span>
                  <button
                    type="button"
                    aria-label="Agregar uno"
                    onClick={() =>
                      actualizarCantidad(item.codigo, item.cantidad + 1)
                    }
                    className="h-8 w-8 text-lg font-bold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    +
                  </button>
                </div>

                <p className="font-black text-red-600 dark:text-red-400">
                  {item.precio > 0
                    ? `$${formatearPrecio(item.precio * item.cantidad)}`
                    : "—"}
                </p>

                <button
                  type="button"
                  onClick={() => quitarProducto(item.codigo)}
                  aria-label={`Quitar ${item.nombre}`}
                  className="text-xs font-semibold text-zinc-400 hover:text-red-600"
                >
                  Quitar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <span className="font-bold text-zinc-700 dark:text-zinc-200">
            Total en efectivo
          </span>
          <span className="text-2xl font-black text-red-600 dark:text-red-400">
            ${formatearPrecio(total)}
          </span>
        </div>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Los precios son pagando en efectivo o transferencia. Coordinamos
          pago, cuotas y entrega por WhatsApp.
        </p>

        <a
          href={linkWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block w-full rounded-xl bg-green-600 px-5 py-3 text-center font-bold text-white shadow transition hover:bg-green-700 active:scale-95"
        >
          Enviar pedido por WhatsApp
        </a>

        <button
          type="button"
          onClick={vaciarCarrito}
          className="mt-3 w-full text-center text-sm font-semibold text-zinc-500 hover:text-red-600"
        >
          Vaciar carrito
        </button>
      </div>
    </div>
  );
}
