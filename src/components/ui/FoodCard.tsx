"use client";

import { motion } from "framer-motion";
import { Star, Plus } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface FoodCardProps {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  onAdd: (e: React.MouseEvent) => void;
  className?: string;
  orientation?: "vertical" | "horizontal";
}

export function FoodCard({
  id,
  name,
  price,
  rating,
  image,
  onAdd,
  className,
  orientation = "vertical",
}: FoodCardProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <Link href={`/food/${id}`}>
      <motion.div
        whileHover={{ y: -6, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "bg-gradient-to-b from-[#1c1c1c] to-[#121212] border border-[#2a2a2a] rounded-3xl overflow-hidden group hover:border-[#FF7A00]/40 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(255,122,0,0.12)]",
          isHorizontal ? "flex h-[140px]" : "flex flex-col h-full",
          className
        )}
      >
        <div className={cn("relative overflow-hidden", isHorizontal ? "w-[120px] min-w-[120px] m-2 rounded-2xl" : "w-full aspect-[4/3]")}>
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {!isHorizontal && (
            <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
              <Star size={12} className="text-[#FF7A00] fill-[#FF7A00]" />
              <span className="text-xs font-semibold text-white">{rating}</span>
            </div>
          )}
        </div>

        <div className={cn("p-4 flex flex-col justify-between flex-1", isHorizontal && "py-3 pl-2")}>
          <div>
            <h3 className="text-white font-bold text-base leading-tight line-clamp-2 group-hover:text-[#FF7A00] transition-colors">{name}</h3>
            {isHorizontal && (
              <div className="flex items-center gap-1 mt-1.5 bg-[#121212] w-max px-2 py-0.5 rounded-md border border-[#2a2a2a]">
                <Star size={10} className="text-[#FF7A00] fill-[#FF7A00]" />
                <span className="text-[10px] font-bold text-gray-300">{rating}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className="text-white font-black text-lg">
              <span className="text-[#FF7A00] text-sm mr-0.5">₹</span>{price}
            </span>
            <button
              onClick={(e) => {
                e.preventDefault();
                onAdd(e);
              }}
              className="bg-[#2a2a2a] text-white p-2 rounded-xl hover:bg-[#FF7A00] hover:shadow-[0_0_15px_rgba(255,122,0,0.5)] transition-all duration-300 active:scale-90"
            >
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
