"use client";

import { useMemo, useState } from "react";
import { Button } from "@heroui/react";
import { FiArrowRight } from "react-icons/fi";
import { formatCurrency } from "@/lib/mock-store";
import { getOrders } from "@/lib/local-store";
import { getTrackSteps } from "@/lib/mock-store";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardOrdersPage() {
  const { user } = useAuth();
  const [activeOrderId, setActiveOrderId] = useState(null);
  const orders = useMemo(
    () => getOrders().filter((order) => !user?.id || order.userId === user.id),
    [user],
  );
  const activeOrder = orders.find((order) => order.id === activeOrderId) || orders[0];
  const steps = getTrackSteps(activeOrder?.status || "Pending");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          My Orders
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          View order totals, payment method, status, and a visual tracking timeline.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-[1.75rem] border border-white/10 bg-black/15 p-10 text-center text-[var(--text-on-light-muted)]">
          No orders found.
        </div>
      ) : (
        <div className="grid gap-8 xl:grid-cols-[1.3fr_0.9fr]">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-[var(--bg-secondary)] text-xs uppercase tracking-[0.25em] text-[var(--text-on-dark-muted)]">
                <tr>
                  <th className="px-5 py-4">Products</th>
                  <th className="px-5 py-4">Order Date</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Payment Method</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Track</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-white/10 bg-white/5">
                    <td className="px-5 py-4 text-[var(--text-on-light)]">
                      {order.items.map((item) => item.title).join(", ")}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-on-light-muted)]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-[var(--accent-primary)]">
                      {formatCurrency(order.amount)}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-on-light-muted)]">{order.paymentMethod}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full border border-emerald-600/30 bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <Button
                        size="sm"
                        variant="bordered"
                        className="border-white/10 text-[var(--text-on-light)]"
                        endContent={<FiArrowRight />}
                        onClick={() => setActiveOrderId(order.id)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="glass rounded-[1.75rem] border border-white/10 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              Track Order
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-on-light)]">
              {activeOrder ? activeOrder.id : "No order selected"}
            </h2>
            <div className="mt-6 space-y-4">
              {steps.map((step) => (
                <div
                  key={step.step}
                  className={`rounded-2xl border p-4 ${
                    step.completed
                      ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-100"
                      : "border-white/10 bg-black/15 text-[var(--text-on-light-muted)]"
                  }`}
                >
                  <p className="font-semibold">{step.step}</p>
                  <p className="text-sm">{step.active ? "Current status" : step.completed ? "Completed" : "Waiting"}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
