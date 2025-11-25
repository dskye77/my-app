import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat dark:bg-gray-900 overflow-hidden"
      style={{ backgroundImage: "url('/images/gb.png')" }}
    >
      {/* Phone Image - Floating on the right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-12 z-10 w-[500px] md:w-[600px] lg:w-[700px] pointer-events-none select-none">
        <Image
          src="/images/hero.png"
          alt="iPhone hero image"
          width={700}
          height={700}
          className="object-contain drop-shadow-2xl opacity-90"
          priority
          quality={95}
        />
      </div>

      {/* Text Content - Centered */}
      <div className="relative z-20 flex h-screen items-center justify-center px-6 text-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight text-white drop-shadow-lg">
            Welcome to GadgetZone
          </h1>

          <p className="text-lg md:text-xl font-medium text-white/80 drop-shadow-md">
            Discover cutting-edge gadgets that redefine innovation. Premium
            quality, exceptional performance, unmatched design.
          </p>
        </div>
      </div>
    </section>
  );
}
