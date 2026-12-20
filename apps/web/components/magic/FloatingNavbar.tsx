"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  MonitorSmartphone,
  Menu,
  X,
  ChevronDown,
  Package,
  Briefcase,
  ArrowRight,
} from "lucide-react";

interface DropdownItem {
  name: string;
  link: string;
  desc: string;
  icon: React.ReactNode;
}

interface NavItem {
  name: string;
  link: string;
  dropdown?: DropdownItem[];
}

export const FloatingNavbar = ({ className }: { className?: string }) => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { name: "Home", link: "/" },
    {
      name: "Products",
      link: "/products",
      dropdown: [
        {
          name: "Vigil Tour & Fleet OS",
          link: "/products/vigil",
          desc: "Tour itineraries, live GPS radar & automated billing.",
          icon: <Package className="w-4 h-4 text-primary" />,
        },
        {
          name: "Bitgard POS + Inventory",
          link: "/products/pos",
          desc: "Sub-second offline checkout & real-time stock sync.",
          icon: <MonitorSmartphone className="w-4 h-4 text-primary" />,
        },
        {
          name: "Bitgard HRM",
          link: "/products/hrm",
          desc: "Attendance, automated payroll & leave management.",
          icon: <Briefcase className="w-4 h-4 text-primary" />,
        },
      ],
    },
    { name: "Solutions", link: "/solutions" },
    { name: "Pricing", link: "/pricing" },
    { name: "About", link: "/about" },
    { name: "Blog", link: "/blog" },
    { name: "Contact", link: "/contact" },
  ];

  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const prev = scrollYProgress.getPrevious() ?? 0;
      const direction = current - prev;
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else if (direction < 0) {
        setVisible(true);
      } else {
        setVisible(false);
        setHoveredDropdown(null);
      }
    }
  });

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Desktop Floating Glass Navbar */}
      <AnimatePresence mode="wait">
        <motion.nav
          aria-label="Primary Navigation"
          initial={{ opacity: 1, y: 0 }}
          animate={{
            y: visible ? 0 : -110,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "hidden md:flex max-w-fit fixed top-6 inset-x-0 mx-auto border border-white/[0.12] rounded-full bg-[#0a0a0a]/80 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_40px_rgba(0,0,0,0.75)] z-[5000] pr-2 pl-6 py-1.5 items-center justify-center gap-1",
            className
          )}
        >
          <Link href="/" className="flex items-center gap-2.5 mr-4 group">
            <Image
              src="/logo-mark.png"
              alt="Bitgard Logo"
              width={26}
              height={26}
              className="object-contain transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <span className="font-heading font-semibold text-base tracking-[0.14em] text-white group-hover:text-primary transition-colors">
              BITGARD
            </span>
          </Link>

          <div className="flex items-center gap-0.5">
            {navItems.map((navItem) => {
              const active = isRouteActive(navItem.link);
              return (
                <div
                  key={navItem.name}
                  className="relative"
                  onMouseEnter={() =>
                    navItem.dropdown
                      ? setHoveredDropdown(navItem.name)
                      : setHoveredDropdown(null)
                  }
                  onMouseLeave={() => setHoveredDropdown(null)}
                >
                  <Link
                    href={navItem.link}
                    className={cn(
                      "relative flex items-center gap-1 px-3 py-2 rounded-full text-xs lg:text-sm font-medium transition-colors duration-200",
                      active
                        ? "text-white bg-white/[0.08]"
                        : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                    )}
                  >
                    <span>{navItem.name}</span>
                    {navItem.dropdown && (
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 opacity-60 transition-transform duration-200",
                          hoveredDropdown === navItem.name && "rotate-180 opacity-100"
                        )}
                      />
                    )}
                    {active && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                    )}
                  </Link>

                  {/* Mega Dropdown */}
                  <AnimatePresence>
                    {navItem.dropdown && hoveredDropdown === navItem.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3.5 w-[340px]"
                      >
                        <div className="relative bg-[#0d0d0d]/95 backdrop-blur-2xl border border-white/[0.12] rounded-2xl p-2 shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
                          />
                          {navItem.dropdown.map((dropItem) => (
                            <Link
                              key={dropItem.name}
                              href={dropItem.link}
                              onClick={() => setHoveredDropdown(null)}
                              className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-white/[0.05] transition-colors group/item"
                            >
                              <div className="mt-0.5 bg-primary/10 p-2 rounded-lg border border-primary/20 group-hover/item:border-primary/50 transition-colors shrink-0">
                                {dropItem.icon}
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm text-white font-medium mb-0.5 group-hover/item:text-primary transition-colors">
                                  {dropItem.name}
                                </div>
                                <div className="text-xs text-neutral-400 leading-relaxed">
                                  {dropItem.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                          <div className="mt-1.5 pt-1.5 border-t border-white/[0.08]">
                            <Link
                              href={navItem.link}
                              onClick={() => setHoveredDropdown(null)}
                              className="flex items-center justify-center gap-1.5 text-xs font-medium text-primary hover:text-white transition-colors py-2 rounded-lg hover:bg-white/[0.04]"
                            >
                              <span>View all products</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Link
            href="/#products"
            className="ml-3 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_20px_rgba(232,115,42,0.35)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_28px_rgba(232,115,42,0.5)] transition-all"
          >
            Subscribe
          </Link>
        </motion.nav>
      </AnimatePresence>

      {/* Mobile Glass Header Bar */}
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{
            y: visible || isMobileMenuOpen ? 0 : -110,
            opacity: visible || isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.25 }}
          className="md:hidden fixed top-4 inset-x-4 z-[5000]"
        >
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/[0.12] shadow-[0_12px_36px_rgba(0,0,0,0.8)]">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/logo-mark.png"
                alt="Bitgard Logo"
                width={26}
                height={26}
                className="object-contain"
                priority
              />
              <span className="font-heading font-semibold text-base tracking-[0.14em] text-white">
                BITGARD
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/#products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
              >
                Subscribe
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                className="h-9 w-9 rounded-xl bg-white/[0.06] border border-white/10 text-neutral-200 flex items-center justify-center hover:text-white transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2.5 flex flex-col bg-[#0d0d0d]/95 backdrop-blur-2xl border border-white/[0.12] p-3 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.9)] max-h-[75vh] overflow-y-auto"
              >
                {navItems.map((navItem) => {
                  const active = isRouteActive(navItem.link);
                  return (
                    <div key={navItem.name} className="border-b border-white/[0.06] last:border-b-0">
                      <Link
                        href={navItem.link}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-3 px-2 text-sm font-medium transition-colors",
                          active ? "text-primary" : "text-neutral-200 hover:text-white"
                        )}
                      >
                        <span>{navItem.name}</span>
                        {navItem.dropdown && <ChevronDown className="w-4 h-4 opacity-50" />}
                      </Link>
                      {navItem.dropdown && (
                        <div className="pl-3 pr-2 pb-2.5 flex flex-col gap-1">
                          {navItem.dropdown.map((dropItem) => (
                            <Link
                              key={dropItem.name}
                              href={dropItem.link}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 py-2 px-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                            >
                              {dropItem.icon}
                              <span className="text-xs font-medium">{dropItem.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </>
  );
};
