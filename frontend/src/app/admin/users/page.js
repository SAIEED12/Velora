"use client";

import { Button } from "@heroui/react";
import { FiShield, FiUserCheck } from "react-icons/fi";
import { getAdminUsers } from "@/lib/mock-store";

export default function ManageUsersPage() {
  const users = getAdminUsers();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading-playfair text-3xl font-bold text-[var(--text-on-light)] md:text-5xl">
          Manage Users
        </h1>
        <p className="mt-3 text-[var(--text-on-light-muted)]">
          Update roles between Registered User and Admin.
        </p>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-white/10">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-[var(--bg-secondary)] text-xs uppercase tracking-[0.25em] text-[var(--text-on-dark-muted)]">
            <tr>
              <th className="px-5 py-4">User</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-white/10 bg-white/5">
                <td className="px-5 py-4 text-[var(--text-on-light)]">{user.name}</td>
                <td className="px-5 py-4 text-[var(--text-on-light-muted)]">{user.email}</td>
                <td className="px-5 py-4 text-[var(--text-on-light-muted)]">{user.role}</td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Button variant="bordered" className="border-white/10 text-[var(--text-on-light)]">
                      <FiUserCheck className="mr-2" />
                      Registered User
                    </Button>
                    <Button variant="bordered" className="border-white/10 text-[var(--text-on-light)]">
                      <FiShield className="mr-2" />
                      Admin
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
