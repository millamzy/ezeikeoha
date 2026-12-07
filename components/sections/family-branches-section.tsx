"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GitFork, Crown, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BROCHURE_ANCESTRAL_CHAIN,
  COMPLETE_WIVES_GENEALOGY,
} from "@/lib/genealogy-data";

export function FamilyBranchesSection() {
  return (
    <section
      id="branches"
      aria-label="Ezeikeoha Ndefo Family Tree"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <GitFork className="w-3.5 h-3.5 text-gold-dark" />
            <span>Authoritative Brochure Genealogy</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight uppercase">
            Ezeikeoha Ndefo Family Tree
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Tracing our ancestral foundation from <strong>Nnewi</strong> through{" "}
            <strong>Ezeikeoha Ndefo</strong> and his four wives:{" "}
            <strong>1st Wife (Name Unknown)</strong>, <strong>Afuzue</strong>,{" "}
            <strong>Anenechi</strong>, and <strong>Elizabeth</strong>.
          </p>
        </div>

        {/* Ancestral Foundation Chain -> Central Patriarch */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark mb-4">
            Ancestral Foundation
          </span>

          <div className="flex flex-col items-center">
            {BROCHURE_ANCESTRAL_CHAIN.map((ancestor, idx) => {
              const isPatriarch = idx === BROCHURE_ANCESTRAL_CHAIN.length - 1;
              return (
                <div key={ancestor.name} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.04 }}
                    className={`rounded-xl text-center transition-all ${
                      isPatriarch
                        ? "px-8 py-5 bg-forest-dark text-white border-2 border-gold shadow-heritage-lg min-w-[280px] sm:min-w-[360px]"
                        : "px-6 py-2 bg-white text-forest border-2 border-sand-border shadow-sm min-w-[210px]"
                    }`}
                  >
                    {isPatriarch && (
                      <div className="flex items-center justify-center space-x-1.5 mb-1">
                        <Crown className="w-4 h-4 text-gold" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                          {ancestor.note}
                        </span>
                      </div>
                    )}
                    <p
                      className={`font-serif font-bold ${
                        isPatriarch
                          ? "text-2xl sm:text-3xl text-white"
                          : "text-base text-forest"
                      }`}
                    >
                      {ancestor.name}
                    </p>
                    {!isPatriarch && (
                      <span className="text-[10px] uppercase tracking-wider text-charcoal-muted">
                        {ancestor.note}
                      </span>
                    )}
                  </motion.div>
                  {!isPatriarch && <div className="w-0.5 h-4 bg-gold" />}
                </div>
              );
            })}
          </div>

          {/* Distinguishable Marriage Connector to Four Wives */}
          <div className="flex flex-col items-center">
            <div className="w-1.5 h-6 border-x-2 border-gold" />
            <div className="px-4 py-1 rounded-full bg-gold text-forest-dark text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-sm">
              <Heart className="w-3 h-3 fill-forest-dark" />
              <span>Four Wives &amp; Descendant Lineages</span>
            </div>
            <div className="w-1.5 h-5 border-x-2 border-gold" />
          </div>

          <div className="hidden lg:block w-full relative h-8">
            <div className="absolute top-0 left-[12.5%] right-[12.5%] h-2 border-y-2 border-gold bg-gold/20 rounded-full" />
            <div className="absolute top-2 left-[12.5%] w-1.5 h-6 border-x-2 border-gold -translate-x-1/2" />
            <div className="absolute top-2 left-[37.5%] w-1.5 h-6 border-x-2 border-gold -translate-x-1/2" />
            <div className="absolute top-2 left-[62.5%] w-1.5 h-6 border-x-2 border-gold -translate-x-1/2" />
            <div className="absolute top-2 left-[87.5%] w-1.5 h-6 border-x-2 border-gold -translate-x-1/2" />
          </div>
        </div>

        {/* Four Wives Cards (Uniform Dark Amber Theme matching Family Tree Page) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPLETE_WIVES_GENEALOGY.map((wife, index) => (
            <motion.div
              key={wife.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              style={{
                backgroundColor: wife.theme.hexBg,
                borderColor: wife.theme.hexBorder,
              }}
              className="rounded-2xl border-2 shadow-heritage overflow-hidden flex flex-col"
            >
              <div
                style={{ backgroundColor: wife.theme.hexHeader }}
                className="text-white p-4 text-center space-y-1"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/90 block">
                  {wife.wifeTitle}
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  {wife.isNameUnknown ? "(Name Unknown)" : wife.wifeName}
                </h3>
              </div>

              <div className="p-4 space-y-2 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-muted block">
                  Documented Children:
                </span>
                <ul className="space-y-1.5">
                  {wife.overviewChildren.map((child, idx) => (
                    <li
                      key={idx}
                      className="text-xs font-semibold text-charcoal bg-white px-3 py-1.5 rounded-lg border border-sand-border"
                    >
                      {child}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 pt-0">
                <Link href="/family-branches" className="block">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-between bg-white hover:bg-forest hover:text-white border-amber-700/40 text-xs font-bold"
                  >
                    <span>More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main "More" CTA Button to Full Family Tree Page */}
        <div className="flex flex-col items-center space-y-3 pt-4">
          <Link href="/family-branches">
            <Button
              size="lg"
              variant="forest"
              className="shadow-heritage-lg px-8 flex items-center space-x-2"
            >
              <span>More — View Complete Family Tree</span>
              <ArrowRight className="w-4 h-4 text-gold-soft" />
            </Button>
          </Link>
          <div className="flex items-center space-x-2 text-xs text-charcoal-muted">
            <Badge variant="gold" className="text-[10px]">
              40-Page Brochure
            </Badge>
            <span>
              Explore all descendants, Women of the Ezeikeoha Ndefo Family, and birthdates registry
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
