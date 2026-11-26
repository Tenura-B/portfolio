import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProductsHero from "@/components/ui/products/ProductsHero";
import ProductsList from "@/components/ui/products/ProductsList";

export const metadata: Metadata = {
  title: "My Products | Tenura Wijesooriya",
  description:
    "Products built by Tenura Wijesooriya — each one born from a real problem, designed in Figma and built in code.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ProductsHero />
      <ProductsList />
      <Footer />
    </main>
  );
}
