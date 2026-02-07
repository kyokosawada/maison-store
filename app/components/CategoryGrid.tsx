import Image from "next/image";
import { categories } from "../data/products";
import SectionReveal from "./SectionReveal";

export default function CategoryGrid() {
  return (
    <section id="collections" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-[24px] md:text-[40px] text-text-primary leading-[1.2] mb-3">
              Shop by Category
            </h2>
            <p className="text-text-secondary text-[15px] leading-[1.7]">
              Find your perfect piece
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 stagger-children">
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href="#"
              className="group relative aspect-[4/3] overflow-hidden bg-secondary block"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <h3 className="text-white text-[13px] font-medium uppercase tracking-[0.1em]">
                  {cat.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
