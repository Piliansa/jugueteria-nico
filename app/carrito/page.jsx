import CartView from "@/components/cart/CartView";
import CategoriesNav from "@/components/layout/CategoriesNav";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";

export const metadata = {
  title: "Tu carrito | Juguetería Nico",
};

export default function CarritoPage() {
  return (
    <>
      <TopBar />
      <Header />
      <CategoriesNav />
      <main className="flex-1">
        <CartView />
      </main>
      <Footer />
    </>
  );
}
