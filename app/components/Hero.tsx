"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

const SPECIALTIES = [
  "Hot Kitchen & Signature Mains",
  "Seafood & Bisques",
  "Cold Kitchen & Banqueting",
  "Patisserie & Artisan Bakery",
  "Private Dining & Events",
  "Gauteng · Mpumalanga · Nationwide",
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-background"
    >
      {/* Real Signature Dish Atmospheric Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/dishes/panna-cotta.jpg"
          alt="Berry Compote Panna Cotta with spun caramel sugar by Chef Nompumelelo Angela Manana"
          className="w-full h-full object-cover object-center opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/65 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,161,146,0.14)_0%,transparent_65%)]" />
      </div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24" />

      {/* Center Editorial Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass mb-8"
        >
          <Sparkles size={13} className="text-primary" />
          <span className="font-body text-[11px] tracking-[0.26em] text-foreground/85 uppercase">
            Germiston, Gauteng · Available Nationwide
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-medium text-foreground leading-[0.96] tracking-tight mb-7"
        >
          Curated Culinary
          <br />
          <span className="italic font-normal rose-gold-text">Experiences</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-base sm:text-lg text-foreground/75 max-w-xl mx-auto leading-relaxed mb-11"
        >
          Craft, precision, and contemporary plating across hot kitchen, cold
          banqueting, and patisserie — led by Chef Nompumelelo Angela Manana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 font-body text-xs font-semibold tracking-[0.2em] uppercase px-9 py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_32px_rgba(220,161,146,0.28)] hover:shadow-[0_0_44px_rgba(220,161,146,0.45)] transition-all duration-300 cursor-pointer"
          >
            <span>Reserve Your Date</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <button
            onClick={() => scrollTo("#gallery")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body text-xs font-medium tracking-[0.2em] uppercase px-9 py-4 rounded-full glass text-foreground hover:border-primary/40 hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
          >
            View Culinary Portfolio
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue + Editorial Specialty Ribbon */}
      <div className="relative z-10 w-full">
        <div className="flex justify-center mb-6">
          <motion.button
            onClick={() => scrollTo("#about")}
            aria-label="Scroll to Our Story"
            className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            <ChevronDown size={22} />
          </motion.button>
        </div>

        <div className="border-y border-white/[0.06] bg-background/60 backdrop-blur-md py-4 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[...SPECIALTIES, ...SPECIALTIES].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-8 px-6 font-body text-[11px] tracking-[0.28em] uppercase text-muted-foreground whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-primary/60 text-xs">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
