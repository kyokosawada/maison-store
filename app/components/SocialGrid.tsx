"use client";

import Image from "next/image";
import SectionReveal from "./SectionReveal";

const socialImages = [
  "https://picsum.photos/seed/social1/600/600",
  "https://picsum.photos/seed/social2/600/600",
  "https://picsum.photos/seed/social3/600/600",
  "https://picsum.photos/seed/social4/600/600",
  "https://picsum.photos/seed/social5/600/600",
  "https://picsum.photos/seed/social6/600/600",
];

export default function SocialGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-10">
            <h2 className="font-heading text-[24px] md:text-[32px] text-text-primary leading-[1.2] mb-3">
              Follow @maison
            </h2>
            <p className="text-text-secondary text-[15px] leading-[1.7]">
              Join our community and share your style
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {socialImages.map((src, i) => (
            <a
              key={i}
              href="#"
              className="group relative aspect-square overflow-hidden bg-secondary block"
            >
              <Image
                src={src}
                alt={`Community photo ${i + 1}`}
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
