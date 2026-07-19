import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import { storefront } from "@/lib/mock-store";

export default function Footer() {
  return (
    <footer className="border-t bg-[var(--bg-tertiary)] pt-16 pb-8 text-black">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-4">
            <span className="heading-playfair inline-block text-3xl font-bold bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-gold)] bg-clip-text">
              {storefront.brand.name}
            </span>
            <p className="max-w-xs text-sm leading-relaxed font-medium font-semibold text-[var(--text-on-light-muted)]">
              Discover premium dresses, streamlined checkout flows, and a
              boutique-style storefront made for modern shoppers.
            </p>
          </div>

          <div>
            <h3 className="heading-playfair mb-6 text-xl font-semibold text-[var(--text-on-light)]">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm font-semibold">
              <li><Link href="/" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Home</Link></li>
              <li><Link href="/products" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">All Products</Link></li>
              <li><Link href="/cart" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Cart</Link></li>
              <li><Link href="/login" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="heading-playfair mb-6 text-xl font-semibold text-[var(--text-on-light)]">
              Support
            </h3>
            <ul className="space-y-3 text-sm font-semibold">
              <li><Link href="/dashboard/orders" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Order Tracking</Link></li>
              <li><Link href="/dashboard/profile" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Profile</Link></li>
              <li><Link href="/admin" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="heading-playfair mb-6 text-xl font-semibold text-[var(--text-on-light)]">
              Contact
            </h3>
            <ul className="space-y-4 text-sm font-semibold">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-[var(--accent-primary)]" />
                <span className="text-[var(--text-on-light)]/70">Velora HQ, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-[var(--accent-primary)]" />
                <span className="text-[var(--text-on-light)]/70">{storefront.brand.supportLine}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-[var(--accent-primary)]" />
                <span className="text-[var(--text-on-light)]/70">support@velora.shop</span>
              </li>
            </ul>
            <div className="mt-5 flex gap-3 text-[var(--text-on-light)]/70">
              <a href="#" className="rounded-full border border-[var(--text-on-light)]/15 bg-[var(--text-on-light)]/5 p-3 text-[var(--text-on-light)]/70 transition-all duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-black">
                <FiInstagram />
              </a>
              <a href="#" className="rounded-full border border-[var(--text-on-light)]/15 bg-[var(--text-on-light)]/5 p-3 text-[var(--text-on-light)]/70 transition-all duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-black">
                <FiFacebook />
              </a>
              <a href="#" className="rounded-full border border-[var(--text-on-light)]/15 bg-[var(--text-on-light)]/5 p-3 text-[var(--text-on-light)]/70 transition-all duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-black">
                <FiTwitter />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm md:flex md:items-center md:justify-between">
          <p className="text-[var(--text-on-light)]/70">Copyright {new Date().getFullYear()} {storefront.brand.name}. All rights reserved.</p>
          <div className="mt-3 flex gap-5 md:mt-0">
            <Link href="/privacy" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Privacy Policy</Link>
            <Link href="/terms" className="text-[var(--text-on-light)]/70 transition-colors hover:text-[var(--text-on-light)]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}