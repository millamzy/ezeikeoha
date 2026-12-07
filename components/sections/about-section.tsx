"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Our Family"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Representation */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Background Frame */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-gold/40 bg-sand-dark -z-0" />
              
              <div className="relative z-10 rounded-2xl overflow-hidden border border-sand-border shadow-heritage bg-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-heritage.svg"
                    alt="Who We Are - Ezeikeoha Ndefo Family Foundations"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover"
                  />
                </div>
                
                {/* Supporting Quote in Card */}
                <div className="p-6 bg-forest text-sand-light border-t-2 border-gold">
                  <p className="font-serif italic text-sm text-sand leading-relaxed">
                    &ldquo;Through unity, respect, cooperation and collective responsibility, we continue to strengthen the bonds that connect us.&rdquo;
                  </p>
                  <p className="text-xs text-gold-soft font-semibold tracking-wider mt-2 uppercase">
                    — Family Creed &amp; Heritage
                  </p>
                </div>
              </div>

              {/* Decorative Floating Pill */}
              <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center space-x-3 bg-white p-3.5 rounded-xl border border-gold/30 shadow-heritage-lg z-20">
                <div className="w-10 h-10 rounded-lg bg-forest/10 flex items-center justify-center text-forest">
                  <Heart className="w-5 h-5 text-forest" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-forest">
                    Rooted in Kinship
                  </span>
                  <span className="text-[11px] text-charcoal-muted">
                    Love, Honor &amp; Mutual Care
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
              <span>About Our Family</span>
            </div>

            {/* Main Section Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight">
              Who We Are
            </h2>

            {/* Primary Paragraphs as specified in user request */}
            <div className="space-y-4 text-base sm:text-lg text-charcoal/90 leading-relaxed font-normal">
              <p>
                The <strong className="font-semibold text-forest">Ezeikeoha Ndefo Family</strong> traces its roots to Otolo, Nnewi, descending from our founding patriarch Ezeikeoha Ndefo (born c. 1847)—a renowned warrior-leader, farmer, and hunter united by shared heritage, strong family values, love, and mutual support.
              </p>
              <p>
                Through unity, respect, cooperation and collective responsibility, his descendants across four kindred branches—from thirteen children and sixty-nine grandchildren—continue to strengthen the bonds that connect us and build a lasting legacy.
              </p>
            </div>

            {/* Core Pillars Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-forest-dark">
                  Shared Ancestral Heritage &amp; Identity
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-forest-dark">
                  Collective Responsibility &amp; Welfare
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-forest-dark">
                  Intergenerational Mentorship &amp; Growth
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-forest-dark">
                  Global Fellowship &amp; Homeland Progress
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4">
              <Link href="/about">
                <Button
                  size="lg"
                  variant="forest"
                  className="shadow-heritage flex items-center space-x-2"
                >
                  <BookOpen className="w-4 h-4 mr-2 text-gold-soft" />
                  <span>Discover Our Story</span>
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
