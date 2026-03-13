"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, Star, Heart, Minus, Plus } from "lucide-react";
import { getFoodById } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function FoodDetail({ params }: PageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const food = getFoodById(resolvedParams.id);
  const addItem = useCartStore((state) => state.addItem);
  
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  if (!food) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-400">Food not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(food.id, quantity);
    router.back();
  };

  return (
    <div className="pb-24">
      {/* Header Image Area */}
      <div className="relative h-72 w-full bg-[#1c1c1c]">
        {/* We use img for simplicity in prototype over Next Image domain config */}
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover"
        />
        
        {/* Top Navbar overlay */}
        <div className="absolute top-0 w-full p-4 pt-safe-top flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition"
          >
            <Heart size={20} className={isLiked ? "fill-red-500 text-red-500" : ""} />
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="px-4 py-6 bg-[#121212] -mt-6 rounded-t-3xl relative z-10">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-2xl font-bold text-white w-3/4 leading-tight">{food.name}</h1>
          <div className="flex items-center gap-1 bg-[#1c1c1c] px-2 py-1 rounded-lg border border-[#2a2a2a]">
            <Star size={14} className="text-[#FF7A00] fill-[#FF7A00]" />
            <span className="font-bold text-white text-sm">{food.rating}</span>
          </div>
        </div>

        <p className="text-[#FF7A00] font-bold text-2xl mb-6">₹{food.price}</p>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-2">Description</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{food.description}</p>
        </div>

        {/* Ingredients */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-white mb-3">Ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {food.ingredients.map((ingredient, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-[#1c1c1c] border border-[#2a2a2a] text-gray-300 text-xs rounded-full"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#1c1c1c]/90 backdrop-blur-lg border-t border-[#2a2a2a] flex items-center gap-4 z-50">
        {/* Quantity Controls */}
        <div className="flex items-center bg-[#121212] rounded-xl border border-[#2a2a2a] p-1">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition"
          >
            <Minus size={20} />
          </button>
          <span className="w-8 text-center text-white font-bold text-lg">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center text-[#FF7A00] hover:text-[#e66a00] transition"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Add Button */}
        <Button onClick={handleAddToCart} variant="primary" className="flex-1 shadow-lg shadow-[#FF7A00]/20">
          Add to Cart - ₹{food.price * quantity}
        </Button>
      </div>
    </div>
  );
}
