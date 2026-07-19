"use client";

import { useParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { getProductById } from "@/lib/mock-store";

export default function EditProductPage() {
  const params = useParams();
  const product = getProductById(params.id);

  if (!product) {
    return (
      <div className="text-[var(--text-on-light-muted)]">Product not found.</div>
    );
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Edit Product
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">{product.title}</p>
      </div>

      <form className="glass space-y-4 rounded-[1.75rem] border border-white/10 p-6">
        <Input
          defaultValue={product.title}
          label="Product Title"
          classNames={{
            inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
            input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
          }}
        />
        <textarea
          rows="5"
          defaultValue={product.description}
          className="w-full rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 py-3 text-[var(--text-on-light)] outline-none placeholder:text-[var(--text-on-light-muted)]"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            defaultValue={product.category}
            label="Category"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            defaultValue={String(product.price)}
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
            defaultValue={String(product.discountPrice || "")}
            label="Discount Price"
            type="number"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            defaultValue={String(product.stock)}
            label="Stock Quantity"
            type="number"
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
        </div>
        <Input
          defaultValue={product.sizes.join(", ")}
          label="Available Sizes"
          classNames={{
            inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
            input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
          }}
        />
        <Button className="bg-[var(--accent-primary)] font-semibold text-black">Save Changes</Button>
      </form>
    </div>
  );
}
