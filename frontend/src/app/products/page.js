"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { FiSearch } from "react-icons/fi";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import SectionHeading from "@/components/SectionHeading";
import { searchProducts, storefront } from "@/lib/mock-store";

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));

  const results = searchProducts({
    search: search || searchParams.get("search") || "",
    category: category || searchParams.get("category") || "",
    page,
    limit: 9,
  });

  const updateQuery = (nextPage = 1) => {
    const params = new URLSearchParams();
    if (search.trim()) {
      params.set("search", search.trim());
    }
    if (category) {
      params.set("category", category);
    }
    if (nextPage > 1) {
      params.set("page", String(nextPage));
    }
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <SectionHeading
        title="All Products"
        subtitle="Browse active products with backend-style search and pagination behavior."
      />

      <div className="mt-10 grid gap-4 rounded-[2rem] border border-[var(--glass-border)] bg-white/75 p-4 shadow-[0_18px_40px_rgba(183,146,87,0.08)] backdrop-blur-xl lg:grid-cols-[1.4fr_0.8fr_auto]">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by product name"
          startContent={<FiSearch className="text-[var(--text-secondary)]" />}
          classNames={{
            inputWrapper: "bg-white/85 border border-[var(--glass-border)]",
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
          onClick={() => updateQuery(1)}
          className="bg-[var(--accent-primary)] font-semibold text-black"
        >
          Search
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
        <p>
          Showing {results.items.length} of {results.total} products
        </p>
        <p>3-column grid on desktop, responsive down to mobile.</p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {results.items.map((product, index) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {results.items.length === 0 ? (
        <div className="mt-16 rounded-[2rem] border border-[var(--glass-border)] bg-white/70 p-12 text-center text-[var(--text-secondary)]">
          No products match your current search.
        </div>
      ) : null}

      {results.totalPages > 1 ? (
        <div className="mt-12">
          <Pagination
            currentPage={page}
            totalPages={results.totalPages}
            onPageChange={(nextPage) => {
              setPage(nextPage);
              updateQuery(nextPage);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
