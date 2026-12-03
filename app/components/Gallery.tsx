"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { LazyImage } from "./LazyMedia";

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  description: string;
}

interface GalleryProps {
  images: GalleryItem[];
}

export default function Gallery({ images }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(images.map((item) => item.category)));
    return ["All", ...unique];
  }, [images]);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images;
    return images.filter((item) => item.category === activeCategory);
  }, [images, activeCategory]);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="relative py-28 lg:py-36 px-6">
      <div className="hairline-divider max-w-7xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-body text-xs tracking-[0.3em] text-primary uppercase mb-4">
            Culinary Portfolio
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-4">
            A Taste of Our{" "}
            <span className="italic font-normal rose-gold-text">Work</span>
          </h2>
          <p className="font-body text-sm sm:text-base text-muted-foreground">
            Real dishes prepared and plated by Chef Nompumelelo Angela Manana across
            hot kitchen, seafood, banqueting, and patisserie.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`font-body text-xs tracking-[0.14em] uppercase px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer border ${
                  active
                    ? "bg-primary text-primary-foreground border-primary font-medium shadow-[0_0_20px_rgba(220,161,146,0.28)]"
                    : "bg-white/[0.03] text-foreground/75 border-white/10 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dish Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, i) => (
              <motion.button
                key={img.src}
                layout
                type="button"
                onClick={() => setSelectedIndex(i)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-3xl group cursor-pointer text-left border border-white/[0.08] hover:border-primary/40 transition-colors duration-500 aspect-[4/5] bg-card"
              >
                <LazyImage
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Expand size={14} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-body text-[10px] tracking-[0.22em] uppercase text-primary mb-1">
                    {img.category}
                  </p>
                  <p className="font-display text-lg sm:text-xl text-foreground leading-snug mb-1.5">
                    {img.alt}
                  </p>
                  <p className="font-body text-xs text-foreground/70 line-clamp-2 leading-relaxed">
                    {img.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && filteredImages[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 w-11 h-11 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous dish"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={filteredImages[selectedIndex].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={filteredImages[selectedIndex].src}
                alt={filteredImages[selectedIndex].alt}
                className="max-h-[70vh] w-auto rounded-2xl object-contain border border-white/10 shadow-2xl"
              />
              <div className="mt-5 text-center max-w-xl px-4">
                <p className="font-body text-[11px] tracking-[0.25em] uppercase text-primary mb-1">
                  {filteredImages[selectedIndex].category}
                </p>
                <p className="font-display text-2xl text-foreground mb-2">
                  {filteredImages[selectedIndex].alt}
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {filteredImages[selectedIndex].description}
                </p>
                <p className="font-body text-xs text-muted-foreground/70 mt-3">
                  {selectedIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next dish"
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
