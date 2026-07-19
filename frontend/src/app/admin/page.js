"use client";

import { FiTrendingUp } from "react-icons/fi";
import {
  formatCurrency,
  getDashboardSummary,
  getMonthlySales,
} from "@/lib/mock-store";

function SalesChart() {
  const data = getMonthlySales();
  const maxValue = Math.max(...data.map((item) => item.revenue));

  return (
    <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/15 p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-[var(--text-on-light)]">Monthly Sales</h3>
        <FiTrendingUp className="text-[var(--accent-primary)]" />
      </div>
      <div className="mt-6 flex h-64 items-end gap-3">
        {data.map((item) => (
          <div key={item.month} className="flex flex-1 flex-col items-center gap-3">
            <div className="flex h-full w-full items-end">
              <div
                className="w-full rounded-t-2xl bg-[linear-gradient(180deg,rgba(232,180,184,1),rgba(201,169,110,0.85))]"
                style={{ height: `${(item.revenue / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-on-light-muted)]">
              {item.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const summary = getDashboardSummary();

  const cards = [
    { label: "Total Revenue", value: formatCurrency(summary.totalRevenue) },
    { label: "Total Products", value: summary.totalProducts },
    { label: "Total Orders", value: summary.totalOrders },
    { label: "Total Registered Users", value: summary.totalUsers },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Admin Dashboard
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Analytics, operational totals, and a quick view of sales momentum.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5">
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">{card.label}</p>
            <p className="mt-4 text-3xl font-bold text-[var(--text-on-light)]">{card.value}</p>
          </div>
        ))}
      </div>

      <SalesChart />
    </div>
  );
}
