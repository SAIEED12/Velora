import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { storefront } from "@/lib/mock-store";

export const metadata = {
  title: `${storefront.brand.name} | Dress E-Commerce`,
  description: storefront.brand.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <Header />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
