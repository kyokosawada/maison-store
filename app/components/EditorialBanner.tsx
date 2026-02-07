import Image from "next/image";
import SectionReveal from "./SectionReveal";

export default function EditorialBanner() {
  return (
    <section id="about" className="bg-secondary">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="relative w-full md:w-[60%] aspect-[4/3] md:aspect-auto md:min-h-[500px]">
              <Image
                src="https://picsum.photos/seed/editorial-craft/1200/800"
                alt="The art of craftsmanship"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="w-full md:w-[40%] flex items-center px-6 md:px-12 lg:px-16 py-12 md:py-16">
              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-text-tertiary mb-4">
                  Our Story
                </p>
                <h2 className="font-heading text-[24px] md:text-[32px] text-text-primary leading-[1.2] mb-5">
                  Crafted with Intention
                </h2>
                <p className="text-[15px] text-text-secondary leading-[1.7] mb-8 max-w-[560px]">
                  Every piece in our collection is designed with purpose and made
                  to last. We partner with skilled artisans who share our
                  commitment to quality, using ethically sourced materials to create
                  jewelry that tells a story.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-text-primary hover:gap-3 transition-all duration-200 group"
                >
                  Learn More
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
