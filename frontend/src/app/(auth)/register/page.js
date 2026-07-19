"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { HiEnvelope, HiLockClosed, HiUser, HiPhoto } from "react-icons/hi2";
import { motion } from "framer-motion";
import { setSession } from "@/lib/local-store";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photo: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSession({
      user: {
        id: "user-" + Date.now(),
        name: formData.name,
        email: formData.email,
        role: "Registered User",
        image: formData.photo,
      },
      session: { token: "local-demo-session" },
    });
    router.push("/");
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md rounded-[2rem] border border-white/10 p-8"
      >
        <h1 className="heading-playfair text-center text-4xl font-bold text-[var(--text-on-light)]">
          Create account
        </h1>
        <p className="mt-2 text-center text-sm text-[var(--text-on-light-muted)]">
          Register to save favorites and place orders.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          {error ? <p className="text-center text-sm text-red-600">{error}</p> : null}
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(event) =>
              setFormData((current) => ({ ...current, name: event.target.value }))
            }
            startContent={<HiUser className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            type="email"
            label="Email Address"
            value={formData.email}
            onChange={(event) =>
              setFormData((current) => ({ ...current, email: event.target.value }))
            }
            startContent={<HiEnvelope className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            label="Photo URL"
            value={formData.photo}
            onChange={(event) =>
              setFormData((current) => ({ ...current, photo: event.target.value }))
            }
            startContent={<HiPhoto className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            type="password"
            label="Password"
            value={formData.password}
            onChange={(event) =>
              setFormData((current) => ({ ...current, password: event.target.value }))
            }
            startContent={<HiLockClosed className="text-[var(--text-on-light-muted)]" />}
            classNames={{
              inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
              input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
            }}
          />
          <Input
            type="password"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                confirmPassword: event.target.value,
              }))
            }
            startContent={<HiLockClosed className="text-[var(--text-on-light-muted)]" />}
            classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
          />
          <Button
            type="submit"
            className="w-full bg-[var(--accent-primary)] font-semibold text-black"
            size="lg"
          >
            Create account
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
            onClick={() =>
              setSession({
                user: {
                  id: "user-google",
                  name: formData.name || "Google User",
                  email: formData.email || "google@velora.shop",
                  role: "Registered User",
                },
                session: { token: "google-demo" },
              })
            }
          >
            Sign up with Google
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--text-on-light-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent-primary)]">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
