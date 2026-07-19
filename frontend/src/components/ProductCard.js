"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { formatCurrency } from "@/lib/mock-store";

export default function ProductCard({ product, onAddToCart, onToggleFavorite }) {
  const [isHovered, setIsHovered] = useState(false);
  const id = product.id || product._id;
  const title = product.title || product.name;
  const image = product.images?.[0] || product.image || "/placeholder-dress.jpg";
  const price = Number(product.price || 0);
  const discountPrice =
    product.discountPrice !== null && product.discountPrice !== undefined
      ? Number(product.discountPrice)
      : null;
  const displayPrice = discountPrice && discountPrice < price ? discountPrice : price;
  const isOutOfStock = product.inStock === false || Number(product.stock || 0) <= 0;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glass group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[var(--glass-border)] shadow-[0_30px_80px_rgba(31,24,20,0.12)]">
        <div className="absolute left-3 top-3 z-20 flex flex-col gap-2">
          <Chip size="sm" className="bg-[var(--accent-primary)] text-black">
            {product.category}
          </Chip>
          {discountPrice && discountPrice < price ? (
            <Chip size="sm" color="danger" className="text-xs font-semibold">
              Sale
            </Chip>
          ) : null}
        </div>

        <button
          type="button"
          className="absolute right-3 top-3 z-20 rounded-full bg-white/70 p-2 text-[var(--text-primary)] backdrop-blur-md transition-colors hover:text-red-500"
          onClick={(event) => {
            event.preventDefault();
            onToggleFavorite?.(id);
          }}
        >
          <FiHeart size={16} fill={product.isFavorite ? "currentColor" : "none"} />
        </button>

        <div className="relative h-80 overflow-hidden">
          <img
            alt={title}
            src={image}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent opacity-90" />
          {isOutOfStock ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/65 backdrop-blur-sm">
              <span className="rounded-full border border-[var(--glass-border)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Out of stock
              </span>
            </div>
          ) : null}

          {onAddToCart ? (
            <div
              className={`absolute bottom-0 left-0 w-full p-4 transition-transform duration-300 ${
                isHovered && !isOutOfStock ? "translate-y-0" : "translate-y-full"
              }`}
            >
              <Button
                className="w-full bg-[var(--accent-primary)] font-semibold text-black shadow-lg shadow-black/20"
                startContent={<FiShoppingCart />}
                onClick={(event) => {
                  event.preventDefault();
                  onAddToCart(product);
                }}
              >
                Add to cart
              </Button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-3 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(236,226,211,0.94))] p-5">
          <Link href={`/products/${id}`} className="group">
            <h3 className="line-clamp-2 text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
              {title}
            </h3>
          </Link>
          <p className="line-clamp-2 text-sm leading-6 text-[var(--text-secondary)]">
            {product.description}
          </p>

          <div className="mt-auto flex items-center gap-3">
            <span className="text-lg font-bold text-[var(--accent-primary)]">
              {formatCurrency(displayPrice)}
            </span>
            {discountPrice && discountPrice < price ? (
              <span className="text-sm text-[var(--text-secondary)] line-through">
                {formatCurrency(price)}
              </span>
            ) : null}
          </div>

          <Link href={`/products/${id}`}>
            <Button
              variant="bordered"
              className="mt-1 w-full border-[var(--glass-border)] bg-white/90 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              View details
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
