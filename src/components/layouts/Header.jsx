"use client";

import React from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import { Menu } from "lucide-react";

export default function Header() {
  const nav = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];
  const pathname = usePathname();

  return (
    <div className="flex justify-between align-center w-full px-8 py-6 bg-black">
      <h1 className="text-2xl text-white">GadgetZone</h1>
      <nav className="hidden md:flex">
        <ul className={`gap-6 flex`}>
          {nav.map((item, index) => (
            <li
              key={index}
              className={`text-lg px-3 py-1.5 hover:underline rounded-md ${
                pathname === item.path ? "bg-white text-black " : "text-white"
              }`}
            >
              <Link href={item.path}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="md:hidden flex items-center">
        <Menu className="text-white" />
      </div>
    </div>
  );
}
