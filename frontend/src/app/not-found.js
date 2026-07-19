import Link from "next/link";
import { Button } from "@heroui/react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="relative animate-float">
        <h1 className="text-[120px] md:text-[180px] font-bold leading-none heading-playfair bg-gradient-to-br from-[var(--accent-primary)] via-[var(--accent-gold)] to-[var(--bg-secondary)] text-transparent bg-clip-text drop-shadow-2xl">
          404
        </h1>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent z-10 pointer-events-none"></div>
      </div>
      
      <h2 className="text-3xl font-bold text-[var(--text-on-light)] mb-4 relative z-20">Page Not Found</h2>
      <p className="text-[var(--text-secondary)] max-w-md mb-8 relative z-20">
        We could not find the page you are looking for. It might have been moved, deleted, or perhaps it never existed.
      </p>
      
      <Link 
        href="/" 
        className="inline-flex items-center justify-center rounded-full bg-[var(--accent-primary)] text-black font-medium px-10 py-3 shadow-lg shadow-[rgba(111,211,192,0.25)] relative z-20 hover:scale-105 transition-transform"
      >
        Return Home
      </Link>
    </div>
  );
}
