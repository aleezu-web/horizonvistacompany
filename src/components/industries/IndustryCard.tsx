"use client";

import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";

interface IndustryCardProps {
  icon: LucideIcon;
  title: string;
  index: number;
}

export default function IndustryCard({ icon: Icon, title, index }: IndustryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: "easeOut" }}
      className="group relative flex items-center gap-5 py-5 cursor-pointer border-b border-white/[0.04] last:border-b-0 select-none"
    >
      <div className="hidden xl:flex absolute right-full mr-5 top-1/2 -translate-y-1/2 items-center gap-0 pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/40 group-hover:bg-[#c9a96e] group-hover:shadow-[0_0_10px_rgba(201,169,110,0.6)] transition-all duration-500 flex-shrink-0" />
        <div className="w-16 2xl:w-28 h-px bg-gradient-to-r from-[#c9a96e]/40 to-transparent group-hover:from-[#c9a96e] group-hover:w-20 2xl:group-hover:w-36 transition-all duration-500" />
      </div>

      <div className="relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-[#c9a96e]/25 bg-[#c9a96e]/[0.02] group-hover:border-[#c9a96e]/80 group-hover:bg-[#c9a96e]/10 group-hover:shadow-[0_0_20px_rgba(201,169,110,0.15)] transition-all duration-500">
        <Icon className="w-5 h-5 text-[#c9a96e]" strokeWidth={1.5} />
      </div>

      <span className="flex-1 text-white text-sm sm:text-base font-medium tracking-wide group-hover:text-[#c9a96e] transition-colors duration-300">
        {title}
      </span>

      <div className="flex-shrink-0 text-white/25 group-hover:text-[#c9a96e] group-hover:translate-x-1 transition-all duration-300">
        <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
      </div>
    </motion.div>
  );
}