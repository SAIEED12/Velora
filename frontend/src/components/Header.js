"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Button,
  Badge,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { getCart, clearSession } from "@/lib/local-store";
import { useAuth } from "@/hooks/useAuth";
import { storefront } from "@/lib/mock-store";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, isAdmin } = useAuth();
  const initials = (() => {
    if (!user?.name) return "U";
    return user.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  })();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/products" },
    { name: "Cart", path: "/cart", badge: cartCount },
    ...(isLoggedIn ? [{ name: "Dashboard", path: isAdmin ? "/admin" : "/dashboard" }] : []),
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const syncCart = () => setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));

    handleScroll();
    syncCart();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("velora-cart-change", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("velora-cart-change", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 text-[var(--text-primary)] ${
        isScrolled
          ? "glass bg-white/80 py-3 shadow-[0_18px_40px_rgba(31,24,20,0.14)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="heading-playfair rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-gold)] px-3 py-1 text-3xl font-bold text-transparent bg-clip-text">
            {storefront.brand.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm font-medium uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent-primary)] ${
                pathname === link.path ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {link.name}
                {link.badge ? (
                  <span className="rounded-full bg-[var(--accent-primary)] px-2 py-0.5 text-[10px] font-bold text-black">
                    {link.badge}
                  </span>
                ) : null}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/cart">
            <Badge
              content={cartCount}
              color="danger"
              size="sm"
              shape="circle"
              isInvisible={cartCount === 0}
            >
              <Button
                isIconOnly
                variant="light"
                className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <FiShoppingCart size={22} />
              </Button>
            </Badge>
          </Link>

          <div className="hidden md:block">
            {isLoggedIn ? (
              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <div className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[rgba(183,146,87,0.18)] bg-white/75 px-3 py-2 text-left text-[var(--text-primary)] backdrop-blur-xl transition-colors hover:border-[var(--accent-primary)]">
                      <Avatar
                        as="span"
                        size="sm"
                        src={user?.image}
                        name={user?.name}
                        fallback={<span className="text-xs font-semibold">{initials}</span>}
                        className="ring-1 ring-white/10"
                        style={{ backgroundColor: "var(--bg-secondary)", color: "var(--accent-primary)" }}
                      />
                      <div className="hidden min-w-0 flex-col items-start text-left sm:flex">
                      <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {user?.name || "Velora User"}
                      </span>
                      <span className="truncate text-xs text-[var(--text-secondary)]">
                        {user?.email || "account@velora.shop"}
                      </span>
                    </div>
                  </div>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Account menu"
                  className="border border-[rgba(183,146,87,0.18)] bg-white text-[var(--text-primary)]"
                >
                  <DropdownItem key="account" className="border-b border-[rgba(183,146,87,0.12)]">
                    <p className="font-semibold">{user?.name || "Velora User"}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{user?.email}</p>
                  </DropdownItem>
                  <DropdownItem
                    key="dashboard"
                    onClick={() => router.push(isAdmin ? "/admin" : "/dashboard")}
                  >
                    Dashboard
                  </DropdownItem>
                  <DropdownItem key="logout" color="danger" onClick={handleLogout}>
                    Log Out
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-[var(--accent-primary)] px-4 py-2 font-medium text-black transition-colors hover:bg-[var(--accent-secondary)]"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <Button
            isIconOnly
            variant="light"
            className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </Button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden border-t border-[rgba(183,146,87,0.15)] bg-white/95 transition-all duration-300 ${
          mobileMenuOpen ? "max-h-96 py-4 opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-lg font-medium transition-colors hover:text-[var(--accent-primary)] ${
                pathname === link.path ? "text-[var(--accent-primary)]" : "text-[var(--text-primary)]"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px w-full bg-white/10" />
          {isLoggedIn ? (
            <>
              <Link
                href={isAdmin ? "/admin" : "/dashboard"}
                className="text-lg text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <button
                className="text-left text-lg text-red-600"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-lg text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-lg text-[var(--accent-primary)] hover:text-[var(--accent-secondary)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
