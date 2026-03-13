"use client";

import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";
import { getFoodById } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();

  const subtotal = getSubtotal();
  const tax = subtotal * 0.05; // 5% GST
  const delivery = subtotal > 0 ? 40 : 0;
  const total = subtotal + tax + delivery;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 h-[70vh] text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-[#1c1c1c] rounded-full flex items-center justify-center mb-6"
        >
          <ShoppingCartPlaceholder />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">Cart is empty</h2>
        <p className="text-gray-400 mb-8 max-w-[250px]">
          Looks like you haven't added any delicious food to your cart yet.
        </p>
        <Button onClick={() => router.push("/")} variant="primary">
          Browse Food
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-6">
      {/* Cart Items List */}
      <div className="space-y-4">
        {items.map((item) => {
          const food = getFoodById(item.foodId);
          if (!food) return null;

          return (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.foodId}
              className="flex items-center gap-4 bg-gradient-to-r from-[#1c1c1c] to-[#121212] p-3 rounded-3xl border border-[#2a2a2a] shadow-md hover:border-[#FF7A00]/30 transition-colors"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#121212] flex-shrink-0 relative group">
                <img src={food.image} alt={food.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>

              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-white font-bold text-base truncate">{food.name}</h3>
                <p className="text-[#FF7A00] font-black mt-1">₹{food.price}</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3 bg-[#121212] rounded-xl p-1 border border-[#2a2a2a]">
                    <button
                      onClick={() => updateQuantity(item.foodId, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#2a2a2a] rounded-lg text-xs transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-white text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.foodId, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center text-[#FF7A00] text-xs"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.foodId)}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Order Summary */}
      <div className="bg-[#1c1c1c] p-5 rounded-3xl border border-[#2a2a2a] space-y-3 mt-4">
        <h3 className="text-white font-bold mb-4">Order Summary</h3>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Subtotal</span>
          <span className="text-white font-medium">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">GST (5%)</span>
          <span className="text-white font-medium">₹{tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Delivery Fee</span>
          <span className="text-white font-medium">₹{delivery.toFixed(2)}</span>
        </div>
        
        <div className="border-t border-[#2a2a2a] my-3 pt-3 flex justify-between">
          <span className="text-white font-bold">Total</span>
          <span className="text-[#FF7A00] font-bold text-xl">₹{total.toFixed(2)}</span>
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="w-full mt-2 group"
        onClick={() => router.push("/checkout")}
      >
        Proceed to Checkout
        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
      </Button>
    </div>
  );
}

function ShoppingCartPlaceholder() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" fill="#FF7A00" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" fill="#FF7A00" stroke="#FF7A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6" stroke="#4a4a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
