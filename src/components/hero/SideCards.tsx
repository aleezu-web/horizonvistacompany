"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function SideCards() {
  return (
    <div className="flex flex-col gap-2.5 w-full max-w-[210px]">
      {/* Where Strategy Meets Impact */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="rounded-xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-3.5 relative overflow-hidden"
        style={{
          boxShadow: "0 0 40px rgba(201,169,110,0.06), inset 0 1px 0 rgba(255,255,255,0.05)"
        }}
      >
        {/* Subtle top glow */}
        <div className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <h3 className="font-serif text-[13px] text-white leading-snug">
          Where Strategy
          <br />
          Meets Impact
        </h3>
        <p className="mt-2 text-[9px] leading-[1.6] text-white/40">
          Data-driven solutions.
          <br />
          Human-centric approach.
          <br />
          Sustainable outcomes.
        </p>
        <div className="mt-3 flex items-center gap-1 text-[9px] text-gold/80 transition-colors hover:text-gold cursor-pointer">
          <span>Learn More</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </div>
      </motion.div>

      {/* Latest Insight Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="rounded-xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-3.5 relative overflow-hidden"
        style={{
          boxShadow: "0 0 40px rgba(201,169,110,0.06), inset 0 1px 0 rgba(255,255,255,0.05)"
        }}
      >
        {/* Subtle top glow */}
        <div className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        {/* Decorative wave */}
        <div className="absolute bottom-0 right-0 w-24 h-14 opacity-15">
          <svg viewBox="0 0 120 60" fill="none" className="w-full h-full">
            <path d="M0 60 Q 30 15 60 35 T 120 25 L 120 60 Z" fill="#c9a96e" />
          </svg>
        </div>

        <p className="text-[7px] font-medium tracking-[0.2em] text-gold uppercase">
          Latest Insight
        </p>
        <h4 className="mt-1.5 font-serif text-[12px] text-white leading-snug max-w-[140px]">
          The Future of Business is Sustainable
        </h4>
        <div className="mt-3 flex items-center gap-1 text-[9px] text-gold/80 transition-colors hover:text-gold cursor-pointer relative z-10">
          <span>Read More</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </div>
      </motion.div>
    </div>
  );
}