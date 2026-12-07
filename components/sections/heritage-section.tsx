"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Scroll, Compass, Sparkles, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EZEIKEOHA_BIOGRAPHY } from "@/lib/data";

export function HeritageSection() {
  return (
    <section
      id="heritage"
      aria-label="Family Heritage"
      className="py-20 lg:py-28 bg-forest-dark text-sand-light relative overflow-hidden"
    >
      {/* Background African motif accents */}
      <div className="absolute inset-0 pattern-african-subtle opacity-65 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[500px] h-[350px] bg-gold/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heritage Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest border border-gold/40 text-gold-soft text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Generational Legacy &amp; Archives</span>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Preserving Our Heritage. <br />
              <span className="text-gold-soft">Building Our Future.</span>
            </h2>

            {/* Specified Content Text & Authentic Biography Highlights */}
            <div className="space-y-4 text-base sm:text-lg text-sand/90 leading-relaxed font-normal">
              <p>
                Born around 1847 in Otolo, Nnewi as the son of Ezeamoka (of the lineage of Ezeagha, Nnoffor, and Otolo), <strong className="text-gold-soft">Ezeikeoha Ndefo</strong> was a mighty warrior-leader, hardworking farmer, and fearless hunter whose courage and magnanimity united his people.
              </p>
              <p>
                From his four marriages across different kindreds in Nnewi came thirteen children—seven sons and six daughters—and sixty-nine grandchildren, establishing the enduring lineage we preserve today.
              </p>
            </div>

            {/* Igbo Proverb Highlight */}
            <blockquote className="p-4 rounded-xl bg-forest/90 border-l-4 border-gold space-y-1">
              <div className="flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
                <Quote className="w-3.5 h-3.5" />
                <span>Ancestral Proverb</span>
              </div>
              <p className="font-serif italic text-sm sm:text-base text-gold-soft font-semibold">
                &ldquo;{EZEIKEOHA_BIOGRAPHY.proverb.igbo}&rdquo;
              </p>
              <p className="text-xs text-sand/80">
                &ldquo;{EZEIKEOHA_BIOGRAPHY.proverb.english}&rdquo;
              </p>
            </blockquote>

            {/* Archival Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-forest/80 border border-forest-light/40 space-y-1">
                <span className="text-xs uppercase font-bold tracking-wider text-gold">
                  Nnewi Ancestral Lineage
                </span>
                <p className="text-xs text-sand/70">
                  Otolo → Nnoffor → Ezeagha → Ezeamoka → Ezeikeoha Ndefo (c. 1847).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-forest/80 border border-forest-light/40 space-y-1">
                <span className="text-xs uppercase font-bold tracking-wider text-gold">
                  Compiled Biography
                </span>
                <p className="text-xs text-sand/70">
                  Documented from oral recollections by Rev. Assoc. Prof. Joseph Ndefo.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link href="/history">
                <Button
                  size="lg"
                  variant="gold"
                  className="shadow-gold-glow flex items-center space-x-2"
                >
                  <Scroll className="w-4 h-4 mr-2" />
                  <span>Explore Our Family History</span>
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Heritage Archival Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-gold/50 via-forest-light to-gold/20 blur-sm" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold/60 shadow-heritage-lg bg-forest-deep">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/heritage-archive.svg"
                    alt="Ezeikeoha Ancestral Heritage Archive and Lineage Scroll"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5 bg-gradient-to-b from-forest/90 to-forest-dark border-t border-forest-light/40 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white">
                      Sacred Lineage Scroll
                    </h4>
                    <p className="text-[11px] text-gold-soft">
                      Archival Documentation &amp; Genealogy
                    </p>
                  </div>
                  <Compass className="w-5 h-5 text-gold" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
