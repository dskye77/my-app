// app/about/page.jsx

import Link from "next/link";

export const metadata = {
  title: "About • GadgetZone",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="max-w-3xl mx-auto px-6 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-8">
          About GadgetZone
        </h1>

        <div className="text-lg md:text-xl text-gray-700 dark:text-gray-300 space-y-6 leading-relaxed">
          <p>We love great tech. Simple as that.</p>
          <p>
            GadgetZone started because we were tired of fake products, slow
            shipping, and stores that don’t care after you buy.
          </p>
          <p>
            So we made a promise: only sell original gadgets, ship fast, and
            treat every customer like family.
          </p>
          <p>
            No tricks. No nonsense. Just the best tech, delivered to your door.
          </p>
        </div>

        <div className="mt-12">
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-medium rounded-lg hover:opacity-90 transition"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}
