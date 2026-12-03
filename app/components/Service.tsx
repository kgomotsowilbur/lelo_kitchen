"use client";

import { motion } from "framer-motion";
import { Utensils, Users, Cake, Wine, ArrowUpRight, Check } from "lucide-react";

const SERVICES = [
  {
    number: "01",
    icon: Utensils,
    title: "Private Dining",
    eventType: "Private Dining",
    description:
      "Intimate multi-course fine dining in the comfort of your home or private venue, plated live by Chef Lelo.",
    highlights: [
      "Custom tasting menus & pairings",
      "Full on-site chef & table service",
      "Tailored to dietary preferences",
    ],
  },
  {
    number: "02",
    icon: Cake,
    title: "Weddings & Celebrations",
    eventType: "Wedding",
    description:
      "From rehearsal dinners to grand receptions and milestone celebrations, every course tells your love story.",
    highlights: [
      "Bespoke menu tastings & curation",
      "Canapés, plated mains & desserts",
      "Seamless coordination with planners",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Corporate Events & Galas",
    eventType: "Corporate Event",
    description:
      "Elevate executive luncheons, product launches, and annual galas with refined menus that leave a lasting impression.",
    highlights: [
      "Executive boardroom & gala dining",
      "Polished, punctual hospitality",
      "Scalable from 20 to 500+ guests",
    ],
  },
  {
    number: "04",
    icon: Wine,
    title: "Grazing & Cocktail Soirées",
    eventType: "Grazing & Cocktails",
    description:
      "Abundant artisanal grazing tables, gourmet canapés, and curated cocktail pairings styled as edible art.",
    highlights: [
      "Showstopping styled grazing displays",
      "Passed hors d'oeuvres & small plates",
      "Ideal for launches & bridal showers",
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation & Vision",
    description:
      "Share your date, guest count, venue, and flavor inspirations. We listen closely to understand the mood you want to create.",
  },
  {
    step: "02",
    title: "Bespoke Menu Design",
    description:
      "Chef Lelo composes a custom menu balancing seasonal ingredients, visual drama, and every guest's dietary needs.",
  },
  {
    step: "03",
    title: "Flawless Execution",
    description:
      "From mise en place to the final plated dessert, our team handles every detail so you can be fully present with your guests.",
  },
];

export default function Services() {
  const handleSelectService = (eventType: string) => {
    window.dispatchEvent(
      new CustomEvent("lelo:select-event-type", { detail: eventType })
    );
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section id="services" className="relative py-28 lg:py-36 px-6 overflow-hidden">
        <div className="hairline-divider max-w-7xl mx-auto mb-24" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-primary/60" />
                <p className="font-body text-xs tracking-[0.3em] text-primary uppercase">
                  What We Do
                </p>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground">
                Our <span className="italic font-normal rose-gold-text">Services</span>
              </h2>
            </div>

            <p className="font-body text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
              Every event is approached as a blank canvas — thoughtfully designed,
              meticulously prepared, and served with signature grace.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-7">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative glass-strong rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-primary/40 transition-all duration-500 overflow-hidden"
              >
                {/* Hover ambient sheen */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full rose-gold-glow opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <service.icon size={22} strokeWidth={1.6} />
                    </div>
                    <span className="font-display text-3xl text-primary/25 group-hover:text-primary/50 transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-medium text-foreground mb-3">
                    {service.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 font-body text-xs sm:text-sm text-foreground/80"
                      >
                        <Check size={14} className="text-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectService(service.eventType)}
                  className="inline-flex items-center gap-2 font-body text-xs font-medium tracking-[0.18em] uppercase text-primary hover:text-foreground transition-colors cursor-pointer w-fit"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Culinary Process Band */}
      <section id="process" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-80 h-80 rounded-full rose-gold-glow" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <p className="font-body text-xs tracking-[0.3em] text-primary uppercase mb-3">
                The Experience
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
                From First Spark to{" "}
                <span className="italic font-normal rose-gold-text">Final Plate</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10 lg:gap-12 relative">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  className="relative"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-display text-4xl italic text-primary">
                      {item.step}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-primary/35 to-transparent" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
