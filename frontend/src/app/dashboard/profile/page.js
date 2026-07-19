"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { getProfile, setProfile } from "@/lib/local-store";

export default function ProfilePage() {
  const [formData, setFormData] = useState(() => getProfile());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Profile
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Update your name, photo, phone number, and delivery address.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass rounded-[1.75rem] border border-white/10 p-6 text-center">
          <img
            src={formData.photo}
            alt={formData.name}
            className="mx-auto h-40 w-40 rounded-full object-cover"
          />
          <h2 className="mt-5 text-2xl font-semibold text-[var(--text-on-light)]">{formData.name}</h2>
          <p className="mt-2 text-[var(--text-on-light-muted)]">{formData.phone}</p>
        </div>

        <form
          className="glass rounded-[1.75rem] border border-white/10 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            setProfile(formData);
          }}
        >
          <div className="grid gap-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(event) =>
                setFormData((current) => ({ ...current, name: event.target.value }))
              }
              classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
            />
            <Input
              label="Photo URL"
              value={formData.photo}
              onChange={(event) =>
                setFormData((current) => ({ ...current, photo: event.target.value }))
              }
              classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
            />
            <Input
              label="Phone Number"
              value={formData.phone}
              onChange={(event) =>
                setFormData((current) => ({ ...current, phone: event.target.value }))
              }
              classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
            />
            <textarea
              rows="4"
              value={formData.address}
              onChange={(event) =>
                setFormData((current) => ({ ...current, address: event.target.value }))
              }
              placeholder="Address"
              className="w-full rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 py-3 text-[var(--text-on-light)] outline-none placeholder:text-[var(--text-on-light-muted)]"
            />
          </div>
          <Button
            type="submit"
            className="mt-6 bg-[var(--accent-primary)] font-semibold text-black"
          >
            Save changes
          </Button>
        </form>
      </div>
    </div>
  );
}
