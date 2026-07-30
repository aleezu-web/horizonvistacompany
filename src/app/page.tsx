"use client";

import Navbar from "@/components/hero/Navbar";
import HeroContent from "@/components/hero/HeroContent";
import StatsBar from "@/components/hero/StatsBar";
import SideCards from "@/components/hero/SideCards";
import FooterStrip from "@/components/hero/FooterStrip";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#04070f] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpeg"
          alt="Horizon Vista Background"
          className="h-full w-full object-cover"
          style={{ objectPosition: "55% 25%" }}
        />
      </div>

      {/* S-CURVE DARK SILHOUETTE */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <filter id="softEdge" x="-8%" y="-8%" width="116%" height="116%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          <path
            d="M 0 0 L 830 0 C 730 155 610 325 520 450 C 480 575 635 755 730 900 L 0 900 Z"
            fill="#03050a"
            filter="url(#softEdge)"
            opacity="0.98"
          />
          <path
            d="M 0 0 L 820 0 C 720 150 600 320 520 450 C 480 580 640 760 720 900 L 0 900 Z"
            fill="#03050a"
          />
        </svg>
      </div>

      {/* Ambient darkening */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backdropFilter: "brightness(0.28) contrast(1.05)",
          WebkitBackdropFilter: "brightness(0.28) contrast(1.05)",
          maskImage:
            "linear-gradient(to right, black 0%, black 18%, rgba(0,0,0,0.88) 34%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.12) 60%, transparent 70%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 18%, rgba(0,0,0,0.88) 34%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.12) 60%, transparent 70%)",
        }}
      />

      {/* Bottom radial grounding */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          mixBlendMode: "multiply",
          background:
            "radial-gradient(ellipse 55% 50% at 22% 60%, rgba(3,5,10,0.55), transparent 80%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] h-80 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #03050a 0%, rgba(3,5,10,0.92) 20%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <div className="flex flex-1 flex-col lg:flex-row pt-24 lg:pt-28">
          {/* Left Content */}
          <div className="flex flex-1 flex-col justify-center gap-4 px-8 pb-4 lg:px-14 xl:px-20">
            <HeroContent />
          </div>

          {/* Right Side - Cards */}
          <div className="hidden lg:flex lg:w-[220px] xl:w-[260px] flex-col items-end gap-3 pr-8 xl:pr-12 mt-[18rem] xl:mt-[22rem] mb-auto">
            <SideCards />
          </div>
        </div>

        <div className="shrink-0">
          <div className="px-8 pb-3 lg:px-14 xl:px-20">
            <div className="max-w-[520px]">
              <StatsBar />
            </div>
          </div>
          <FooterStrip />
        </div>
      </div>
    </main>
  );
}