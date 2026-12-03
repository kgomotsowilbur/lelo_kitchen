"use client";

import { motion } from "framer-motion";
import { Award, ChefHat, Sparkles, Quote } from "lucide-react";
import { LazyImage } from "./LazyMedia";

interface TeamProps {
  chefImages: string[];
}

const CREDENTIALS = [
  {
    icon: ChefHat,
    title: "Qualified Culinary Artist",
    text: "Formally trained with an instinct for bold flavor harmony and modern plating.",
  },
  {
    icon: Sparkles,
    title: "Signature Aesthetic",
    text: "Every plate and table is styled with luxury precision and heartfelt warmth.",
  },
  {
    icon: Award,
    title: "Dedicated Leadership",
    text: "Personally overseeing menu creation and execution for every single booking.",
  },
];

export default function Team({ chefImages }: TeamProps) {
  const mainPortrait = chefImages[0] || "/chef_cutlery.jpg";
  const secondPortrait = chefImages[1] || "/image1.jpg";
  const thirdPortrait = chefImages[2] || "/image3.jpg";

  return (
    <section id="chef" className="relative py-28 lg:py-36 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 -right-32 -translate-y-1/2 w-[520px] h-[520px] rounded-full rose-gold-glow" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Portrait Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Primary Hero Portrait */}
              <div className="col-span-12 sm:col-span-8">
                <div className="rounded-3xl p-2 glass-strong">
                  <LazyImage
                    src={mainPortrait}
                    alt="Chef Nompumelelo Manana holding gold cutlery"
                    className="w-full aspect-[4/5] rounded-2xl"
                    imgClassName="object-top"
                  />
                </div>
              </div>

              {/* Secondary Stacked Portraits */}
              <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <div className="rounded-2xl p-1.5 glass">
                  <LazyImage
                    src={secondPortrait}
                    alt="Chef Nompumelelo Manana studio portrait"
                    className="w-full aspect-[4/5] rounded-xl"
                    imgClassName="object-top"
                  />
                </div>
                <div className="rounded-2xl p-1.5 glass">
                  <LazyImage
                    src={thirdPortrait}
                    alt="Chef Nompumelelo Manana side profile"
                    className="w-full aspect-[4/5] rounded-xl"
                    imgClassName="object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Chef Bio & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary/60" />
              <p className="font-body text-xs tracking-[0.3em] text-primary uppercase">
                Founder &amp; Executive Chef
              </p>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground leading-[1.08] mb-3">
              Meet Chef{" "}
              <span className="italic font-normal rose-gold-text">Lelo</span>
            </h2>

            <p className="font-body text-sm tracking-[0.22em] uppercase text-primary/90 mb-7">
              Nompumelelo Manana
            </p>

            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              As the heart and creative force behind Lelo &amp; Co., Chef
              Nompumelelo Manana blends refined culinary training with an unmistakable
              gift for hospitality. Based in Kinross, Mpumalanga and travelling
              nationwide, she transforms life&apos;s milestone moments into unforgettable
              feasts defined by elegance, depth of flavor, and genuine care.
            </p>

            {/* Signature Quote */}
            <div className="glass rounded-2xl p-6 mb-9 relative">
              <Quote size={20} className="text-primary/60 mb-2" />
              <p className="font-display italic text-lg sm:text-xl text-foreground/95 leading-relaxed">
                &ldquo;Every plate I send out is a love letter to the people gathered
                around the table — crafted with precision, served with soul.&rdquo;
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-5">
              {CREDENTIALS.map((cred) => (
                <div key={cred.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <cred.icon size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-medium text-foreground">
                      {cred.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {cred.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
