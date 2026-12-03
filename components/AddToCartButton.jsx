"use client";

// Botón de "Agregar al carrito". Se usa en la tarjeta o página de cada
// producto. Recibe el producto con la misma forma que ya tenés en Supabase.
//
// Ejemplo de uso:
//   <AddToCartButton producto={{ codigo: p.codigo, nombre: p.nombre, precio: p.precio }} />

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ producto }) {
  const { agregarProducto } = useCart();
  const [agregado, setAgregado] = useState(false);

  function handleClick() {
    agregarProducto(producto, 1);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  }

  // "relative z-20" lo pone por encima de la capa invisible que hace
  // clickeable toda la tarjeta, así el botón realmente funciona.
  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative z-20 mt-2 w-full rounded-xl px-3 py-2 text-xs font-bold text-white shadow transition active:scale-95 sm:text-sm ${
        agregado
          ? "bg-green-600"
          : "bg-red-600 hover:bg-red-700"
      }`}
    >
      {agregado ? "¡Agregado! ✓" : "🛒 Agregar al carrito"}
    </button>
  );
}
