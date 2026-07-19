"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiTruck,
  FiRefreshCcw,
  FiShield,
  FiStar,
  FiArrowRight,
} from "react-icons/fi";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import {
  featuredReviews,
  formatCurrency,
  getFeaturedProducts,
  products as storeProducts,
  storefront,
} from "@/lib/mock-store";

const categoryCards = [
  {
    name: "Party Wear",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Casual",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Traditional",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Mens Wear",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const featuredProducts = getFeaturedProducts();
  const mensEdit = storeProducts.filter((product) => product.category === "Mens Wear").slice(0, 2);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (search.trim()) {
      params.set("search", search.trim());
    }
    if (category) {
      params.set("category", category);
    }
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(255,252,246,0.98),rgba(247,242,234,0.94))]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(184,159,112,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(216,188,134,0.18),_transparent_30%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-10" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 py-24 md:px-8 lg:min-h-[88vh] lg:flex-row lg:items-center lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[var(--text-secondary)]">
              <FiStar />
              Premium Dress Collection
            </span>
            <h1 className="heading-playfair text-5xl font-bold leading-tight text-[var(--text-primary)] md:text-7xl lg:text-8xl">
              Elegance for every ceremony, dinner, and day out.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)] md:text-xl">
              {storefront.brand.tagline} Shop curated looks, save favorites, and
              move from browsing to checkout with a clear bKash or WhatsApp
              workflow.
            </p>

            <div className="mt-10 grid gap-4 rounded-3xl border border-[var(--glass-border)] bg-white/75 p-4 shadow-2xl shadow-[rgba(183,146,87,0.12)] backdrop-blur-xl md:grid-cols-[1.4fr_1fr_auto]">
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by product name or category"
                startContent={<FiSearch className="text-[var(--text-secondary)]" />}
                variant="flat"
                classNames={{
                  inputWrapper:
                    "bg-white/85 border border-[var(--glass-border)] shadow-none",
                  input: "text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]",
                }}
              />
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-h-12 rounded-2xl border border-[var(--glass-border)] bg-white/85 px-4 text-[var(--text-primary)] outline-none"
              >
                <option value="">All Categories</option>
                {storefront.categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <Button
                size="lg"
                onClick={handleSearch}
                className="bg-[var(--accent-primary)] font-semibold text-black"
              >
                Explore
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              <span className="rounded-full border border-[var(--glass-border)] bg-white/60 px-4 py-2">
                In stock featured styles
              </span>
              <span className="rounded-full border border-[var(--glass-border)] bg-white/60 px-4 py-2">
                Search, cart, checkout, and dashboard
              </span>
              <span className="rounded-full border border-[var(--glass-border)] bg-white/60 px-4 py-2">
                Track orders visually
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid flex-1 gap-4 md:grid-cols-2 lg:max-w-xl"
          >
            <div className="glass rounded-3xl border border-[var(--glass-border)] p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                Starting from
              </p>
              <p className="heading-playfair mt-3 text-5xl font-bold text-[var(--accent-primary)]">
                {formatCurrency(3200)}
              </p>
              <p className="mt-3 text-[var(--text-secondary)]">
                Seasonal offers for dresses that feel polished without feeling
                overdone.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-[var(--glass-border)] shadow-[0_20px_50px_rgba(183,146,87,0.15)]">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80"
                alt="Velora collection"
                className="h-full min-h-72 w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Built around comfort, confidence, and a smooth shopping experience."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {storefront.features.map((feature, index) => {
            const icons = {
              sparkles: FiStar,
              truck: FiTruck,
              refresh: FiRefreshCcw,
              shield: FiShield,
            };
            const Icon = icons[feature.icon];
            return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass flex h-full flex-col rounded-3xl border border-[var(--glass-border)] p-6 text-center"
            >
              <Icon className="mx-auto text-3xl text-[var(--accent-primary)]" />
              <h3 className="heading-playfair mt-4 text-2xl font-semibold text-[var(--text-primary)]">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                {feature.description}
              </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          title="Featured Products"
          subtitle="Twelve in-stock styles, curated from the same data that powers the storefront."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.slice(0, 12).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-white/70 px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            View all products
            <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          title="Men's Edit"
          subtitle="Tailored looks for weddings, celebrations, and refined everyday wear."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {mensEdit.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          title="Trending Categories"
          subtitle="Quick entry points for shoppers who know what they want."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categoryCards.map((item) => (
            <motion.button
              key={item.name}
              type="button"
              onClick={() => router.push(`/products?category=${encodeURIComponent(item.name)}`)}
              className="group relative min-h-80 overflow-hidden rounded-[2rem] border border-[var(--glass-border)] text-left"
              whileHover={{ y: -4 }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--text-on-dark-muted)]">
                  Category
                </p>
                <h3 className="heading-playfair mt-2 text-3xl font-semibold text-[var(--text-on-light)]">
                  {item.name}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="rounded-[2rem] border border-[var(--glass-border)] bg-[linear-gradient(135deg,rgba(255,252,246,0.96),rgba(239,228,213,0.96))] p-8 shadow-[0_22px_60px_rgba(183,146,87,0.12)] md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
              <div>
                <h2 className="heading-playfair text-4xl font-bold text-[var(--accent-gold)] md:text-5xl">
                  Seasonal offers that feel special.
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
                  Refresh your wardrobe with limited-time styles, best sellers,
                  and new arrivals that are ready for your next event.
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-3xl border border-[var(--glass-border)] bg-white/70 p-6">
                <div className="flex items-center gap-3 text-[var(--text-primary)]">
                  <FiStar className="text-[var(--accent-gold)]" />
                  <span>Manual payment flow with bKash transaction confirmation</span>
                </div>
                <div className="flex items-center gap-3 text-[var(--text-primary)]">
                  <FiStar className="text-[var(--accent-gold)]" />
                  <span>WhatsApp order confirmation for fast communication</span>
                </div>
                <div className="flex items-center gap-3 text-[var(--text-primary)]">
                  <FiStar className="text-[var(--accent-gold)]" />
                  <span>Responsive cards and equal-height layouts throughout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHeading
          title="Customer Reviews"
          subtitle="A few highlights from shoppers who already found their look."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredReviews.slice(0, 4).map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass flex h-full flex-col rounded-3xl border border-[var(--glass-border)] p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">{review.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{review.date}</p>
                </div>
                <div className="flex items-center gap-1 text-[var(--accent-gold)]">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <FiStar
                      key={starIndex}
                      className={starIndex < review.rating ? "fill-current" : "text-[var(--text-secondary)]/25"}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-7 text-[var(--text-secondary)]">
                &quot;{review.comment}&quot;
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
