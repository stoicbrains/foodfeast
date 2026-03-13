"use client";

import { motion } from "framer-motion";
import { User, Settings, Clock, MapPin, CreditCard, ChevronRight, LogOut, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const menuItems = [
    { icon: Clock, title: "Order History", desc: "View your past orders" },
    { icon: MapPin, title: "Saved Addresses", desc: "Manage delivery addresses" },
    { icon: CreditCard, title: "Payment Methods", desc: "Manage cards and UPI" },
    { icon: Heart, title: "Favorites", desc: "Your liked cuisines" },
    { icon: Settings, title: "Settings", desc: "App preferences and account" },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="p-4 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="bg-[#1c1c1c] p-6 rounded-3xl border border-[#2a2a2a] flex items-center gap-5 mt-4">
        <div className="w-20 h-20 rounded-full bg-[#2a2a2a] border-2 border-[#FF7A00] flex items-center justify-center overflow-hidden">
          <User size={36} className="text-gray-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Rishi</h2>
          <p className="text-[#FF7A00] text-sm font-medium">Foodie Explorer</p>
          <p className="text-gray-500 text-xs mt-1">rishi@example.com</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-4">
        <div className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] p-4 rounded-2xl text-center">
          <p className="text-2xl font-black text-white">12</p>
          <p className="text-xs text-gray-400 mt-1">Total Orders</p>
        </div>
        <div className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] p-4 rounded-2xl text-center">
          <p className="text-2xl font-black text-white">4</p>
          <p className="text-xs text-gray-400 mt-1">Reviews</p>
        </div>
        <div className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] p-4 rounded-2xl text-center">
          <p className="text-2xl font-black text-[#FF7A00]">95</p>
          <p className="text-xs text-gray-400 mt-1">Points</p>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-[#1c1c1c] rounded-3xl border border-[#2a2a2a] overflow-hidden">
        {menuItems.map((item, idx) => (
          <motion.button
            key={idx}
            whileTap={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            className={`w-full flex items-center gap-4 p-4 text-left transition-colors ${
              idx !== menuItems.length - 1 ? "border-b border-[#2a2a2a]" : ""
            }`}
          >
            <div className="p-3 bg-[#121212] rounded-xl text-[#FF7A00]">
              <item.icon size={20} />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-sm">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
            </div>
            <ChevronRight size={20} className="text-gray-600" />
          </motion.button>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 p-4 text-red-500 hover:bg-red-500/10 rounded-2xl font-bold transition-colors mt-2"
      >
        <LogOut size={20} />
        Log Out
      </button>

      <div className="text-center pb-8 mt-4 hidden">
        <p className="text-[10px] text-gray-600">App Version 1.0.0</p>
      </div>
    </div>
  );
}
