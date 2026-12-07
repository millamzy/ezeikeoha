"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitFork,
  Crown,
  ArrowRight,
  X,
  Layers,
  CheckCircle2,
  Heart,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FAMILY_BRANCHES, FAMILY_TREE_ROOT, FAMILY_MEMBERS, FamilyBranchItem } from "@/lib/data";

export function FamilyBranchesSection() {
  const [viewMode, setViewMode] = React.useState<"tree" | "cards">("tree");
  const [selectedBranch, setSelectedBranch] = React.useState<FamilyBranchItem | null>(null);
  const [showRootModal, setShowRootModal] = React.useState(false);
  const [customMembers, setCustomMembers] = React.useState<typeof FAMILY_MEMBERS>([]);

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem("ndefo-family-members");
      if (stored) setCustomMembers(JSON.parse(stored));
    } catch {
      setCustomMembers([]);
    }
  }, []);

  const allMembers = React.useMemo(() => {
    const ids = new Set(FAMILY_MEMBERS.map((member) => member.id));
    return [...FAMILY_MEMBERS, ...customMembers.filter((member) => !ids.has(member.id))];
  }, [customMembers]);

  return (
    <section
      id="branches"
      aria-label="Family Tree & Kinship Lineages"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <GitFork className="w-3.5 h-3.5 text-gold" />
            <span>Genealogical Tree &amp; Kinship Roots</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight">
            Our Family Tree &amp; Lineages
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Tracing our sacred genealogical descent from our revered founding
            patriarch, <strong>Ezeikeoha Ndefo</strong>, branching into four
            flourishing kinship houses.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-sand-dark border border-sand-border pt-1">
            <button
              type="button"
              onClick={() => setViewMode("tree")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                viewMode === "tree"
                  ? "bg-forest text-sand-light shadow-sm"
                  : "text-charcoal-muted hover:text-forest"
              }`}
            >
              <GitFork className="w-3.5 h-3.5 text-gold" />
              <span>Family Tree View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                viewMode === "cards"
                  ? "bg-forest text-sand-light shadow-sm"
                  : "text-charcoal-muted hover:text-forest"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-gold" />
              <span>Branch Dossiers</span>
            </button>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* TAB 1: VISUAL GENEALOGICAL FAMILY TREE */}
        {/* ------------------------------------------------------------- */}
        {viewMode === "tree" && (
          <div className="relative pt-4 pb-8">
            {/* LEVEL 1: ROOT ANCESTRAL UNION (Father & Mother) */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer w-full max-w-2xl"
                onClick={() => setShowRootModal(true)}
              >
                {/* Glow ring */}
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-gold via-terracotta to-gold opacity-40 group-hover:opacity-80 blur-md transition-opacity" />

                <div className="relative rounded-2xl p-6 sm:p-7 bg-forest-dark text-sand-light border-2 border-gold shadow-heritage-lg text-center space-y-4">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="w-8 h-8 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold">
                      <Crown className="w-4 h-4 text-gold" />
                    </span>
                    <Badge variant="gold" className="text-[11px] font-bold tracking-wider">
                      ROOT ANCESTRAL UNION • FATHER &amp; MOTHER
                    </Badge>
                  </div>

                  {/* Father & Mother Union Couple Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center pt-1">
                    <div className="sm:col-span-5 p-3.5 rounded-xl bg-forest border border-gold/40 text-center space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                        Founding Father
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                        {FAMILY_TREE_ROOT.fatherName}
                      </h3>
                      <p className="text-[11px] text-sand/75">
                        {FAMILY_TREE_ROOT.fatherTitle}
                      </p>
                    </div>

                    <div className="sm:col-span-1 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold flex items-center justify-center">
                        <Heart className="w-4 h-4 text-gold fill-gold/40" />
                      </div>
                    </div>

                    <div className="sm:col-span-5 p-3.5 rounded-xl bg-forest border border-gold/40 text-center space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                        Founding Mother
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                        {FAMILY_TREE_ROOT.motherName}
                      </h3>
                      <p className="text-[11px] text-sand/75">
                        {FAMILY_TREE_ROOT.motherTitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-gold font-medium uppercase tracking-wider">
                    {FAMILY_TREE_ROOT.origin}
                  </p>

                  <p className="text-xs text-sand/80 line-clamp-2 leading-relaxed max-w-xl mx-auto">
                    {FAMILY_TREE_ROOT.description}
                  </p>

                  <div className="pt-1 flex items-center justify-center space-x-1.5 text-[11px] text-gold font-semibold group-hover:underline">
                    <span>Inspect Progenitor Lineage</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>

              {/* VERTICAL TREE CONNECTOR TRUNK (From Root downward) */}
              <div className="w-1 h-14 bg-gradient-to-b from-gold via-gold to-gold/70 my-0 relative flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-gold animate-ping opacity-75" />
              </div>

              {/* HORIZONTAL DISTRIBUTION RAIL (Branching into 4) */}
              <div className="hidden lg:block w-full max-w-6xl relative h-10">
                {/* Horizontal Bar */}
                <div className="absolute top-0 left-[12.5%] right-[12.5%] h-1 bg-gradient-to-r from-gold via-terracotta to-gold rounded-full" />
                
                {/* 4 Vertical Stems Dropping to each Branch */}
                <div className="absolute top-0 left-[12.5%] w-1 h-10 bg-gold -translate-x-1/2" />
                <div className="absolute top-0 left-[37.5%] w-1 h-10 bg-gold -translate-x-1/2" />
                <div className="absolute top-0 left-[62.5%] w-1 h-10 bg-gold -translate-x-1/2" />
                <div className="absolute top-0 left-[87.5%] w-1 h-10 bg-gold -translate-x-1/2" />

                {/* Central Branching Junction Node */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-forest text-gold text-[10px] font-bold uppercase tracking-wider border border-gold">
                  Four Kinship Houses
                </div>
              </div>
            </div>

            {/* LEVEL 2 & 3: THE FOUR DESCENDANT BRANCHES & SUB-WINGS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mt-2 lg:mt-0">
              {FAMILY_BRANCHES.map((branch, index) => (
                <div key={branch.id} className="flex flex-col items-center">
                  {/* Mobile Connector indicator */}
                  <div className="lg:hidden w-1 h-6 bg-gold my-2" />

                  {/* Branch Node Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="w-full flex flex-col rounded-2xl bg-white border-2 border-sand-border hover:border-gold group shadow-heritage hover:shadow-heritage-lg transition-all duration-300 overflow-hidden cursor-pointer"
                    onClick={() => setSelectedBranch(branch)}
                  >
                    {/* Branch Top Image / Emblem */}
                    <div className="relative aspect-[16/10] w-full bg-forest-dark overflow-hidden border-b border-sand-border">
                      <Image
                        src={branch.imageUrl}
                        alt={branch.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-forest-dark/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-gold/40 text-[10px] font-bold text-gold uppercase tracking-wider">
                        Branch 0{branch.lineageOrder}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark block mb-1">
                          {branch.generation}
                        </span>
                        <h4 className="font-serif text-xl font-bold text-forest group-hover:text-gold-dark transition-colors">
                          {branch.name}
                        </h4>
                        <p className="text-xs text-charcoal-muted font-semibold mt-0.5">
                          {branch.focus}
                        </p>
                      </div>

                      <p className="text-xs text-charcoal/80 leading-relaxed line-clamp-2">
                        {branch.description}
                      </p>

                      {/* Father & Mother of this Branch */}
                      <div className="p-3 rounded-xl bg-sand border border-sand-border space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark block text-center">
                          Parents of {branch.name}
                        </span>
                        <div className="space-y-1.5">
                          <div className="flex items-center space-x-2 bg-white p-2 rounded-lg border border-sand-border/80">
                            <User className="w-3.5 h-3.5 text-forest flex-shrink-0" />
                            <div className="min-w-0">
                              <span className="text-[9px] uppercase font-bold text-gold-dark block leading-none">
                                Father
                              </span>
                              <span className="text-[11px] font-semibold text-forest truncate block">
                                {branch.father.name}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-center -my-1">
                            <span className="w-5 h-5 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center">
                              <Heart className="w-2.5 h-2.5 text-gold-dark fill-gold-dark/30" />
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 bg-white p-2 rounded-lg border border-sand-border/80">
                            <User className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                            <div className="min-w-0">
                              <span className="text-[9px] uppercase font-bold text-gold-dark block leading-none">
                                Mother
                              </span>
                              <span className="text-[11px] font-semibold text-forest truncate block">
                                {branch.mother.name}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-sand-border flex items-center justify-between text-xs font-semibold text-forest group-hover:text-gold-dark">
                        <span>Inspect Lineage</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.div>

                  {/* STEM DOWNWARD TO GENERATIONAL SUB-WINGS */}
                  <div className="w-0.5 h-5 bg-gradient-to-b from-gold to-sand-border my-0" />

                  {/* LEVEL 3: GENERATIONAL SUB-WINGS & KINSHIP LEAVES */}
                  <div className="w-full space-y-1.5 p-3 rounded-xl bg-white/70 border border-sand-border shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-muted block text-center mb-1">
                      Constituent Wings:
                    </span>
                    {branch.subWings.map((wing, wIdx) => (
                      <div
                        key={wIdx}
                        className="flex items-center space-x-2 text-[11px] text-forest font-medium bg-sand-light p-2 rounded-lg border border-sand-border/70"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                        <span className="line-clamp-1">{wing}</span>
                      </div>
                    ))}
                  </div>

                  {/* Family members added beneath this branch */}
                  <div className="w-full mt-2 space-y-1.5 p-3 rounded-xl bg-forest-dark/95 border border-gold/30 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold block text-center mb-1">
                      Family Members
                    </span>
                    {allMembers
                      .filter((member) => member.branchId === branch.id)
                      .filter((member) => member.role === "Family Member")
                      .map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center space-x-2 text-[11px] text-sand-light font-medium bg-forest p-2 rounded-lg border border-gold/20"
                        >
                          <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                          <span className="truncate">{member.name}</span>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Tree Footnote */}
            <div className="mt-14 p-4 rounded-xl bg-forest-dark text-sand-light text-center max-w-2xl mx-auto text-xs space-y-1 shadow-sm">
              <p className="font-semibold text-gold">Genealogical Protection &amp; Integrity</p>
              <p className="text-sand/75">
                Each branch represents a recognized kinship house descending from Ezeikeoha Ndefo. All member lineages are verified and maintained in the Central Secretariat Genealogical Registry.
              </p>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 2: DETAILED BRANCH DOSSIERS */}
        {/* ------------------------------------------------------------- */}
        {viewMode === "cards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FAMILY_BRANCHES.map((branch) => (
              <Card
                key={branch.id}
                className="flex flex-col w-full overflow-hidden border-sand-border hover:border-gold group bg-white shadow-heritage hover:shadow-heritage-lg transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-dark border-b border-sand-border">
                  <Image
                    src={branch.imageUrl}
                    alt={branch.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-forest-dark/85 backdrop-blur-sm text-gold text-[11px] font-bold px-2.5 py-1 rounded-full border border-gold/30">
                    {branch.generation}
                  </div>
                </div>

                <CardHeader className="p-6 pb-2">
                  <CardTitle className="font-serif text-xl font-bold text-forest group-hover:text-gold-dark transition-colors">
                    {branch.name}
                  </CardTitle>
                  <CardDescription className="text-xs uppercase font-semibold tracking-wider text-gold-dark pt-0.5">
                    {branch.focus}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-6 pt-2 flex-1 space-y-3">
                  <div className="p-3 rounded-xl bg-sand border border-sand-border space-y-1.5 text-xs">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-gold-dark block">
                        Branch Father
                      </span>
                      <span className="font-semibold text-forest">{branch.father.name}</span>
                    </div>
                    <div className="pt-1 border-t border-sand-border/70">
                      <span className="text-[10px] font-bold uppercase text-gold-dark block">
                        Branch Mother
                      </span>
                      <span className="font-semibold text-forest">{branch.mother.name}</span>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {branch.details}
                  </p>
                  <div className="pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-forest block mb-1.5">
                      Lineage Units:
                    </span>
                    <ul className="space-y-1">
                      {branch.subWings.map((w, i) => (
                        <li key={i} className="text-xs text-charcoal-muted flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0 border-t border-sand-border mt-auto">
                  <Link href={`/family-branches#${branch.id}`} className="w-full">
                    <Button
                      variant="outline"
                      className="w-full justify-between group-hover:bg-forest group-hover:text-sand-light transition-colors text-xs font-semibold h-10"
                    >
                      <span>View Branch Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MODAL 1: PROGENITOR ROOT INSPECTION MODAL */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {showRootModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0" onClick={() => setShowRootModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-forest-dark text-sand-light border-2 border-gold p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <button
                type="button"
                onClick={() => setShowRootModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-forest text-sand hover:bg-gold hover:text-forest-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full border-2 border-gold bg-forest p-2">
                  <Crown className="w-full h-full text-gold" />
                </div>
                <div>
                  <Badge variant="gold" className="text-[10px] font-bold">
                    FOUNDING PATRIARCH
                  </Badge>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    {FAMILY_TREE_ROOT.name}
                  </h3>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-forest/80 border border-forest-light space-y-2 text-xs">
                <div className="flex items-center justify-between text-gold">
                  <span className="font-bold uppercase tracking-wider">Homeland Seat:</span>
                  <span>{FAMILY_TREE_ROOT.origin}</span>
                </div>
                <div className="flex items-center justify-between text-sand/80">
                  <span className="font-bold uppercase tracking-wider">Historical Era:</span>
                  <span>{FAMILY_TREE_ROOT.era}</span>
                </div>
                <div className="flex items-center justify-between text-sand/80">
                  <span className="font-bold uppercase tracking-wider">Guiding Creed:</span>
                  <span>{FAMILY_TREE_ROOT.creed}</span>
                </div>
              </div>

              <p className="text-sm text-sand/90 leading-relaxed">
                {FAMILY_TREE_ROOT.description}
              </p>

              <div className="pt-2 border-t border-forest-light/60 flex items-center justify-between text-xs">
                <Link
                  href="/history"
                  className="inline-flex items-center text-gold hover:underline font-semibold"
                >
                  <span>Read Full Ancestral History</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
                <button
                  type="button"
                  onClick={() => setShowRootModal(false)}
                  className="text-sand/70 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ------------------------------------------------------------- */}
      {/* MODAL 2: BRANCH LINEAGE INSPECTION MODAL */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedBranch && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0" onClick={() => setSelectedBranch(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative z-10 w-full max-w-2xl rounded-2xl bg-white border-2 border-gold shadow-2xl overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full bg-forest-dark">
                <Image
                  src={selectedBranch.imageUrl}
                  alt={selectedBranch.name}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedBranch(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-gold hover:text-forest-dark transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute top-4 left-4 bg-forest-dark/90 px-3 py-1 rounded-full text-xs font-bold text-gold border border-gold/40">
                  Branch {selectedBranch.lineageOrder} of 4
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                    {selectedBranch.name}
                  </h3>
                  <Badge variant="gold" className="text-xs font-bold">
                    {selectedBranch.focus}
                  </Badge>
                </div>

                <p className="text-sm text-charcoal/90 leading-relaxed">
                  {selectedBranch.details}
                </p>

                {/* Father & Mother Union in Modal */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-forest-dark text-sand-light border border-gold/40">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                      Father of {selectedBranch.name}
                    </span>
                    <p className="font-serif text-base font-bold text-white">
                      {selectedBranch.father.name}
                    </p>
                    <p className="text-[11px] text-sand/75">{selectedBranch.father.title}</p>
                  </div>
                  <div className="space-y-0.5 sm:border-l sm:border-forest-light/60 sm:pl-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                      Mother of {selectedBranch.name}
                    </span>
                    <p className="font-serif text-base font-bold text-white">
                      {selectedBranch.mother.name}
                    </p>
                    <p className="text-[11px] text-sand/75">{selectedBranch.mother.title}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-sand border border-sand-border space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">
                    Active Branch Kinship Wings:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {selectedBranch.subWings.map((wing, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-white border border-sand-border text-xs text-charcoal font-medium flex items-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" />
                        <span>{wing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-sand-border flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-charcoal-muted">
                    Database Model: PostgreSQL FamilyBranch ({selectedBranch.slug})
                  </span>
                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <Link href="/contact" className="w-full sm:w-auto">
                      <Button variant="forest" size="sm" className="w-full sm:w-auto">
                        <span>Contact Branch Secretariat</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
