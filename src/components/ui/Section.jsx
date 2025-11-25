import React from "react";

export default function Section({
  children,
  className = "",
  type = 0,
  height = "600px",
  overflow = false,
}) {
  const baseStyles = `relative h-[${height}] ${
    overflow ? "" : "overflow-hidden"
  }`;
  const typeStyles = [
    "bg-gray-100 dark:bg-gray-950",
    "bg-white dark:bg-gray-900",
    "bg-gray-50 dark:bg-gray-800",
  ];
  return (
    <section className={` ${baseStyles} ${typeStyles[type]} ${className}`}>
      {children}
    </section>
  );
}
