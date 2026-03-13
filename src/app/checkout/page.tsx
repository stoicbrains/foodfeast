"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CreditCard, MapPin, CheckCircle } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import jsPDF from "jspdf";
import { FOOD_ITEMS } from "@/lib/data";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.05;
  const delivery = subtotal > 0 ? 40 : 0;
  const total = subtotal + tax + delivery;

  const generatePDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleString();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("FOOD FEAST", 20, 20);
    
    doc.setFontSize(14);
    doc.text("Invoice / Receipt", 20, 30);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Date: ${date}`, 20, 40);
    doc.text(`Order ID: #FF-${Math.floor(100000 + Math.random() * 900000)}`, 20, 45);
    
    doc.line(20, 50, 190, 50);
    
    let yPos = 60;
    doc.setFont("helvetica", "bold");
    doc.text("Item", 20, yPos);
    doc.text("Qty", 120, yPos);
    doc.text("Price", 170, yPos);
    
    doc.setFont("helvetica", "normal");
    yPos += 10;
    
    items.forEach((item) => {
      const food = FOOD_ITEMS.find(f => f.id === item.foodId);
      if (food) {
        doc.text(food.name.substring(0, 35), 20, yPos);
        doc.text(item.quantity.toString(), 122, yPos);
        doc.text(`Rs. ${food.price * item.quantity}`, 170, yPos);
        yPos += 8;
      }
    });
    
    doc.line(20, yPos, 190, yPos);
    yPos += 10;
    
    doc.text("Subtotal:", 120, yPos);
    doc.text(`Rs. ${subtotal.toFixed(2)}`, 170, yPos);
    yPos += 8;
    
    doc.text("GST (5%):", 120, yPos);
    doc.text(`Rs. ${tax.toFixed(2)}`, 170, yPos);
    yPos += 8;

    doc.text("Delivery:", 120, yPos);
    doc.text(`Rs. ${delivery.toFixed(2)}`, 170, yPos);
    yPos += 8;
    
    doc.setFont("helvetica", "bold");
    doc.text("Total:", 120, yPos);
    doc.text(`Rs. ${total.toFixed(2)}`, 170, yPos);
    
    doc.setFont("helvetica", "italic");
    yPos += 20;
    doc.text("Thank you for choosing Food Feast!", 20, yPos);
    
    doc.save("FoodFeast_Receipt.pdf");
  };

  const handleCheckout = () => {
    setIsProcessing(true);
    
    // Simulate payment delay
    setTimeout(() => {
      generatePDF();
      clearCart();
      router.push("/tracking");
    }, 2000);
  };

  if (items.length === 0 && !isProcessing) {
    router.push("/");
    return null;
  }

  return (
    <div className="p-4 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-white mb-2">Checkout</h2>

      <div className="space-y-4">
        {/* Delivery Address */}
        <div className="bg-[#1c1c1c] p-4 rounded-2xl border border-[#2a2a2a] flex items-start gap-4">
          <div className="p-2 bg-[#2a2a2a] inline-block rounded-xl text-[#FF7A00]">
            <MapPin size={24} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-white font-bold">Delivery Address</h3>
              <button className="text-[#FF7A00] text-sm hover:underline">Edit</button>
            </div>
            <p className="text-gray-400 text-sm">
              123 Main Street, Appt 4B<br />
              New Delhi, India 110001
            </p>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-[#1c1c1c] p-4 rounded-2xl border border-[#2a2a2a] flex items-start gap-4">
          <div className="p-2 bg-[#2a2a2a] inline-block rounded-xl text-blue-400">
            <CreditCard size={24} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-white font-bold">Payment Method</h3>
              <button className="text-[#FF7A00] text-sm hover:underline">Change</button>
            </div>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span className="w-8 h-5 bg-white rounded border flex items-center justify-center text-[8px] font-bold text-black text-center leading-none">VISA</span>
              **** **** **** 4242
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Button
          onClick={handleCheckout}
          disabled={isProcessing}
          variant="primary"
          size="lg"
          className="w-full relative overflow-hidden"
        >
          {isProcessing ? (
            <motion.div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing Payment...</span>
            </motion.div>
          ) : (
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span>Confirm & Pay ₹{total.toFixed(2)}</span>
            </div>
          )}
        </Button>
        <p className="text-center text-xs text-gray-500 mt-4">
           You will automatically download your PDF receipt upon successful payment.
        </p>
      </div>
    </div>
  );
}
