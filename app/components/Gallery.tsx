"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { LazyImage } from "./LazyMedia";

export interface GalleryItem {
  src: string;
  alt: string;
  category?: string;
}

interface GalleryProps {
  images: GalleryItem[];
}

export default function Gallery({ images }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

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
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] text-primary uppercase mb-4">
            Portfolio
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-4">
            A Taste of Our{" "}
            <span className="italic font-normal rose-gold-text">Work</span>
          </h2>
          <p className="font-body text-sm sm:text-base text-muted-foreground">
            Click any moment below to explore our plating, styling, and atmosphere up
            close.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {images.map((img, i) => {
            const spanClass =
              i === 0
                ? "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[540px]"
                : i === 1
                ? "lg:col-span-5 aspect-[4/3]"
                : i === 2
                ? "lg:col-span-5 aspect-[4/3]"
                : "sm:col-span-2 lg:col-span-12 aspect-[16/9] lg:aspect-[21/9]";

            return (
              <motion.button
                key={img.src + i}
                type="button"
                onClick={() => setSelectedIndex(i)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: i * 0.08 }}
                className={`relative overflow-hidden rounded-3xl group cursor-pointer text-left border border-white/[0.08] hover:border-primary/40 transition-colors duration-500 ${spanClass}`}
              >
                <LazyImage
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Expand size={15} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                  {img.category && (
                    <p className="font-body text-[10px] tracking-[0.25em] uppercase text-primary mb-1.5">
                      {img.category}
                    </p>
                  )}
                  <p className="font-display text-xl sm:text-2xl text-foreground">
                    {img.alt}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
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
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center"
            >
              <img
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                className="max-h-[76vh] w-auto rounded-2xl object-contain border border-white/10 shadow-2xl"
              />
              <div className="mt-5 text-center">
                {images[selectedIndex].category && (
                  <p className="font-body text-[11px] tracking-[0.25em] uppercase text-primary mb-1">
                    {images[selectedIndex].category}
                  </p>
                )}
                <p className="font-display text-xl text-foreground">
                  {images[selectedIndex].alt}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-1">
                  {selectedIndex + 1} / {images.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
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
