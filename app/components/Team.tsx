"use client";

import { motion } from "framer-motion";
import { Award, ChefHat, ClipboardCheck, Quote } from "lucide-react";
import { LazyImage } from "./LazyMedia";

interface TeamProps {
  chefImages: string[];
}

const CREDENTIALS = [
  {
    icon: Award,
    title: "QCTO Occupational Chef — Level 5",
    meta: "Graceland Casino, Secunda · Nov 2023 – Nov 2026",
    text: "Completed the full three-year practical and theoretical rotational apprenticeship across hot kitchen, cold kitchen, pastry, bakery, and banqueting (awaiting trade test).",
  },
  {
    icon: ChefHat,
    title: "Commercial Catering & Event Service",
    meta: "Tees Cooking Addiction · Mar 2023 – Oct 2023",
    text: "End-to-end food preparation, cooking, baking, contemporary plating, serving, and catering execution for private clients and events.",
  },
  {
    icon: ClipboardCheck,
    title: "Culinary & Operational Standards",
    meta: "Menu Planning · Food Costing · Food Safety",
    text: "Hands-on operational command of menu design, stock control, inventory management, kitchen hygiene, and calm execution under service pace. Fluent in English & isiZulu.",
  },
];

export default function Team({ chefImages }: TeamProps) {
  const mainPortrait = chefImages[0] || "/chef_cutlery.jpg";
  const secondPortrait = chefImages[1] || "/image1.jpg";
  const kitchenPortrait = chefImages[2] || "/dishes/chef-graceland.jpg";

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
                    alt="Chef Nompumelelo Angela Manana holding gold cutlery"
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
                    alt="Chef Nompumelelo Angela Manana studio portrait"
                    className="w-full aspect-[4/5] rounded-xl"
                    imgClassName="object-top"
                  />
                </div>
                <div className="rounded-2xl p-1.5 glass relative group">
                  <LazyImage
                    src={kitchenPortrait}
                    alt="Chef Nompumelelo in Graceland Kitchen presenting plated pastry"
                    className="w-full aspect-[4/5] rounded-xl"
                    imgClassName="object-top"
                  />
                  <div className="absolute bottom-3 left-3 right-3 glass-dark rounded-lg px-2.5 py-1.5 text-center">
                    <p className="font-body text-[9px] tracking-[0.2em] uppercase text-primary">
                      Graceland Kitchen
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Chef Bio & Verified Credentials */}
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
                Occupational Chef · Hot, Cold &amp; Pastry
              </p>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground leading-[1.08] mb-3">
              Meet Chef{" "}
              <span className="italic font-normal rose-gold-text">Lelo</span>
            </h2>

            <p className="font-body text-sm tracking-[0.22em] uppercase text-primary/90 mb-7">
              Nompumelelo Angela Manana
            </p>

            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              Based in Dinwiddie, Germiston (Gauteng), Chef Nompumelelo Angela Manana
              is the founder and culinary force behind Lelo &amp; Co. Trained across
              every major station of a professional hotel and casino kitchen, she
              brings calm precision, refined plating, and genuine hospitality to every
              plate and event.
            </p>

            {/* Real Kitchen Philosophy Quote */}
            <div className="glass rounded-2xl p-6 mb-9 relative">
              <Quote size={20} className="text-primary/60 mb-2" />
              <p className="font-display italic text-lg sm:text-xl text-foreground/95 leading-relaxed">
                &ldquo;Every plate reflects discipline in preparation, respect for
                ingredients, and calm execution under the pace of service.&rdquo;
              </p>
            </div>

            {/* Verified Credentials */}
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
                    <p className="font-body text-[11px] tracking-[0.12em] uppercase text-primary/80 mb-1">
                      {cred.meta}
                    </p>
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
