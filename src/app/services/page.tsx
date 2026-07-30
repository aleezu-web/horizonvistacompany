"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Network,
  Leaf,
  BarChart3,
  Users,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";

const services = [
  {
    num: "01",
    icon: Compass,
    title: "Strategy &\nTransformation",
    desc: "We help you define the right strategy and navigate complexity with confidence.",
  },
  {
    num: "02",
    icon: Network,
    title: "Technology\nAdvisory",
    desc: "Modernize, innovate and build future-ready technology ecosystems that scale.",
  },
  {
    num: "03",
    icon: Leaf,
    title: "Sustainable\nGrowth",
    desc: "Integrate sustainability into your core strategy and create measurable, long-term value.",
  },
  {
    num: "04",
    icon: BarChart3,
    title: "Data & AI\nSolutions",
    desc: "Turn data into decisions with intelligent solutions that drive performance and predict what's next.",
  },
  {
    num: "05",
    icon: Users,
    title: "Organisation\nExcellence",
    desc: "Empower your people and culture to unlock potential and foster resilient growth.",
  },
];

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export default function ServicesPage() {
  // Clean up any previously set overflow hidden
  useEffect(() => {
    document.body.style.overflow = "";
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#030408]">
      {/* Background Image - fixed to cover full page */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/services/WhatsApp Image 2026-07-30 at 5.30.02 PM.jpeg"
          alt="Services Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* LEFT = black, RIGHT = fully clear so image shows through */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #030408 0%, rgba(3,4,8,0.95) 22%, rgba(3,4,8,0.55) 38%, rgba(3,4,8,0) 55%)",
          }}
        />
        {/* Bottom fade — kept subtle and left-weighted so the right side stays bright */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(3,4,8,0.85) 0%, rgba(3,4,8,0) 30%)",
            maskImage: "linear-gradient(to right, black 0%, black 45%, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to right, black 0%, black 45%, transparent 70%)",
          }}
        />
      </div>

      {/* Left Vertical Sidebar */}
      <div className="fixed left-8 top-0 bottom-0 z-20 hidden lg:flex flex-col items-center justify-center pointer-events-none">
        <div className="relative h-[55%] w-px">
          <div className="absolute top-0 left-1/2 -translate-x-1/2">
            <div className="w-2 h-2 rounded-full bg-[#C9A962]" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-[#C9A962] blur-[6px]" />
          </div>
          <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
          <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
          <div className="absolute top-[75%] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-[#C9A962]/40 via-white/10 to-transparent" />
        </div>
        <span
          className="absolute top-1/2 left-8 text-[10px] font-medium tracking-[0.35em] text-white/25 uppercase"
          style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
        >
          Services
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-8 lg:px-24 flex flex-col">

        {/* Hero Text */}
        <div className="pt-24 lg:pt-28 max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-semibold tracking-[0.3em] text-[#C9A962] uppercase mb-4"
          >
            Our Services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.05] tracking-tight"
          >
            <span className="text-white">Solutions that</span>
            <br />
            <span className="text-[#C9A962]">Shape What&apos;s Next.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-[13px] leading-[1.7] text-white/80 max-w-[360px]"
          >
            We partner with forward-thinking organizations to solve complex challenges, 
            unlock new opportunities, and drive lasting impact.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 inline-flex items-center gap-3 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all duration-300 group-hover:border-[#C9A962]/50 group-hover:text-[#C9A962]">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </span>
            <span className="text-[12px] text-white/60 tracking-wide transition-colors duration-300 group-hover:text-white/90">
              Discover Our Expertise
            </span>
          </motion.button>
        </div>

        {/* Spacer pushes cards down */}
        <div className="flex-1 min-h-[120px] lg:min-h-[180px]" />

        {/* Services Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full relative"
        >
          {/* Accent wave line — threads through the services row like a connecting path */}
          <div className="relative w-full h-10 mb-[-8px] pointer-events-none">
            <svg
              className="absolute top-0 left-0 w-full h-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 1200 40"
            >
              <defs>
                <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C9A962" stopOpacity="0" />
                  <stop offset="12%" stopColor="#C9A962" stopOpacity="0.9" />
                  <stop offset="88%" stopColor="#C9A962" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#C9A962" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0,28 Q150,6 300,24 T600,14 T900,26 T1200,10"
                fill="none"
                stroke="url(#waveGold)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.6, ease: "easeInOut" }}
              />
              {/* soft glow duplicate for extra presence */}
              <path
                d="M0,28 Q150,6 300,24 T600,14 T900,26 T1200,10"
                fill="none"
                stroke="#C9A962"
                strokeOpacity="0.15"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {services.map((service, i) => (
              <div
                key={service.num}
                className={`group relative px-4 py-4 transition-all duration-500 hover:bg-white/[0.015] ${
                  i < services.length - 1 ? "lg:border-r lg:border-white/[0.05]" : ""
                } ${i < services.length - 1 ? "border-b sm:border-b-0 border-white/[0.04]" : ""}`}
              >
                <div className="absolute top-0 left-4 right-4 h-[1px] bg-[#C9A962]/0 transition-all duration-500 group-hover:bg-[#C9A962]/30" />

                <span className="text-[11px] font-medium text-[#C9A962]/70 tracking-wider">
                  {service.num}
                </span>

                <service.icon className="mt-3 h-5 w-5 text-white/50 stroke-[1.5]" />

                <h3 className="mt-3 text-[13px] font-medium text-white leading-snug whitespace-pre-line" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>
                  {service.title}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.7] text-white/75" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.9)" }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-between gap-2 border-t border-white/[0.04] pt-3 pb-3 mt-4"
        >
          <p className="text-[10px] tracking-[0.05em] text-white/20">
            &copy; 2025 Horizon Vista Oy. All rights reserved.
          </p>

          <p className="text-[10px] tracking-[0.05em] text-white/20">
            Finland <span className="mx-2 text-white/10">|</span> Global Perspective. Local Impact.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-[0.05em] text-white/20 mr-1">Follow Us</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/20 hover:text-[#C9A962] transition-colors duration-300">
              <LinkedinIcon className="h-3.5 w-3.5" />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-white/20 hover:text-[#C9A962] transition-colors duration-300">
              <TwitterIcon className="h-3.5 w-3.5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white/20 hover:text-[#C9A962] transition-colors duration-300">
              <YoutubeIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
