"use client";

import { useProducts } from "@/store/productsStore";
import ProductCard from "@/components/custom/ProductCard";

export default function Products() {
  const products = useProducts((state) => state.products);

  // Optional: Add a nice heading with animation or style
  return (
    <section className="py-16 px-6 md:py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our curated collection of premium gadgets designed for the
            future.
          </p>
        </div>

        {/* Products Grid */}
        {products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <ProductCard key={i} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
