"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FiX, FiCheck } from "react-icons/fi";
import { formatCurrency, getTrackSteps } from "@/lib/mock-store";
import { getOrders } from "@/lib/local-store";

const statusOrder = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function ManageOrdersPage() {
  const [activeOrderId, setActiveOrderId] = useState(null);
  const orders = getOrders();
  const activeOrder = orders.find((order) => order.id === activeOrderId) || orders[0];
  const steps = getTrackSteps(activeOrder?.status || "Pending");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Manage Orders
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Review every order across the store and update order status.
        </p>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-white/10">
        <table className="w-full min-w-[1000px] border-collapse text-left">
          <thead className="bg-[var(--bg-secondary)] text-xs uppercase tracking-[0.25em] text-[var(--text-on-dark-muted)]">
            <tr>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Products</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Payment</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-white/10 bg-white/5">
                <td className="px-5 py-4 text-[var(--text-on-light)]">
                  <div className="font-semibold">{order.customer.name}</div>
                  <div className="text-sm text-[var(--text-on-light-muted)]">{order.customer.phone}</div>
                </td>
                <td className="px-5 py-4 text-[var(--text-on-light-muted)]">
                  {order.items.map((item) => item.title).join(", ")}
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
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="bordered"
                        className="border-white/10 text-[var(--text-on-light-muted)]"
                      onClick={() => setActiveOrderId(order.id)}
                    >
                      Update Status
                    </Button>
                    <Button size="sm" color="danger" variant="flat" endContent={<FiX />}>
                      Cancel
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="glass rounded-[1.75rem] border border-white/10 p-6">
        <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
          Order Timeline
        </h2>
        <p className="mt-2 text-[var(--text-on-light-muted)]">Current order: {activeOrder?.id}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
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
              <p className="text-sm">{step.active ? "Current" : step.completed ? "Completed" : "Waiting"}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {statusOrder.map((status) => (
            <Button key={status} variant="bordered" className="border-white/10 text-[var(--text-on-light)]">
              <FiCheck className="mr-2" />
              {status}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
