"use client";

import { useState } from "react";
import SectionReveal from "./SectionReveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="bg-tertiary py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-heading text-[24px] md:text-[32px] text-text-primary leading-[1.2] mb-3">
              Stay in the Know
            </h2>
            <p className="text-text-secondary text-[15px] leading-[1.7] mb-8">
              Be the first to hear about new arrivals, exclusive offers, and
              styling inspiration.
            </p>

            {submitted ? (
              <div className="animate-fade-in">
                <p className="text-success text-[15px] font-medium">
                  Thank you for subscribing!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 border border-border-default bg-white px-4 py-3.5 text-[15px] text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-text-primary transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="bg-text-primary text-white text-[13px] font-medium uppercase tracking-[0.1em] px-8 py-3.5 hover:bg-accent-hover transition-colors duration-200 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-text-primary focus:ring-offset-2"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-[12px] text-text-tertiary mt-4">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
