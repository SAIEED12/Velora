"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { HiEnvelope, HiLockClosed } from "react-icons/hi2";
import { motion } from "framer-motion";
import { setSession } from "@/lib/local-store";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";
  const [email, setEmail] = useState("amina@velora.shop");
  const [password, setPassword] = useState("password");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setSession({
        user: {
          id: "user-1",
          name: "Amina Rahman",
          email,
          role: email.includes("admin") ? "Admin" : "Registered User",
          phone: "+880 1700 111 222",
          address: "House 21, Road 7, Dhanmondi, Dhaka",
          image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        },
        session: { token: "local-demo-session" },
      });
      setIsLoading(false);
      router.push(nextPath);
    }, 700);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md rounded-[2rem] border border-white/10 p-8"
      >
        <h1 className="heading-playfair text-center text-4xl font-bold text-[var(--text-on-light)]">
          Welcome back
        </h1>
        <p className="mt-2 text-center text-sm text-[var(--text-on-light-muted)]">
          Sign in to continue shopping and track your orders.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <Input
            type="email"
            label="Email Address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            startContent={<HiEnvelope className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            type="password"
            label="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            startContent={<HiLockClosed className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full bg-[var(--accent-primary)] font-semibold text-black"
            size="lg"
          >
            Sign in
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-[var(--bg-secondary)] px-2 text-[var(--text-on-dark-muted)]">
                Or continue with
              </span>
            </div>
          </div>
          <Button
            variant="bordered"
            className="mt-6 w-full border-white/10 text-[var(--text-on-light)]"
            startContent={<FcGoogle className="text-xl" />}
            onClick={() => setSession({ user: { id: "user-1", name: "Amina Rahman", email: "amina@velora.shop", role: "Registered User" }, session: { token: "google-demo" } })}
          >
            Sign in with Google
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--text-on-light-muted)]">
          New here?{" "}
          <Link href="/register" className="font-semibold text-[var(--accent-primary)]">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
