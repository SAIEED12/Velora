"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute({ children, requiredRole }) {
  const { isLoggedIn, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isLoggedIn) {
        router.push("/login");
      } else if (requiredRole && user?.role !== requiredRole) {
        router.push("/");
      }
    }
  }, [isLoading, isLoggedIn, requiredRole, user, router]);

  if (isLoading) {
    return <LoadingSpinner fullPage={true} />;
  }

  if (!isLoggedIn || (requiredRole && user?.role !== requiredRole)) {
    return null; // Will redirect in useEffect
  }

  return <>{children}</>;
}
