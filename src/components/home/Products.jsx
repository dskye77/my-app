import React from "react";

import {
  Card,
  CardHeader,
  CardContent,
  CardMedia,
  CardActions,
} from "@/components/ui/CardModule";

import Section from "../ui/Section";

export default function Latest() {
  const products = [
    {
      id: 1,
      name: "Samsung S24 Ultra",
      description: `The Samsung S24 Ultra features a stunning 6.8-inch AMOLED display,
         a powerful Snapdragon 8 Gen 3 processor, and a versatile quad-camera
          setup for capturing every moment in incredible detail.`,
      src: "/images/products/s24.png",
      alt: "Samsung S24 Ultra",
    },
    {
      id: 2,
      name: "iPhone 17 Pro Max",
      description: `Experience the future with the iPhone 17 Pro Max, boasting a
          sleek design, A18 Bionic chip, and an advanced triple-camera system
          that takes mobile photography to new heights.`,
      src: "/images/products/i17.png",
      alt: "iPhone 17 Pro Max",
    },
    {
      id: 3,
      name: "One Plus 15",
      description: `The One Plus 15 combines speed and style with its 6.7-inch Fluid
          AMOLED display, Snapdragon 8 Gen 3 processor, and a
          Hasselblad-tuned camera system for stunning photos.`,
      src: "/images/products/Oplus.png",
      alt: "One Plus 15",
    },
  ];

  return (
    <Section type={1} overflow={true} height="auto">
      <div className="w-full flex flex-col">
        <h2 className="text-4xl text-center my-8">Latest Arrivals</h2>
        <div className="flex flex-wrap justify-center">
          {products.map((product) => (
            <Card key={product.id} className="w-96 m-4">
              <CardMedia src={product.src} alt={product.alt} className="h-60" />
              <CardHeader title={product.name} />
              <CardContent>{product.description}</CardContent>
              <CardActions>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                  View Details
                </button>
              </CardActions>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
