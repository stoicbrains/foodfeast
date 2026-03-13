"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  useEffect(() => {
    // List of public routes that don't require authentication
    const publicRoutes = ["/login", "/signup", "/splash"];

    if (!isLoggedIn && !publicRoutes.includes(pathname)) {
      router.push("/login");
    }
  }, [isLoggedIn, pathname, router]);

  // Optionally avoid flashing protected content
  const publicRoutes = ["/login", "/signup", "/splash"];
  if (!isLoggedIn && !publicRoutes.includes(pathname)) {
    return null; // Don't render protected content while redirecting
  }

  return <>{children}</>;
}
