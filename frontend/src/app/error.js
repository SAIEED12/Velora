"use client";
import { useEffect } from "react";
import { Button } from "@heroui/react";
import { FiAlertTriangle } from "react-icons/fi";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-6">
        <FiAlertTriangle size={48} />
      </div>
      
      <h2 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] mb-4">
        Something went wrong!
      </h2>
      
      <p className="text-[var(--text-secondary)] max-w-md mb-8">
        We apologize for the inconvenience. An unexpected error has occurred.
      </p>
      
      <div className="flex gap-4">
        <Button 
          onClick={() => reset()}
          size="lg"
          radius="full"
          className="bg-[var(--accent-primary)] text-black font-medium"
        >
          Try Again
        </Button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-[rgba(111,211,192,0.25)] px-6 py-3 text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
