"use client";

// Ícono de carrito para el header. Muestra la cantidad total de productos
// (sumando cantidades, no solo productos distintos) y lleva a /carrito.

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartLink() {
  const { cantidadTotal } = useCart();

  return (
    <Link
      href="/carrito"
      aria-label={`Ver carrito (${cantidadTotal} productos)`}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-2xl transition hover:bg-red-100"
    >
      🛒
      {cantidadTotal > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
          {cantidadTotal}
        </span>
      )}
    </Link>
  );
}
