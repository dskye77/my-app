"use client";

import ProductCard from "@/components/custom/ProductCard";
import Section from "@/components/ui/Section";
import { useProducts } from "@/store/productsStore";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Latest() {
  const products = useProducts((state) => state.products);

  // Get the 3 latest products (assuming they're sorted by date or ID descending)
  const latestProducts = [...products]
    .sort(
      (a, b) => new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id)
    )
    .slice(0, 3);

  // Handle empty state gracefully
  if (!products.length) {
    return null; // or a skeleton loader
  }

  return (
    <Section type={1} overflow={true} height="auto" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Arrivals
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Be the first to experience tomorrow’s tech — available today.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {latestProducts.map((product) => (
            <div
              key={product.id}
              className="group animate-in fade-in slide-in-from-bottom-4 duration-700"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            View All Products
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
