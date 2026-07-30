"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },   // ✅ FIXED: was "#"
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

function HVLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M6 4V48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 6C4 5 6 4 8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 46C4 47 6 48 8 48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 24H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22 4V24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22 24L30 48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 4L30 48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 4C38 4 40 4 42 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handlePlaceholderClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  const isActive = (href: string) => {
    if (href === "#") return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? "bg-[#04060a]/80 backdrop-blur-2xl border-b border-white/[0.04] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-8 lg:px-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <HVLogo className="h-9 w-8 text-[#C9A962] transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(201,169,98,0.3)]" />
            <div className="hidden sm:block leading-tight">
              <p className="text-[10px] font-semibold tracking-[0.28em] text-white/90 uppercase">
                Horizon Vista
              </p>
              <p className="text-[9px] tracking-[0.04em] text-white/30 mt-1">
                Business Advisory. Technology Transformation.
              </p>
              <p className="text-[9px] tracking-[0.04em] text-white/30">
                Sustainable Growth.
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.href === "#" ? (
                <a
                  key={link.label}
                  href="#"
                  onClick={handlePlaceholderClick}
                  className="relative px-5 py-2 text-[13px] tracking-[0.01em] transition-colors duration-300 cursor-pointer text-white/40 hover:text-white/85"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative px-5 py-2 text-[13px] tracking-[0.01em] transition-colors duration-300 ${
                    isActive(link.href) ? "text-white" : "text-white/40 hover:text-white/85"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-5 right-5 h-[2px] bg-[#C9A962]" />
                  )}
                </Link>
              )
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              onClick={handlePlaceholderClick}
              className="hidden sm:flex items-center gap-2 rounded-full border border-white/[0.1] px-5 py-2 text-[12px] text-white/75 tracking-wide transition-all duration-300 hover:border-[#C9A962]/35 hover:text-[#C9A962] group"
            >
              Book a Consultation
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/40 transition-all duration-300 hover:border-white/15 hover:text-white/65 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <button
              aria-label="Open menu"
              className="hidden lg:flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/30 transition-all duration-300 hover:border-white/15 hover:text-white/55"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#04060a]/[0.97] backdrop-blur-3xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-1">
              {navLinks.map((link, i) =>
                link.href === "#" ? (
                  <motion.a
                    key={link.label}
                    href="#"
                    onClick={(e) => { e.preventDefault(); setMobileOpen(false); }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                    className="px-6 py-3 text-xl tracking-wide font-light text-white/50"
                  >
                    {link.label}
                  </motion.a>
                ) : (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-6 py-3 text-xl tracking-wide font-light ${
                        isActive(link.href) ? "text-[#C9A962]" : "text-white/50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              )}

              <motion.a
                href="#"
                onClick={handlePlaceholderClick}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex items-center gap-2 rounded-full border border-[#C9A962]/20 bg-[#C9A962]/5 px-7 py-2.5 text-sm text-white/80"
              >
                Book a Consultation <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}