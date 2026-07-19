"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHeart, FiUser, FiShoppingBag } from "react-icons/fi";
import { useAuth } from "@/hooks/useAuth";
import { getProfile } from "@/lib/local-store";

const navItems = [
  { href: "/dashboard/orders", label: "My Orders", icon: FiShoppingBag },
  { href: "/dashboard/favorites", label: "Favorites", icon: FiHeart },
  { href: "/dashboard/profile", label: "Profile", icon: FiUser },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const profile = getProfile();

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-20 md:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="glass rounded-[1.75rem] border border-white/10 p-5">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              User Dashboard
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-on-light)]">
              {user?.name || profile.name}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-on-light-muted)]">{user?.email || "Registered User"}</p>
          </div>

          <nav className="mt-6 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors ${
                    active
                      ? "bg-[var(--accent-primary)] text-black"
                      : "border border-white/10 text-[var(--text-on-light-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  }`}
                >
                  <Icon />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="glass rounded-[1.75rem] border border-white/10 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
