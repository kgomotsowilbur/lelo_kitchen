"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "../lib/utils";

const NAV_LINKS = [
  { label: "Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Chef Lelo", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 200;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          return;
        }
      }
      setActiveSection("#hero");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleClick = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "glass-dark py-3" : "bg-gradient-to-b from-background/80 to-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => handleClick("#hero")}
          className="relative z-50 flex items-center gap-3 group focus:outline-none cursor-pointer"
          aria-label="Lelo & Co. Home"
        >
          <img
            src="/lelo-co-logo.png"
            alt="Lelo & Co."
            className="h-12 sm:h-14 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={cn(
                  "relative font-body text-xs tracking-[0.2em] uppercase transition-colors duration-300 py-1",
                  isActive
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+27769380079"
            className="font-body text-xs tracking-[0.12em] text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
          >
            <Phone size={13} className="text-primary" />
            <span>+27 76 938 0079</span>
          </a>
          <button
            onClick={() => handleClick("#contact")}
            className="font-body text-xs font-medium tracking-[0.18em] uppercase px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_24px_rgba(220,161,146,0.2)] hover:shadow-[0_0_32px_rgba(220,161,146,0.35)] transition-all duration-300 cursor-pointer"
          >
            Book Event
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="lg:hidden relative z-50 w-10 h-10 rounded-full glass flex items-center justify-center text-primary"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-7 px-6"
          >
            {NAV_LINKS.map((link, idx) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => handleClick(link.href)}
                className="font-display text-3xl text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </motion.button>
            ))}

            <div className="hairline-divider w-40 my-2" />

            <button
              onClick={() => handleClick("#contact")}
              className="font-body text-xs font-medium tracking-[0.2em] uppercase px-9 py-3.5 rounded-full bg-primary text-primary-foreground"
            >
              Book Your Event
            </button>

            <a
              href="tel:+27769380079"
              className="font-body text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <Phone size={14} className="text-primary" />
              +27 76 938 0079
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
