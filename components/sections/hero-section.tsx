"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-forest-dark text-sand-light pt-8 pb-16 lg:py-24"
    >
      {/* African Heritage Pattern Background from uploaded motif */}
      <div className="absolute inset-0 pattern-african-subtle opacity-75 pointer-events-none" />

      {/* Radiant Warm Ambient Light Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gold/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-[500px] h-[350px] bg-terracotta/25 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading and Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-forest border border-gold/40 text-gold-soft text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>UNITED BY HERITAGE. STRENGTHENED BY FAMILY.</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
              Ezeikeoha Ndefo <br className="hidden sm:inline" />
              <span className="text-gold-soft relative inline-block">
                Family
                <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-gradient-to-r from-gold via-gold-soft to-transparent rounded-full" />
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg md:text-xl text-sand/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal pt-2">
              Welcome to the digital home of the Ezeikeoha Ndefo Family. A place
              where our heritage is preserved, our bonds are strengthened, and
              generations come together to build a lasting legacy.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 sm:pt-6">
              <Link href="#about" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="gold"
                  className="w-full sm:w-auto shadow-gold-glow flex items-center justify-center space-x-2"
                >
                  <Users className="w-4 h-4 mr-2" />
                  <span>Explore Our Family</span>
                </Button>
              </Link>
            </div>

            {/* Heritage Values Sub-ticker */}
            <div className="pt-6 border-t border-forest-light/40 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs sm:text-sm text-sand/75">
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>Ancestral Lineage</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>Four Kinship Branches</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>Global Fellowship</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Family Gathering Heritage Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            {/* Visual Frame with Gold Accent and Heritage Crest */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow Border */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-gold/40 via-forest-light to-gold/20 blur-sm" />

              <div className="relative rounded-2xl overflow-hidden bg-forest-dark border-2 border-gold/60 shadow-heritage-lg">
                {/* Notice for photo replacement */}
                <div className="relative aspect-[4/3] w-full bg-forest-deep overflow-hidden">
                  <Image
                    src="/images/hero-family.svg"
                    alt="Ezeikeoha Ndefo Family Extended Gathering & Reunion"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-transparent to-black/20" />
                </div>

                {/* Card overlay badge */}
                <div className="p-5 bg-gradient-to-b from-forest/90 to-forest-dark border-t border-forest-light/40">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/60 bg-black flex-shrink-0">
                        <Image
                          src="/images/family-logo.jpg"
                          alt="Emblem"
                          width={40}
                          height={40}
                          className="w-full h-full object-cover scale-[1.18]"
                        />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-bold text-white">
                          Ancestral Unity
                        </h4>
                        <p className="text-[11px] text-gold tracking-wide">
                          Ezeikeoha Heritage Gathering
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-1 rounded bg-gold/15 text-gold-soft border border-gold/30">
                      Family Archival
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-sand/60 hover:text-gold transition-colors">
        <span className="text-[10px] uppercase tracking-widest font-semibold mb-1">
          Explore
        </span>
        <a href="#about" aria-label="Scroll down to About section">
          <ChevronDown className="w-4 h-4 animate-bounce text-gold" />
        </a>
      </div>
    </section>
  );
}
