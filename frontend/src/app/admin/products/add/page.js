"use client";

import { Button, Input } from "@heroui/react";

export default function AddProductPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Add Product
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Create new dress listings with title, price, sizes, stock, and images.
        </p>
      </div>

      <form className="glass space-y-4 rounded-[1.75rem] border border-white/10 p-6">
        <Input
          label="Product Title"
          classNames={{
            inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
            input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
          }}
        />
        <textarea
          rows="5"
          placeholder="Description"
          className="w-full rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 py-3 text-[var(--text-on-light)] outline-none placeholder:text-[var(--text-on-light-muted)]"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Category"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            label="Price"
            type="number"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Discount Price"
            type="number"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            label="Stock Quantity"
            type="number"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
        </div>
        <Input
          label="Available Sizes"
          placeholder="S, M, L, XL"
          classNames={{
            inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
            input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
          }}
        />
        <Input
          label="Images"
          placeholder="Comma-separated image URLs"
          classNames={{
            inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
            input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
          }}
        />
        <Button className="bg-[var(--accent-primary)] font-semibold text-black">Save Product</Button>
      </form>
    </div>
  );
}
