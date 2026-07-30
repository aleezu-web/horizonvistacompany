"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const dots = [true, false, false, false];

export default function HeroContent() {
  return (
    <div className="relative flex items-start gap-5 lg:gap-8">
      {/* Vertical Dots - far left edge */}
      <div className="hidden md:flex flex-col items-center gap-5 pt-3">
        {dots.map((active, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              active
                ? "h-2 w-2 bg-gold shadow-[0_0_12px_rgba(201,169,110,0.9)]"
                : "h-1.5 w-1.5 bg-white/15"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 max-w-[480px]">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[10px] font-medium tracking-[0.35em] text-gold uppercase"
        >
          Transforming Today
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif text-[48px] leading-[1.05] tracking-tight text-white md:text-[58px] lg:text-[68px]"
        >
          Shaping Tomorrow.
          <br />
          <span className="text-gold">Together.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="max-w-[320px] text-[13px] leading-[1.7] text-white/50"
        >
          Horizon Vista empowers organizations across Finland and beyond to
          innovate, transform and grow—sustainably.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          href="#"
          className="group mt-1 flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] px-6 py-2.5 text-[12px] text-white transition-all duration-300 hover:border-gold/40 hover:bg-gold/[0.04]"
        >
          Explore Our Services
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      </div>
    </div>
  );
}