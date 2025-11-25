import React from "react";
import Image from "next/image";
import IphoneImage from "../../../public/images/iphoneHero.png";

import Section from "../ui/Section";

export default function Hero() {
  return (
    <Section type={0}>
      {/* Phone Image */}
      <div className="absolute right-0 top-0-translate-y-1/2 rotate-12 z-10 w-[500px] md:w-[600px] pointer-events-none">
        <Image
          src={IphoneImage}
          alt="iPhone hero image"
          className="object-contain opacity-90"
          priority
        />
      </div>

      {/* Text Content */}
      <div className="flex justify-center items-center h-full px-6 text-center">
        <div className="max-w-2xl z-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Welcome to GadgetZone
          </h1>

          <p className="text-lg md:text-xl opacity-80 font-medium">
            Discover cutting-edge gadgets that redefine innovation. Premium
            quality, exceptional performance, unmatched design.
          </p>
        </div>
      </div>
    </Section>
  );
}
