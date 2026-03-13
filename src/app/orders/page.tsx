"use client";

import { motion } from "framer-motion";
import { Receipt, Calendar, ArrowRight, PackageCheck, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Mock Past Orders data
const PAST_ORDERS = [
  {
    id: "FF-891024",
    date: "12 Oct 2023, 07:45 PM",
    amount: 1250,
    status: "Delivered",
    items: "Classic Cheeseburger x2, Loaded French Fries x1, Mango Smoothie x2",
    restaurant: "Food Feast Originals",
  },
  {
    id: "FF-452199",
    date: "28 Sep 2023, 01:20 PM",
    amount: 450,
    status: "Delivered",
    items: "Pepperoni Passion Pizza x1",
    restaurant: "Food Feast Originals",
  },
  {
    id: "FF-112933",
    date: "15 Aug 2023, 08:00 PM",
    amount: 880,
    status: "Cancelled",
    items: "Double Smash Burger x1, Avocado Chicken Salad x2",
    restaurant: "Food Feast Originals",
  }
];

export default function OrdersPage() {
  return (
    <div className="p-4 flex flex-col gap-6 max-w-[800px] mx-auto w-full">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold text-white">Your Orders</h2>
          <p className="text-gray-400 text-sm">Review your past cravings</p>
        </div>
        <div className="bg-[#1c1c1c] p-3 rounded-2xl border border-[#2a2a2a] shadow-lg">
          <Receipt className="text-[#FF7A00]" size={24} />
        </div>
      </div>

      <div className="space-y-4">
        {PAST_ORDERS.map((order, idx) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-5 rounded-3xl border border-[#2a2a2a] ${
              order.status === "Delivered" 
                ? "bg-gradient-to-br from-[#1c1c1c] to-[#121212]" 
                : "bg-[#1c1c1c] opacity-80"
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-xl ${
                  order.status === "Delivered" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                }`}>
                  {order.status === "Delivered" ? <PackageCheck size={20} /> : <Clock size={20} />}
                </div>
                <div>
                  <h3 className="text-white font-bold">{order.restaurant}</h3>
                  <div className="flex items-center text-xs text-gray-500 gap-1 mt-0.5">
                    <Calendar size={12} />
                    <span>{order.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-[#FF7A00] font-black text-lg w-max">₹{order.amount}</p>
            </div>

            <div className="bg-[#121212] rounded-2xl p-3 border border-[#2a2a2a] mb-4">
              <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                {order.items}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500 bg-[#2a2a2a] px-3 py-1 rounded-full">
                Order {order.id}
              </span>
              
              <Button variant={order.status === "Delivered" ? "outline" : "ghost"} size="sm" className="h-8">
                {order.status === "Delivered" ? "Reorder" : "Help"}
                <ArrowRight size={14} className="ml-1" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
