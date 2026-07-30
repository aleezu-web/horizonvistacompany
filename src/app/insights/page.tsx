import { ArrowUpRight, FileText, Users, Globe, BookOpen } from "lucide-react";
import Navbar from "@/components/hero/Navbar";

const stats = [
  { icon: FileText, value: "250+", label: "INSIGHTS PUBLISHED" },
  { icon: Users, value: "45+", label: "EXPERT CONTRIBUTORS" },
  { icon: Globe, value: "12+", label: "INDUSTRIES COVERED" },
  { icon: BookOpen, value: "1M+", label: "READERS GLOBALLY" },
];

const categories = [
  { num: "01", title: "Strategy & Leadership", desc: "Strategic insights to navigate complexity and drive long-term growth." },
  { num: "02", title: "Technology & Innovation", desc: "Insights on transformative technologies and innovation shaping the future." },
  { num: "03", title: "Sustainability & ESG", desc: "Actionable insights for building responsible businesses and a sustainable tomorrow." },
  { num: "04", title: "Economy & Markets", desc: "Deep analysis of market trends, economic shifts, and global opportunities." },
  { num: "05", title: "Future of Work", desc: "Exploring the evolving workplace and the future of human potential." },
];

export default function InsightsPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#04060a]">
      {/* Background - anchored to BOTTOM so shapes are visible */}
      <div
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat"
        style={{
          backgroundImage: `url('/images/insights/WhatsApp Image 2026-07-30 at 10.03.03 PM.jpeg')`,
        }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#04060a]/85 via-[#04060a]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#04060a]/80 via-transparent to-[#04060a]/40" />

      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1360px] flex-col px-6 lg:px-12">
        
        {/* Hero Text */}
        <div className="max-w-lg pt-28 lg:pt-32">
          <span className="mb-3 inline-block text-[11px] font-medium tracking-[0.3em] text-[#C9A962]">
            INSIGHTS
          </span>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-white">
            Ideas today.
          </h1>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-[#C9A962]">
            Impact tomorrow.
          </h1>

          <div className="mb-4 mt-5 h-[2px] w-10 bg-[#C9A962]" />

          <p className="mb-5 max-w-sm text-[13px] leading-relaxed text-white/55">
            In-depth perspectives, expert analysis, and emerging trends that empower leaders to make smarter decisions and build a better future.
          </p>

          <button className="group flex items-center gap-2.5 text-[13px] text-white/90 transition-colors duration-300 hover:text-[#C9A962]">
            Explore All Insights
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-[#C9A962]/40">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Spacer pushes bottom content down onto the shapes */}
        <div className="flex-1 min-h-[30px]" />

        {/* Stats Bar */}
        <div className="mb-3">
          <div className="flex flex-wrap items-center gap-5 border-y border-white/[0.06] bg-[#04060a]/25 py-4 backdrop-blur-sm lg:gap-10">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2.5 px-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A962]/25">
                  <stat.icon className="h-3 w-3 text-[#C9A962]" />
                </div>
                <div>
                  <p className="text-base font-light text-white lg:text-lg">{stat.value}</p>
                  <p className="text-[9px] uppercase tracking-wider text-white/35">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories - positioned over the 5 shapes */}
        <div className="grid grid-cols-5 gap-2 pb-6 lg:gap-4 lg:pb-10">
          {categories.map((cat, i) => (
            <div key={i} className="group cursor-pointer px-1 lg:px-2">
              <span className="mb-1.5 block font-serif text-xs text-[#C9A962]/80">{cat.num}</span>
              <h3 className="mb-1.5 text-[13px] font-medium leading-snug text-white lg:text-sm">
                {cat.title}
              </h3>
              <p className="mb-3 text-[10px] leading-relaxed text-white/40 line-clamp-3">
                {cat.desc}
              </p>
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-[#C9A962]/40">
                <ArrowUpRight className="h-2.5 w-2.5 text-white/40 group-hover:text-[#C9A962]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}