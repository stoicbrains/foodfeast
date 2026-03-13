"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, Search, Home, ShoppingCart, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  if (pathname === "/splash" || pathname === "/login" || pathname === "/signup") {
    return null;
  }

  // Determine title based on route
  let title = "Food Feast";
  if (pathname === "/cart") title = "Your Cart";
  if (pathname === "/orders") title = "My Orders";
  if (pathname === "/profile") title = "Profile";
  if (pathname.startsWith("/food/")) title = "Details";

  const desktopNavIcons = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/cart", icon: ShoppingCart, label: "Cart" },
    { href: "/orders", icon: Clock, label: "Orders" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#121212]/90 backdrop-blur-md border-b border-[#2a2a2a]">
      <div className="flex items-center justify-between px-4 h-16 max-w-[1200px] mx-auto">
        <h1 className="text-xl font-black bg-gradient-to-r from-[#FF7A00] to-orange-400 bg-clip-text text-transparent tracking-tight">
          {title.toUpperCase()}
        </h1>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {desktopNavIcons.map((nav) => {
            const isActive = pathname === nav.href;
            const Icon = nav.icon;
            return (
              <Link 
                key={nav.href} 
                href={nav.href}
                className={cn(
                  "flex items-center gap-2 font-medium transition-colors hover:text-[#FF7A00]",
                  isActive ? "text-[#FF7A00]" : "text-gray-400"
                )}
              >
                <Icon size={18} />
                <span>{nav.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-5 text-white">
          <button aria-label="Search" className="hover:text-[#FF7A00] transition-colors p-1">
            <Search size={22} />
          </button>
          <button aria-label="Notifications" className="hover:text-[#FF7A00] transition-colors relative p-1">
            <Bell size={22} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#FF7A00] border-2 border-[#121212] rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
