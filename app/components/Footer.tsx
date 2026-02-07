const footerLinks = {
  Shop: ["Necklaces", "Earrings", "Rings", "Bracelets", "New Arrivals", "Best Sellers"],
  Help: ["FAQ", "Shipping & Delivery", "Returns & Exchanges", "Size Guide", "Contact Us"],
  About: ["Our Story", "Sustainability", "Press", "Careers"],
  Legal: ["Privacy Policy", "Terms of Service", "Accessibility"],
};

const paymentIcons = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"];

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border-default">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.08em] text-text-primary mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] text-text-secondary hover:text-text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border-default flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="font-heading text-xl text-text-primary">Maison</span>
            <span className="text-[12px] text-text-tertiary">
              &copy; {new Date().getFullYear()} Maison. All rights reserved.
            </span>
          </div>

          {/* Payment icons */}
          <div className="flex items-center gap-3">
            {paymentIcons.map((icon) => (
              <span
                key={icon}
                className="text-[11px] text-text-tertiary border border-border-default rounded px-2 py-1"
              >
                {icon}
              </span>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a href="#" className="text-text-tertiary hover:text-text-primary transition-colors duration-200" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="1" width="16" height="16" rx="4" />
                <circle cx="9" cy="9" r="4" />
                <circle cx="14" cy="4" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* Pinterest */}
            <a href="#" className="text-text-tertiary hover:text-text-primary transition-colors duration-200" aria-label="Pinterest">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="9" cy="9" r="8" />
                <path d="M7 14c1-4 1-5 2-8M6 10h5" />
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="#" className="text-text-tertiary hover:text-text-primary transition-colors duration-200" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 2l6.5 7M9.5 10L16 16M2 16l5.5-5.5M16 2l-5.5 5.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
