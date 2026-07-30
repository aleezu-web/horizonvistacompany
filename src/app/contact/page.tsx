import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/hero/Navbar";

const contactDetails = [
  {
    icon: MapPin,
    label: "Our Location",
    value: "Helsinki, Finland",
    sub: "Finlandia House, Mannerheimintie 13 E,\n00100 Helsinki, Finland",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+358 40 123 4567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@horizonvista.fi",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen w-full bg-[#04060a]">
        {/* Background */}
        <div
          className="fixed inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('/images/contact/WhatsApp Image 2026-07-31 at 12.51.49 AM (1).jpeg')`,
            backgroundPosition: "80% center",
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-[1700px] px-24 pt-32 pb-20">
          <div className="flex">
            
            {/* LEFT COLUMN — Heading + Contact + Form */}
            <div className="w-[520px] shrink-0">
              <span className="mb-3 inline-block text-[11px] font-medium tracking-[0.3em] text-[#C9A962]">
                CONTACT US
              </span>

              <h1 className="font-serif text-[3.2rem] leading-[1.05] text-white">
                Let&apos;s Build
              </h1>
              <h1 className="font-serif text-[3.2rem] leading-[1.05] text-[#C9A962]">
                What&apos;s Next.
              </h1>

              <div className="mb-6 mt-6 h-[2px] w-10 bg-[#C9A962]" />

              <p className="mb-8 max-w-[400px] text-[13px] leading-relaxed text-white/50">
                We partner with organizations and leaders who are ready to create lasting impact. Let&apos;s start the conversation.
              </p>

              {/* Contact Info */}
              <div className="mb-10 flex flex-col gap-5">
                {contactDetails.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A962]/30">
                      <item.icon className="h-4 w-4 text-[#C9A962]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        {item.label}
                      </p>
                      <p className="text-[14px] font-medium text-white/90">
                        {item.value}
                      </p>
                      {item.sub && (
                        <p className="mt-1 whitespace-pre-line text-[11px] leading-relaxed text-white/40">
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Form */}
              <div className="rounded-xl border border-white/[0.06] bg-[#04060a]/40 p-7 backdrop-blur-md">
                <h3 className="mb-1 text-[15px] font-medium text-white">
                  Send us a message
                </h3>
                <div className="mb-5 h-[1px] w-6 bg-[#C9A962]" />

                <form className="flex flex-col gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#C9A962]/40 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      className="rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#C9A962]/40 focus:outline-none"
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#C9A962]/40 focus:outline-none"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#C9A962]/40 focus:outline-none"
                  />

                  <div className="relative">
                    <select className="w-full appearance-none rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white/30 focus:border-[#C9A962]/40 focus:outline-none">
                      <option value="">Inquiry Type</option>
                      <option value="strategy">Strategy & Advisory</option>
                      <option value="technology">Technology Transformation</option>
                      <option value="sustainability">Sustainability & ESG</option>
                      <option value="partnership">Partnership</option>
                      <option value="general">General Inquiry</option>
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-white/30">
                      ▼
                    </span>
                  </div>

                  <textarea
                    placeholder="Your Message"
                    rows={3}
                    className="resize-none rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#C9A962]/40 focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="group relative mt-1 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#8B7355] via-[#C9A962] to-[#F0D78C] py-2.5 text-[13px] font-semibold text-[#1a1200] shadow-[0_0_20px_rgba(201,169,98,0.3)] transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,98,0.5)] hover:brightness-110"
                  >
                    <span className="relative z-10">Send Message</span>
                    <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                    
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}