"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const heroImages = [
  "https://picsum.photos/seed/hero-jewelry1/1920/1080",
  "https://picsum.photos/seed/hero-jewelry2/1920/1080",
  "https://picsum.photos/seed/hero-jewelry3/1920/1080",
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      {/* Images with crossfade */}
      {heroImages.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt="Curated collection"
          fill
          priority={index === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
          <div className="animate-fade-up">
            <p className="text-white/80 text-[13px] uppercase tracking-[0.1em] mb-3">
              The Spring Collection
            </p>
            <h1 className="font-heading text-white text-[32px] md:text-[56px] leading-[1.2] mb-6 max-w-lg">
              Timeless Elegance, Reimagined
            </h1>
            <a
              href="#shop"
              className="inline-block bg-white text-text-primary text-[13px] font-medium uppercase tracking-[0.1em] px-8 py-4 hover:bg-white/90 transition-colors duration-200"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
