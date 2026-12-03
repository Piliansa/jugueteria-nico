import { calcularPorcentajeDescuento } from "@/lib/precios";

// Cinta de promoción para las páginas de catálogo y categorías
export default function PromoStrip() {
  const descuento = calcularPorcentajeDescuento();
  return (
    <div className="grid grid-cols-1 gap-2 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 p-3 text-center text-xs font-bold text-white shadow-md sm:grid-cols-3 sm:text-sm">
      <span>🎄 Felices Fiestas</span>
      <span>💵 {descuento}% OFF pagando en efectivo</span>
      <span>💳 Hasta 3 cuotas sin interés</span>
    </div>
  );
}
