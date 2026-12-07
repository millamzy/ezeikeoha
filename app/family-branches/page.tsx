import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FamilyBranchesSection } from "@/components/sections/family-branches-section";
import { FAMILY_BRANCHES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Family Tree & Kinship Lineages | Ezeikeoha Ndefo Family",
  description:
    "Explore the genealogical family tree of the Ezeikeoha Ndefo Family, tracing our lineage from founding patriarch Ezeikeoha Ndefo through Branches A, B, C, and D.",
};

export default function FamilyBranchesPage() {
  return (
    <div className="py-12 bg-sand pattern-sand-subtle space-y-16">
      {/* 1. Visual Genealogical Tree Section */}
      <FamilyBranchesSection />

      {/* 2. In-Depth Lineage Dossiers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="border-t border-sand-border pt-12 text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold" className="text-xs font-bold">
            HISTORICAL LINEAGE ARCHIVES
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
            Constituent House Dossiers
          </h2>
          <p className="text-sm text-charcoal-muted leading-relaxed">
            Detailed custodial mandates, governance structures, and community
            wings for each kinship house of the Ezeikeoha Ndefo Family.
          </p>
        </div>

        <div className="space-y-12">
          {FAMILY_BRANCHES.map((branch) => (
            <div
              key={branch.id}
              id={branch.id}
              className="scroll-mt-28 bg-white rounded-2xl border border-sand-border shadow-heritage overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10">
                {/* Branch Emblem Visual */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-sand-border bg-forest-dark">
                    <Image
                      src={branch.imageUrl}
                      alt={branch.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-forest-dark/90 px-3 py-1 rounded-full text-xs font-bold text-gold border border-gold/40">
                      Lineage {branch.lineageOrder} of 4
                    </div>
                  </div>
                </div>

                {/* Branch Details */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase font-bold tracking-wider text-gold-dark bg-gold-light px-3 py-1 rounded-full border border-gold/30">
                      {branch.generation}
                    </span>
                    <span className="text-xs font-semibold text-charcoal-muted">
                      PostgreSQL Model: FamilyBranch ({branch.slug})
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                    {branch.name}
                  </h3>

                  <p className="text-sm font-semibold text-gold-dark uppercase tracking-wide">
                    {branch.focus}
                  </p>

                  <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed">
                    {branch.details}
                  </p>

                  {/* Father & Mother of Branch */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-forest-dark text-sand-light border border-gold/40">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                        Branch Father
                      </span>
                      <p className="font-serif text-base font-bold text-white">
                        {branch.father.name}
                      </p>
                      <p className="text-[11px] text-sand/75">{branch.father.title}</p>
                    </div>
                    <div className="sm:border-l sm:border-forest-light/50 sm:pl-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                        Branch Mother
                      </span>
                      <p className="font-serif text-base font-bold text-white">
                        {branch.mother.name}
                      </p>
                      <p className="text-[11px] text-sand/75">{branch.mother.title}</p>
                    </div>
                  </div>

                  {/* Constituent Sub-Wings */}
                  <div className="p-4 rounded-xl bg-sand border border-sand-border space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-forest block">
                      Active Lineage Units &amp; Kinship Wings:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {branch.subWings.map((wing, i) => (
                        <div
                          key={i}
                          className="p-2 rounded-lg bg-white border border-sand-border text-xs text-charcoal font-medium flex items-center space-x-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" />
                          <span>{wing}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link href="/contact">
                      <Button variant="forest" size="sm">
                        <span>Contact Branch Representative</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
