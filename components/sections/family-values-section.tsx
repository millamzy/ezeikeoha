"use client";

import { motion } from "framer-motion";
import { Shield, Crown, HeartHandshake, Flame, Sparkles } from "lucide-react";
import { FAMILY_VALUES } from "@/lib/data";

const ICON_MAP = {
  Shield: Shield,
  Crown: Crown,
  HeartHandshake: HeartHandshake,
  Flame: Flame,
};

export function FamilyValuesSection() {
  return (
    <section
      id="values"
      aria-label="Family Values"
      className="py-20 lg:py-28 bg-forest-dark text-sand-light relative overflow-hidden"
    >
      {/* Background African motif accents */}
      <div className="absolute inset-0 pattern-african-subtle opacity-70 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gold/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest border border-gold/40 text-gold-soft text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Guiding Principles</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            The Values That Unite Us
          </h2>
          <p className="text-base sm:text-lg text-sand/85 leading-relaxed">
            Our identity is rooted in the sacred moral compass passed down
            across generations, steering our decisions and forging unbreakable
            kinship.
          </p>
        </div>

        {/* 4 Elegant Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FAMILY_VALUES.map((val, index) => {
            const IconComponent = ICON_MAP[val.iconName];
            return (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="flex"
              >
                <div className="group relative flex flex-col w-full rounded-2xl p-7 bg-gradient-to-b from-forest to-forest-deep border border-gold/30 hover:border-gold transition-all duration-300 shadow-heritage hover:shadow-gold-glow">
                  {/* Subtle top indicator */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 p-3 rounded-xl bg-forest-light/60 border border-gold/40 text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-forest-dark transition-all duration-300 shadow-inner">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-gold/40 group-hover:text-gold transition-colors">
                      0{val.id}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-gold-soft transition-colors mb-2">
                    {val.title}
                  </h3>

                  <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                    {val.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-sand/80 leading-relaxed mt-auto pt-2">
                    {val.description}
                  </p>

                  {/* Bottom Accent line */}
                  <div className="mt-6 pt-4 border-t border-forest-light/40">
                    <div className="w-8 h-1 bg-gold/50 rounded-full group-hover:w-full group-hover:bg-gold transition-all duration-500" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
