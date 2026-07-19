"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@heroui/react";
import { FiCheckCircle } from "react-icons/fi";
import { getOrderById, getTrackSteps } from "@/lib/mock-store";
import { formatCurrency } from "@/lib/mock-store";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const order = orderId ? getOrderById(orderId) : null;
  const steps = getTrackSteps(order?.status || "Pending");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center px-4 py-20 text-center md:px-8">
      <FiCheckCircle className="text-6xl text-emerald-600" />
      <h1 className="heading-playfair mt-6 text-4xl font-bold text-[var(--text-on-light)] md:text-6xl">
        Order placed successfully
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-[var(--text-on-light-muted)]">
        Your order has been created with a pending status and will move through
        the timeline as the shop processes it.
      </p>

      <div className="glass mt-10 w-full rounded-[1.75rem] border border-white/10 p-6 text-left">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              Order ID
            </p>
            <p className="mt-2 font-mono text-[var(--text-on-light)]">{orderId}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              Amount
            </p>
            <p className="mt-2 text-xl font-semibold text-[var(--accent-primary)]">
              {formatCurrency(order?.amount || 0)}
            </p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              Status
            </p>
            <p className="mt-2 text-xl font-semibold text-emerald-700">
              {order?.status || "Pending"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step) => (
              <div
              key={step.step}
              className={`rounded-2xl border p-4 ${
                step.completed
                  ? "border-emerald-600/40 bg-emerald-600/10 text-emerald-700"
                  : "border-white/10 bg-black/15 text-[var(--text-on-light-muted)]"
              }`}
            >
              <p className="text-sm uppercase tracking-[0.25em]">{step.step}</p>
              <p className="mt-2 text-sm">
                {step.active ? "Current step" : step.completed ? "Completed" : "Waiting"}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/dashboard/orders"
          className="rounded-full border border-white/15 px-6 py-3 font-medium text-[var(--text-on-light-muted)]"
        >
          View my orders
        </Link>
        <Link
          href="/"
          className="rounded-full bg-[var(--accent-primary)] px-6 py-3 font-semibold text-black"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
