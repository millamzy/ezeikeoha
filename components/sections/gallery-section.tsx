"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Maximize2,
  X,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/data";

const CATEGORIES = [
  "All",
  "Gatherings",
  "Cultural Heritage",
  "Youth & Mentorship",
  "Elders & Chieftaincy",
] as const;

export function GallerySection() {
  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [selectedPhoto, setSelectedPhoto] = React.useState<GalleryItem | null>(null);

  const filteredItems = React.useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Handle ESC key to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="gallery"
      aria-label="Family Photographic Gallery & Archival Moments"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-gold-dark" />
            <span>Family Photo Gallery &amp; Archives</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight">
            Moments in Heritage
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            A visual chronicle capturing family congresses, cultural dances,
            next-generation leadership summits, and ceremonial council convocations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-forest text-sand-light border-forest shadow-md"
                    : "bg-white text-charcoal-muted border-sand-border hover:border-gold/60 hover:text-forest"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-white border border-sand-border shadow-heritage hover:shadow-heritage-lg hover:border-gold/60 transition-all duration-300 flex flex-col cursor-pointer"
                onClick={() => setSelectedPhoto(item)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-dark">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 bg-forest-dark/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-gold/30 text-[10px] font-bold text-gold uppercase tracking-wider">
                    {item.category}
                  </div>

                  {/* Expand Icon Button */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-forest-dark/80 text-gold-soft flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-gold/30">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Overlay Title & Date on Image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] text-gold font-semibold tracking-wider uppercase block mb-0.5">
                      {item.date}
                    </span>
                    <h3 className="font-serif text-lg font-bold line-clamp-1 group-hover:text-gold-soft transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Description Caption */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <div className="pt-2 border-t border-sand-border/70 flex items-center justify-between text-xs font-semibold text-forest group-hover:text-gold-dark transition-colors">
                    <span>Enlarge Photograph</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Contribution to Family Archive Notice */}
        <div className="mt-14 p-6 rounded-2xl bg-white border border-sand-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <h4 className="font-serif text-base font-bold text-forest">
              Do you possess historical family photographs or artifacts?
            </h4>
            <p className="text-xs text-charcoal-muted">
              Submit your branch memories and portraits to the Central Secretariat Heritage Archive Committee.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-forest text-sand-light hover:bg-forest-light text-xs font-semibold transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Submit Archival Photos</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal Dialog */}
      <AnimatePresence>
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Modal Backdrop click to close */}
            <div
              className="absolute inset-0"
              onClick={() => setSelectedPhoto(null)}
            />

            {/* Modal Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative z-10 w-full max-w-3xl rounded-2xl bg-white overflow-hidden border-2 border-gold shadow-2xl"
            >
              {/* Image Preview */}
              <div className="relative aspect-[16/10] w-full bg-forest-dark">
                <Image
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  fill
                  className="object-contain"
                />
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-gold hover:text-forest-dark transition-colors"
                  aria-label="Close photo preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Caption and Meta */}
              <div className="p-6 sm:p-8 bg-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="gold" className="text-xs font-bold">
                    {selectedPhoto.category}
                  </Badge>
                  <span className="text-xs text-charcoal-muted flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                    <span>{selectedPhoto.date}</span>
                  </span>
                </div>

                <h3
                  id="modal-title"
                  className="font-serif text-2xl font-bold text-forest"
                >
                  {selectedPhoto.title}
                </h3>

                <p className="text-sm text-charcoal/85 leading-relaxed">
                  {selectedPhoto.description}
                </p>

                <div className="pt-3 border-t border-sand-border flex items-center justify-between text-xs text-charcoal-muted">
                  <span>Ezeikeoha Ndefo Family Archival Registry</span>
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(null)}
                    className="font-semibold text-forest hover:text-gold-dark transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
