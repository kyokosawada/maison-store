import SectionReveal from "./SectionReveal";

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="10" width="24" height="14" rx="2" />
        <path d="M18 10V8a4 4 0 00-8 0v2" />
        <circle cx="14" cy="18" r="2" />
      </svg>
    ),
    title: "Secure Checkout",
    description: "256-bit SSL encryption",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 16h4l3-10h6l3 10h4" />
        <circle cx="8" cy="22" r="2" />
        <circle cx="20" cy="22" r="2" />
      </svg>
    ),
    title: "Free Shipping",
    description: "On orders over $75",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 4l-4 8h8L8 4z" />
        <path d="M20 4l-4 8h8l-4-8z" />
        <path d="M14 14l-4 8h8l-4-8z" />
      </svg>
    ),
    title: "Ethically Sourced",
    description: "Responsibly crafted materials",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 14a11 11 0 0122 0 11 11 0 01-22 0z" />
        <path d="M14 3v5M14 20v5M8 8l3 3M17 17l3 3" />
      </svg>
    ),
    title: "14-Day Returns",
    description: "Hassle-free exchanges",
  },
];

export default function BrandValues() {
  return (
    <section className="py-12 md:py-16 border-y border-border-default">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="flex justify-center mb-3 text-text-secondary">
                  {value.icon}
                </div>
                <h3 className="text-[13px] font-medium uppercase tracking-[0.08em] text-text-primary mb-1">
                  {value.title}
                </h3>
                <p className="text-[12px] text-text-tertiary">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
