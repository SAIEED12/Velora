"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { formatCurrency, placeholderImage } from "@/lib/mock-store";
import {
  getCart,
  removeCartItem,
  updateCartItem,
} from "@/lib/local-store";

export default function CartPage() {
  const [items, setItems] = useState(() => getCart());

  const syncCart = () => setItems(getCart());

  useEffect(() => {
    window.addEventListener("velora-cart-change", syncCart);
    return () => window.removeEventListener("velora-cart-change", syncCart);
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const delivery = items.length > 0 ? 250 : 0;
  const total = subtotal + delivery;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center md:px-8">
        <h1 className="heading-playfair text-4xl font-bold text-[var(--text-on-light)]">Your cart is empty</h1>
        <p className="mt-4 max-w-md text-[var(--text-on-light-muted)]">
          Add dresses from the home page or product listing and we will keep
          your order summary ready here.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-semibold text-black"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <h1 className="heading-playfair text-4xl font-bold text-[var(--text-on-light)] md:text-6xl">
        Shopping Cart
      </h1>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="glass card-accent grid gap-4 rounded-[2rem] border border-white/10 p-5 md:grid-cols-[110px_1fr_auto] shadow-[0_24px_80px_rgba(31,24,20,0.1)]"
            >
              <img
                src={item.image || placeholderImage}
                alt={item.title}
                className="h-28 w-28 rounded-2xl object-cover"
              />
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-[var(--text-on-light)]">{item.title}</h2>
                <p className="text-sm text-[var(--text-on-light-muted)]">
                  Size: {item.size} | Color: {item.color}
                </p>
                <p className="text-lg font-semibold text-[var(--accent-primary)]">
                  {formatCurrency(item.unitPrice)}
                </p>
              </div>
              <div className="flex flex-col items-start justify-between gap-3 md:items-end">
                <div className="flex items-center gap-2">
                  <Button
                    isIconOnly
                    variant="bordered"
                    className="border-white/10 text-[var(--text-on-light-muted)]"
                    onClick={() => {
                      updateCartItem(item.id, item.quantity - 1);
                      syncCart();
                    }}
                  >
                    <FiMinus />
                  </Button>
                  <span className="min-w-10 text-center text-lg font-semibold text-[var(--text-on-light)]">
                    {item.quantity}
                  </span>
                  <Button
                    isIconOnly
                    variant="bordered"
                    className="border-white/10 text-[var(--text-on-light-muted)]"
                    onClick={() => {
                      updateCartItem(item.id, item.quantity + 1);
                      syncCart();
                    }}
                  >
                    <FiPlus />
                  </Button>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm text-red-600"
                  onClick={() => {
                    removeCartItem(item.id);
                    syncCart();
                  }}
                >
                  <FiTrash2 />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="glass h-fit rounded-[2rem] border border-white/10 p-6 shadow-[0_28px_90px_rgba(31,24,20,0.12)]">
          <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
            Order Summary
          </h2>
          <div className="mt-6 space-y-4 border-b border-white/10 pb-6 text-[var(--text-on-light-muted)]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery</span>
              <span>{formatCurrency(delivery)}</span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between text-xl font-semibold text-[var(--text-on-light)]">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-gold)] px-6 py-3 font-semibold text-black shadow-[0_16px_35px_rgba(183,146,87,0.25)] transition-all hover:shadow-[0_18px_45px_rgba(183,146,87,0.32)]"
          >
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
