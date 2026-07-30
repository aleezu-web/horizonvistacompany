"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Landmark,
  Cpu,
  HeartPulse,
  Leaf,
  BarChart3,
  ShoppingCart,
} from "lucide-react";
import Navbar from "@/components/hero/Navbar";
import FooterStrip from "@/components/hero/FooterStrip";

const industries = [
  { icon: Landmark, title: "Financial Services" },
  { icon: Cpu, title: "Technology & Innovation" },
  { icon: HeartPulse, title: "Healthcare & Life Sciences" },
  { icon: Leaf, title: "Energy & Sustainability" },
  { icon: BarChart3, title: "Manufacturing & Industry" },
  { icon: ShoppingCart, title: "Consumer & Retail" },
];

export default function IndustriesPage() {
  return (
    <main className="relative min-h-screen bg-[#05080f] overflow-hidden">
      <Navbar />

      {/* ===== CENTERED GLOBE BACKGROUND ===== */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-[1000px] h-[1000px] xl:w-[1200px] xl:h-[1200px] 2xl:w-[1400px] 2xl:h-[1400px]"
          style={{
            backgroundImage: "url(/images/industries/globe-bg.jpeg)",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            opacity: 0.9,
          }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-[#c9a96e]/10 rounded-full blur-[120px] animate-pulse" />
        </motion.div>
      </div>

      {/* Gradients — dark on left & right edges, clear in center */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#05080f] via-transparent to-[#05080f] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05080f]/80 via-transparent to-[#05080f]/90 pointer-events-none" />

      {/* ===== MAIN CONTENT ===== */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 2xl:px-32 pt-28 pb-20">
        <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* LEFT — Text Content */}
          <div className="space-y-8 max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[#c9a96e] text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase"
            >
              Industries We Empower
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] 2xl:text-6xl leading-[1.08] tracking-tight"
            >
              <span className="text-white block">Expertise Across</span>
              <span className="bg-gradient-to-r from-[#c9a96e] via-[#e8d5a3] to-[#c9a96e] bg-clip-text text-transparent block mt-1">
                Every Sphere
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-14 h-px bg-[#c9a96e] origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-gray-400 text-base sm:text-lg leading-relaxed font-light"
            >
              We collaborate with organizations across diverse industries to solve
              complex challenges, drive innovation, and build sustainable value for
              the future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <button className="group flex items-center gap-5 text-white hover:text-[#c9a96e] transition-colors duration-300">
                <span className="text-sm font-medium tracking-wide">
                  Discover how we create impact
                </span>
                <div className="flex items-center justify-center w-11 h-11 rounded-full border border-white/25 group-hover:border-[#c9a96e] group-hover:bg-[#c9a96e]/10 transition-all duration-300">
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300"
                    strokeWidth={2}
                  />
                </div>
              </button>
            </motion.div>
          </div>

          {/* RIGHT — Industry List */}
          <div className="w-full max-w-md lg:max-w-lg lg:justify-self-end">
            <div className="relative">
              {industries.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                    className="group relative flex items-center gap-5 py-5 cursor-pointer border-b border-white/[0.04] last:border-b-0 select-none"
                  >
                    {/* Connecting line toward globe (left side of item) */}
                    <div className="hidden xl:flex absolute right-full mr-6 top-1/2 -translate-y-1/2 items-center gap-0 pointer-events-none">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/40 group-hover:bg-[#c9a96e] group-hover:shadow-[0_0_10px_rgba(201,169,110,0.6)] transition-all duration-500 flex-shrink-0" />
                      <div className="w-16 2xl:w-28 h-px bg-gradient-to-r from-[#c9a96e]/40 to-transparent group-hover:from-[#c9a96e] group-hover:w-20 2xl:group-hover:w-36 transition-all duration-500" />
                    </div>

                    {/* Icon */}
                    <div className="relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-[#c9a96e]/25 bg-[#c9a96e]/[0.02] group-hover:border-[#c9a96e]/80 group-hover:bg-[#c9a96e]/10 group-hover:shadow-[0_0_20px_rgba(201,169,110,0.15)] transition-all duration-500">
                      <Icon className="w-5 h-5 text-[#c9a96e]" strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <span className="flex-1 text-white text-sm sm:text-base font-medium tracking-wide group-hover:text-[#c9a96e] transition-colors duration-300">
                      {item.title}
                    </span>

                    {/* Arrow */}
                    <div className="flex-shrink-0 text-white/25 group-hover:text-[#c9a96e] group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <FooterStrip />
      </div>
    </main>
  );
}