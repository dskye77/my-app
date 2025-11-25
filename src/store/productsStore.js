import { create } from "zustand";

export const useProducts = create((set) => ({
  products: [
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
    {
      id: 4,
      name: "Samsung S24 Ultra",
      description: `The Samsung S24 Ultra features a stunning 6.8-inch AMOLED display,
         a powerful Snapdragon 8 Gen 3 processor, and a versatile quad-camera
          setup for capturing every moment in incredible detail.`,
      src: "/images/products/s24.png",
      alt: "Samsung S24 Ultra",
    },
    {
      id: 5,
      name: "iPhone 17 Pro Max",
      description: `Experience the future with the iPhone 17 Pro Max, boasting a
          sleek design, A18 Bionic chip, and an advanced triple-camera system
          that takes mobile photography to new heights.`,
      src: "/images/products/i17.png",
      alt: "iPhone 17 Pro Max",
    },
    {
      id: 6,
      name: "One Plus 15",
      description: `The One Plus 15 combines speed and style with its 6.7-inch Fluid
          AMOLED display, Snapdragon 8 Gen 3 processor, and a
          Hasselblad-tuned camera system for stunning photos.`,
      src: "/images/products/Oplus.png",
      alt: "One Plus 15",
    },
    {
      id: 7,
      name: "Samsung S24 Ultra",
      description: `The Samsung S24 Ultra features a stunning 6.8-inch AMOLED display,
         a powerful Snapdragon 8 Gen 3 processor, and a versatile quad-camera
          setup for capturing every moment in incredible detail.`,
      src: "/images/products/s24.png",
      alt: "Samsung S24 Ultra",
    },
    {
      id: 8,
      name: "iPhone 17 Pro Max",
      description: `Experience the future with the iPhone 17 Pro Max, boasting a
          sleek design, A18 Bionic chip, and an advanced triple-camera system
          that takes mobile photography to new heights.`,
      src: "/images/products/i17.png",
      alt: "iPhone 17 Pro Max",
    },
    {
      id: 9,
      name: "One Plus 15",
      description: `The One Plus 15 combines speed and style with its 6.7-inch Fluid
          AMOLED display, Snapdragon 8 Gen 3 processor, and a
          Hasselblad-tuned camera system for stunning photos.`,
      src: "/images/products/Oplus.png",
      alt: "One Plus 15",
    },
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
  ],
  setProducts: (newProducts) => set({ products: newProducts }),
}));
