"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-3">
        {/* Sale badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-sale text-white text-[11px] font-medium uppercase tracking-wider px-2.5 py-1">
            {product.badge}
          </span>
        )}

        {/* Primary image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-opacity duration-300 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Hover image */}
        <Image
          src={product.imageAlt}
          alt={`${product.name} alternate view`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Add to Bag button - slides up on hover */}
        <button
          onClick={() => {
            addItem(product);
          }}
          className={`absolute bottom-0 left-0 right-0 bg-text-primary text-white text-[13px] font-medium uppercase tracking-[0.1em] py-3 transition-transform duration-300 hover:bg-accent-hover ${
            isHovered ? "translate-y-0" : "translate-y-full"
          }`}
        >
          Add to Bag
        </button>
      </div>

      {/* Product info */}
      <div>
        <h3 className="text-[15px] sm:text-base font-medium text-text-primary mb-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span
            className={`text-[15px] sm:text-base ${
              product.originalPrice ? "text-sale" : "text-text-primary"
            }`}
          >
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-[13px] sm:text-sm text-text-tertiary line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Color swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((color, i) => (
              <span
                key={i}
                className="w-3.5 h-3.5 rounded-full border border-border-default"
                style={{ backgroundColor: color }}
                aria-label={`Color option ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
