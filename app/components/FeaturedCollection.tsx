"use client";

import ProductCard from "./ProductCard";
import { products } from "../data/products";
import SectionReveal from "./SectionReveal";

export default function FeaturedCollection() {
  const newArrivals = products.filter((p) => p.collection === "new-arrivals");

  return (
    <section id="shop" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-[24px] md:text-[40px] text-text-primary leading-[1.2] mb-3">
              New Arrivals
            </h2>
            <p className="text-text-secondary text-[15px] leading-[1.7]">
              Discover the latest additions to our collection
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger-children">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-text-primary hover:gap-3 transition-all duration-200 group"
          >
            View All
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
