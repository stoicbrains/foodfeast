"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChefHat, Bike, PackageCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function TrackingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  // Auto progression mock logic
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 3000); // Preparing
    const timer2 = setTimeout(() => setCurrentStep(2), 8000); // Out for Delivery
    const timer3 = setTimeout(() => setCurrentStep(3), 15000); // Delivered

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const steps = [
    { title: "Order Received", icon: Check, time: "Just now" },
    { title: "Preparing Food", icon: ChefHat, time: currentStep >= 1 ? "In progress" : "Pending" },
    { title: "Out for Delivery", icon: Bike, time: currentStep >= 2 ? "On the way" : "Pending" },
    { title: "Delivered", icon: PackageCheck, time: currentStep >= 3 ? "Arrived" : "Pending" },
  ];

  const estimatedTime = "25-30 min";

  return (
    <div className="p-4 flex flex-col h-[calc(100vh-8rem)]">
      <div className="bg-[#1c1c1c] p-6 rounded-3xl border border-[#2a2a2a] text-center mb-8 shadow-xl">
        <p className="text-gray-400 text-sm mb-1">Estimated Delivery Time</p>
        <h2 className="text-4xl font-black text-[#FF7A00] font-mono">{estimatedTime}</h2>
      </div>

      <div className="flex-1 px-4 relative">
        {/* Progress Line */}
        <div className="absolute left-8 top-6 bottom-16 w-0.5 bg-[#2a2a2a] z-0" />
        
        <motion.div 
          className="absolute left-8 top-6 w-0.5 bg-[#FF7A00] z-0 origin-top"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: currentStep / 3 }}
          transition={{ duration: 0.8 }}
          style={{ height: "calc(100% - 88px)" }}
        />

        <div className="space-y-12 relative z-10">
          {steps.map((step, idx) => {
            const isActive = idx <= currentStep;
            const isLastActive = idx === currentStep;
            
            return (
              <div key={idx} className="flex gap-6 items-center">
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isActive ? "#FF7A00" : "#121212",
                    borderColor: isActive ? "#FF7A00" : "#2a2a2a",
                    color: isActive ? "#FFF" : "#6b7280",
                    scale: isLastActive ? 1.2 : 1
                  }}
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 shadow-lg relative"
                >
                  <step.icon size={14} strokeWidth={isActive ? 3 : 2} />
                  {isLastActive && (
                    <motion.div 
                      className="absolute inset-0 rounded-full border border-[#FF7A00]"
                      animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </motion.div>
                
                <div className="flex-1">
                  <h3 className={`font-bold ${isActive ? "text-white" : "text-gray-500"}`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{step.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {currentStep === 3 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-auto pt-6"
        >
          <Button onClick={() => router.push("/")} variant="primary" size="full">
            Back to Home
          </Button>
        </motion.div>
      )}
    </div>
  );
}
