"use client";

import Image from "next/image";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } =
    useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30 animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-default">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.1em]">
            Shopping Bag ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="text-text-secondary hover:text-text-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-text-primary focus:ring-offset-2"
            aria-label="Close cart"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1l16 16M17 1L1 17" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg width="48" height="48" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" className="text-text-tertiary mb-4">
                <path d="M4 5h12l1 14H3L4 5z" />
                <path d="M7 5V4a3 3 0 016 0v1" />
              </svg>
              <p className="text-text-secondary text-sm mb-4">Your bag is empty</p>
              <button
                onClick={closeCart}
                className="text-[13px] font-medium uppercase tracking-[0.1em] text-text-primary hover:text-accent-hover transition-colors duration-200"
              >
                Continue Shopping →
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-24 flex-shrink-0 bg-secondary overflow-hidden">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-text-primary truncate">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-text-tertiary hover:text-text-primary transition-colors duration-200 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-text-primary focus:ring-offset-2"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M1 1l12 12M13 1L1 13" />
                        </svg>
                      </button>
                    </div>
                    <p className="text-sm text-text-secondary mt-0.5">
                      ${item.product.price}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-7 h-7 border border-border-default flex items-center justify-center text-text-secondary hover:border-border-hover hover:text-text-primary transition-colors duration-200 text-sm"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="text-sm text-text-primary w-4 text-center tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-7 h-7 border border-border-default flex items-center justify-center text-text-secondary hover:border-border-hover hover:text-text-primary transition-colors duration-200 text-sm"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border-default px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] uppercase tracking-[0.08em] text-text-secondary">
                Subtotal
              </span>
              <span className="text-base font-medium text-text-primary tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-[12px] text-text-tertiary">
              Shipping and taxes calculated at checkout.
            </p>
            <button className="w-full bg-text-primary text-white text-[13px] font-medium uppercase tracking-[0.1em] py-4 hover:bg-accent-hover transition-colors duration-200">
              Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full text-center text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
