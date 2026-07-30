import {
  ArrowUpRight,
  Compass,
  Users,
  ShieldCheck,
  Gem,
  Globe,
  Building2,
  Leaf,
} from "lucide-react";
import Navbar from "@/components/hero/Navbar";

const principles = [
  {
    icon: Compass,
    title: "Our Purpose",
    desc: "To empower organizations to build a better future through strategic clarity and responsible innovation.",
  },
  {
    icon: Users,
    title: "Our Approach",
    desc: "Data-driven insights. Human-centric solutions. Sustainable outcomes.",
  },
  {
    icon: ShieldCheck,
    title: "Our Commitment",
    desc: "We partner for the long term, creating impact that transcends today.",
  },
  {
    icon: Gem,
    title: "Our Promise",
    desc: "Integrity in every decision. Excellence in every delivery. Impact in every outcome.",
  },
];

const stats = [
  { icon: Globe, value: "12+", label: "Countries Served" },
  { icon: Building2, value: "250+", label: "Projects Delivered" },
  { icon: Users, value: "98%", label: "Client Satisfaction" },
  { icon: Leaf, value: "Sustainable", label: "Future Focused" },
];

export default function AboutUsPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#04060a]">
      {/* Background - CENTERED so monolith is fully visible from tip to base */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/about-us/about-us/bg.jpeg')`,
        }}
      />

      {/* Gradient Overlays - LIGHT in center so tower shines through */}
      <div className="fixed inset-0 bg-gradient-to-r from-[#04060a]/75 via-[#04060a]/15 to-transparent" />
      <div className="fixed inset-0 bg-gradient-to-t from-[#04060a]/70 via-transparent to-[#04060a]/25" />

      {/* Navbar */}
      <Navbar />

      {/* Scroll Indicator - Bottom Left */}
      <div className="fixed left-5 bottom-10 z-20 hidden flex-col items-center gap-2 xl:flex">
        <span
          className="text-[9px] uppercase tracking-[0.2em] text-white/30"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <div className="h-6 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1360px] flex-col px-6 lg:px-12">
        
        {/* Main Area - Hero Left + Principles Right */}
        <div className="flex flex-1 flex-col lg:flex-row lg:items-center lg:justify-between pt-24 lg:pt-28">
          
          {/* Left - Hero Text */}
          <div className="relative max-w-[380px]">
            {/* Decorative gold line + dots */}
            <div className="absolute -left-5 top-0 hidden h-40 w-[1px] bg-gradient-to-b from-[#C9A962]/60 via-[#C9A962]/30 to-transparent lg:block" />
            <div className="absolute -left-[21px] top-36 hidden h-[5px] w-[5px] rounded-full bg-[#C9A962]" />
            <div className="absolute -left-[21px] top-44 hidden h-[5px] w-[5px] rounded-full bg-[#C9A962]/50" />
            <div className="absolute -left-[21px] top-52 hidden h-[5px] w-[5px] rounded-full bg-[#C9A962]/30" />

            <span className="mb-3 inline-block text-[11px] font-medium tracking-[0.3em] text-[#C9A962]">
              ABOUT HORIZON VISTA
            </span>

            <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.2rem)] leading-[1.05] text-white">
              Purpose Defines Us.
            </h1>
            <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.2rem)] leading-[1.05] text-[#C9A962]">
              Impact Follows.
            </h1>

            <div className="mb-5 mt-5 h-[2px] w-10 bg-[#C9A962]" />

            <p className="mb-3 max-w-[300px] text-[13px] leading-relaxed text-white/55">
              Horizon Vista brings together strategy, technology, and sustainability to help organizations navigate uncertainty with confidence.
            </p>
            <p className="mb-6 max-w-[300px] text-[13px] leading-relaxed text-white/55">
              Every engagement is designed to create meaningful progress that endures long after the project is complete.
            </p>

            <button className="group flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-2 text-[12px] text-white/90 transition-all duration-300 hover:border-[#C9A962]/50 hover:text-[#C9A962]">
              Explore Our Journey
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </button>
          </div>

          {/* Right - 4 Principles */}
          <div className="mt-8 flex flex-col gap-5 lg:mt-0">
            {principles.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A962]/30">
                  <item.icon className="h-4 w-4 text-[#C9A962]" />
                </div>
                <div>
                  <h3 className="mb-1 text-[14px] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="max-w-[240px] text-[12px] leading-relaxed text-white/50">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <stat.icon className="h-5 w-5 text-[#C9A962]/70" />
              <div>
                <p className="text-lg font-light text-white">{stat.value}</p>
                <p className="text-[9px] uppercase tracking-wider text-white/35">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-4 pb-5 text-[10px] text-white/30 sm:flex-row">
          <p>© 2025 Horizon Vista Oy. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Finland</span>
            <span className="text-white/20">|</span>
            <span>Global Perspective. Local Impact.</span>
          </p>
          <div className="flex items-center gap-3">
            <span>Follow Us</span>
            <div className="flex gap-2">
              <span className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[10px] text-white/40 transition-colors hover:text-white/60">
                in
              </span>
              <span className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[10px] text-white/40 transition-colors hover:text-white/60">
                𝕏
              </span>
              <span className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[10px] text-white/40 transition-colors hover:text-white/60">
                ▶
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}