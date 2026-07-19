"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { FiEdit2, FiTrash2, FiToggleLeft } from "react-icons/fi";
import { formatCurrency, getAdminProducts } from "@/lib/mock-store";

export default function ManageProductsPage() {
  const products = getAdminProducts();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
            Manage Products
          </h1>
          <p className="mt-3 text-[var(--text-on-light-muted)]">Update stock status, edit, or delete products.</p>
        </div>
        <Link
          href="/admin/products/add"
          className="rounded-full bg-[var(--accent-primary)] px-5 py-3 font-semibold text-black"
        >
          Add Product
        </Link>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-white/10">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-[var(--bg-secondary)] text-xs uppercase tracking-[0.25em] text-[var(--text-on-dark-muted)]">
            <tr>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Stock</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-white/10 bg-white/5">
                <td className="px-5 py-4 text-[var(--text-on-light)]">{product.title}</td>
                <td className="px-5 py-4 text-[var(--text-on-light-muted)]">{product.category}</td>
                <td className="px-5 py-4 text-[var(--accent-primary)]">
                  {formatCurrency(product.price)}
                </td>
                <td className="px-5 py-4 text-[var(--text-on-light-muted)]">
                  {product.inStock ? "In stock" : "Out of stock"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/admin/products/edit/${product.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-[var(--text-on-light-muted)]"
                    >
                      <FiEdit2 />
                      Update
                    </Link>
                    <Button size="sm" variant="bordered" className="border-white/10 text-[var(--text-on-light)]">
                      <FiToggleLeft />
                    </Button>
                    <Button size="sm" color="danger" variant="flat">
                      <FiTrash2 />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
