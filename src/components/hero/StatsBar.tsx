"use client";

import { Globe, Building2, Users, Leaf } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Globe, value: "12+", label: "Countries Served" },
  { icon: Building2, value: "250+", label: "Projects Delivered" },
  { icon: Users, value: "98%", label: "Client Satisfaction" },
  { icon: Leaf, value: "Sustainable", label: "Future Focused" },
];

export default function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      className="relative rounded-2xl border border-white/[0.06] bg-[#0a0f1c]/60 backdrop-blur-2xl px-5 py-3.5 lg:px-6 lg:py-4 overflow-hidden"
      style={{
        boxShadow: "0 0 60px rgba(201,169,110,0.05), inset 0 1px 0 rgba(255,255,255,0.03)"
      }}
    >
      {/* Golden glow on bottom edge */}
      <div
        className="absolute bottom-0 left-0 w-[45%] h-[3px] pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(201,169,110,0.9), rgba(201,169,110,0.25), transparent)",
          filter: "blur(2px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[30%] h-[6px] pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(201,169,110,0.5), transparent)",
          filter: "blur(6px)",
        }}
      />

      {/* Golden corner glow */}
      <div
        className="absolute bottom-0 right-0 w-48 h-32 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom right, rgba(201,169,110,0.12) 0%, transparent 70%)"
        }}
      />

      <div className="relative grid grid-cols-2 gap-y-2 gap-x-3 md:grid-cols-4 md:gap-0">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`flex flex-col items-center gap-1 text-center md:items-start md:text-left ${
              i < stats.length - 1 ? "md:border-r md:border-white/[0.06] md:pr-4" : ""
            } ${i > 0 ? "md:pl-4" : ""}`}
          >
            <stat.icon className="h-4 w-4 text-gold" strokeWidth={1.2} />
            <p className="font-serif text-[17px] text-white lg:text-[19px]">
              {stat.value}
            </p>
            <p className="text-[10px] tracking-wide text-white/35 leading-tight">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}