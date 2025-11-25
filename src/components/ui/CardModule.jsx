import React from "react";
import Image from "next/image";

// Map elevation levels to Tailwind shadows
const elevationMap = {
  0: "shadow-none",
  1: "shadow-sm",
  2: "shadow",
  3: "shadow-md",
  4: "shadow-lg",
  5: "shadow-xl",
  6: "shadow-2xl",
};

// ---------------------------
// Card
// ---------------------------
export const Card = ({
  children,
  className = "",
  variant = "elevation", // "elevation" | "outlined"
  elevation = 1,
  ...props
}) => {
  const base =
    "bg-white dark:bg-gray-800 rounded-lg overflow-hidden transition-all duration-300";

  const elevationStyle =
    variant === "outlined"
      ? "border border-gray-200 dark:border-gray-700 shadow-none"
      : elevationMap[elevation] || elevationMap[1];

  return (
    <div className={`${base} ${elevationStyle} ${className}`} {...props}>
      {children}
    </div>
  );
};

// ---------------------------
// CardHeader
// ---------------------------
export const CardHeader = ({ title, subheader, className = "" }) => (
  <div className={`px-6 py-4 ${className}`}>
    {title && (
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
    )}
    {subheader && (
      <p className="text-sm text-gray-600 dark:text-gray-400">{subheader}</p>
    )}
  </div>
);

// ---------------------------
// CardMedia
// ---------------------------
export const CardMedia = ({ src, alt = "", className = "" }) => (
  <div
    className={`relative w-full h-48 bg-gray-100 dark:bg-gray-700 flex items-center 
  justify-center ${className}`}
  >
    {src && (
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain"
        sizes="100vw"
      />
    )}
  </div>
);

// ---------------------------
// CardContent
// ---------------------------
export const CardContent = ({ children, className = "" }) => (
  <div className={`px-6 py-4 line-clamp-4 h-44 ${className}`}>{children}</div>
);

// ---------------------------
// CardActions
// ---------------------------
export const CardActions = ({ children, className = "" }) => (
  <div
    className={`px-6 py-3 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-2 ${className}`}
  >
    {children}
  </div>
);
