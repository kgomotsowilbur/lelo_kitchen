"use client";

import { motion } from "framer-motion";
import { LazyImage } from "./LazyMedia";

interface AboutProps {
  heroImage: string;
  eventImage: string;
}

const HIGHLIGHTS = [
  { value: "100%", label: "Bespoke Menus" },
  { value: "10 – 500+", label: "Guest Capacity" },
  { value: "Nationwide", label: "Across South Africa" },
];

export default function About({ heroImage, eventImage }: AboutProps) {
  return (
    <section id="about" className="relative py-28 lg:py-36 px-6 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full rose-gold-glow" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary/60" />
              <p className="font-body text-xs tracking-[0.3em] text-primary uppercase">
                Our Story
              </p>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium text-foreground leading-[1.08] mb-8">
              Where Passion
              <br />
              Meets <span className="italic font-normal rose-gold-text">Precision</span>
            </h2>

            <div className="space-y-5 font-body text-base text-muted-foreground leading-relaxed">
              <p>
                <span className="text-foreground font-medium">Lelo &amp; Co.</span>{" "}
                was born from a singular conviction: food is the most intimate form of
                art. We don&apos;t simply cater events — we compose multisensory dining
                moments that linger in memory long after the final course is served.
              </p>
              <p>
                From candlelit dinner parties of ten to grand celebrations of five
                hundred, every dish is built on seasonal ingredients, refined technique,
                and unmistakable South African warmth. Each menu begins as a
                conversation — tailored, personal, and crafted exclusively for your
                occasion.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-white/[0.08]">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-2xl sm:text-3xl font-medium text-primary">
                    {item.value}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1.5 tracking-wide">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Layered Image Composition */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative lg:pl-8"
          >
            <div className="relative">
              <div className="rounded-3xl p-2 glass">
                <LazyImage
                  src={heroImage}
                  alt="Signature fine dining presentation by Lelo & Co."
                  className="w-full aspect-[4/5] rounded-2xl"
                />
              </div>

              {/* Overlapping Accent Frame */}
              <div className="hidden sm:block absolute -bottom-10 -left-10 w-52 md:w-60 rounded-2xl p-2 glass-strong shadow-2xl">
                <LazyImage
                  src={eventImage}
                  alt="Bespoke table setting and event design"
                  className="w-full aspect-square rounded-xl"
                />
              </div>

              {/* Floating Editorial Badge */}
              <div className="hidden md:flex absolute -top-5 -right-5 glass-strong rounded-2xl px-5 py-3.5 items-center gap-3 shadow-xl">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <div>
                  <p className="font-body text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                    Crafted to Order
                  </p>
                  <p className="font-display text-sm text-foreground">
                    Bespoke Culinary Studio
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
