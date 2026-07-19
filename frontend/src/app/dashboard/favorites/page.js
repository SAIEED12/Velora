"use client";

import Link from "next/link";
import { getFavorites } from "@/lib/local-store";
import { getProductById, formatCurrency } from "@/lib/mock-store";

export default function FavoritesPage() {
  const favorites = getFavorites()
    .map((id) => getProductById(id))
    .filter(Boolean);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Favorites
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Saved dresses you can revisit later.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-[1.75rem] border border-white/10 bg-black/15 p-10 text-center text-[var(--text-on-light-muted)]">
          No favorites found.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map((product) => (
            <article
              key={product.id}
              className="glass overflow-hidden rounded-[1.75rem] border border-white/10"
            >
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-5">
                <h2 className="text-xl font-semibold text-[var(--text-on-light)]">{product.title}</h2>
                <p className="mt-2 text-sm text-[var(--text-on-light-muted)]">{product.category}</p>
                <p className="mt-4 text-lg font-semibold text-[var(--accent-primary)]">
                  {formatCurrency(product.price)}
                </p>
                <Link
                  href={`/products/${product.id}`}
                  className="mt-5 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-[var(--text-on-light)]"
                >
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
