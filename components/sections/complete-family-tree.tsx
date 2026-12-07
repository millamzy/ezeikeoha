"use client";

import * as React from "react";
import {
  Crown,
  Heart,
  Search,
  AlertTriangle,
  Calendar,
  BookOpen,
  Users,
  GitFork,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  BROCHURE_ANCESTRAL_CHAIN,
  COMPLETE_WIVES_GENEALOGY,
  MALE_BIRTH_REGISTRY,
  GenealogyFamilyNode,
  WifeLineageComplete,
} from "@/lib/genealogy-data";

function nodeMatchesQuery(node: GenealogyFamilyNode, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (node.parents.toLowerCase().includes(q)) return true;
  if (node.children.some((c) => c.toLowerCase().includes(q))) return true;
  if (node.subFamilies?.some((sub) => nodeMatchesQuery(sub, query))) return true;
  return false;
}

/**
 * Renders a horizontal + vertical tree branching rail for N child columns on desktop,
 * and a clean vertical stem on mobile.
 */
function TreeBranchRail({ count }: { count: number }) {
  if (count <= 0) return null;

  if (count === 1) {
    return (
      <div className="flex flex-col items-center">
        <div className="w-0.5 h-6 bg-[#D97706]" />
        <div className="w-2 h-2 rotate-45 border-r-2 border-b-2 border-[#D97706] -mt-1.5 mb-1" />
      </div>
    );
  }

  // Calculate left/right inset so the horizontal bar spans from center of 1st col to center of last col
  const insetPercent = 100 / (count * 2);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Vertical stem down from parent */}
      <div className="w-0.5 h-5 bg-[#D97706]" />

      {/* Desktop horizontal rail + vertical drops */}
      <div className="hidden lg:block w-full relative h-6">
        <div
          style={{ left: `${insetPercent}%`, right: `${insetPercent}%` }}
          className="absolute top-0 h-0.5 bg-[#D97706]"
        />
        {Array.from({ length: count }).map((_, idx) => {
          const leftPos = insetPercent + idx * (100 / count);
          return (
            <div
              key={idx}
              style={{ left: `${leftPos}%` }}
              className="absolute top-0 w-0.5 h-6 bg-[#D97706] -translate-x-1/2"
            />
          );
        })}
      </div>
    </div>
  );
}

function GenealogyNodeTree({
  node,
  theme,
  depth = 0,
  searchQuery,
}: {
  node: GenealogyFamilyNode;
  theme: WifeLineageComplete["theme"];
  depth?: number;
  searchQuery: string;
}) {
  if (searchQuery && !nodeMatchesQuery(node, searchQuery)) {
    return null;
  }

  const visibleSubs = (node.subFamilies ?? []).filter((sub) =>
    nodeMatchesQuery(sub, searchQuery)
  );
  const isMarriage = node.parents.includes("/");

  // Cap nested grids to at most 2 columns so cards never become too narrow and clip names
  const subGridCols =
    visibleSubs.length === 1
      ? "grid-cols-1 max-w-md mx-auto"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className="flex flex-col items-center w-full">
      {/* Rounded Rectangular Family Card */}
      <div
        style={{
          backgroundColor: theme.hexBg,
          borderColor: theme.hexBorder,
        }}
        className={`w-full ${
          visibleSubs.length > 1 && depth === 0 ? "max-w-lg" : ""
        } rounded-2xl border-2 overflow-hidden ${
          depth === 0 ? "shadow-heritage" : "shadow-sm"
        }`}
      >
        {/* Dark Header matching 1st Wife style */}
        <div
          style={{ backgroundColor: theme.hexHeader, color: "#FFFFFF" }}
          className="px-4 py-2.5 text-white flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-start space-x-2">
            {isMarriage && (
              <span
                title="Marriage Connection"
                className="w-5 h-5 mt-0.5 rounded-full bg-white/20 border border-white/50 flex items-center justify-center flex-shrink-0"
              >
                <Heart className="w-2.5 h-2.5 text-white fill-white/60" />
              </span>
            )}
            <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-snug break-words">
              {node.parents}
            </h4>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/30 text-white border border-white/30 flex-shrink-0">
            {node.sourcePage}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-3.5 space-y-2.5">
          {node.flagNote && (
            <div className="flex items-start space-x-1.5 text-[11px] text-amber-900 bg-white/90 border border-amber-400 rounded-lg px-2.5 py-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>{node.flagNote}</span>
            </div>
          )}

          {node.children.length > 0 && (
            <div className="space-y-1">
              {node.children.map((child, idx) => {
                const highlighted =
                  searchQuery &&
                  child.toLowerCase().includes(searchQuery.toLowerCase());
                return (
                  <div
                    key={`${node.id}-child-${idx}`}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-semibold leading-snug break-words ${
                      highlighted
                        ? "bg-[#D86E26] text-white border-[#78350F] font-bold"
                        : "bg-white text-[#1E110A] border-sand-border"
                    }`}
                  >
                    {child}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Connected Tree Branching to Sub-Families */}
      {visibleSubs.length > 0 && (
        <div className="w-full flex flex-col items-center">
          <TreeBranchRail count={Math.min(visibleSubs.length, 2)} />
          <div className={`w-full grid ${subGridCols} gap-4 items-start`}>
            {visibleSubs.map((sub) => (
              <div key={sub.id} className="flex flex-col items-center w-full">
                {/* Mobile connector indicator when stacked */}
                {visibleSubs.length > 1 && (
                  <div className="lg:hidden w-0.5 h-4 bg-[#D97706] -mt-2 mb-1" />
                )}
                <GenealogyNodeTree
                  node={sub}
                  theme={theme}
                  depth={depth + 1}
                  searchQuery={searchQuery}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function WifeBranchTreeSection({
  wife,
  nodes,
  sectionLabel,
  searchQuery,
}: {
  wife: WifeLineageComplete;
  nodes: GenealogyFamilyNode[];
  sectionLabel: string;
  searchQuery: string;
}) {
  const visibleNodes = nodes.filter((node) => nodeMatchesQuery(node, searchQuery));
  if (visibleNodes.length === 0) return null;

  const gridCols =
    visibleNodes.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : visibleNodes.length === 2
      ? "grid-cols-1 lg:grid-cols-2"
      : "grid-cols-1 lg:grid-cols-2";

  return (
    <div className="rounded-3xl border-2 border-sand-border bg-white/60 p-5 sm:p-8 shadow-sm flex flex-col items-center">
      {/* Root Wife Card at Top of Branch Tree */}
      <div
        style={{
          backgroundColor: wife.theme.hexHeader,
          borderColor: wife.theme.hexBorder,
        }}
        className="w-full max-w-md rounded-2xl border-2 text-white p-5 text-center shadow-heritage space-y-1"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/85 block">
          {wife.wifeTitle} • {sectionLabel}
        </span>
        <h3 className="font-serif text-2xl font-bold text-white">
          {wife.isNameUnknown ? "First Wife (Name Unknown)" : wife.wifeName}
        </h3>
      </div>

      {/* Tree Rail Connecting Wife to Primary Children/Families */}
      <TreeBranchRail count={Math.min(visibleNodes.length, 2)} />

      {/* Connected Child Family Trees */}
      <div className={`w-full grid ${gridCols} gap-8 items-start`}>
        {visibleNodes.map((node) => (
          <GenealogyNodeTree
            key={node.id}
            node={node}
            theme={wife.theme}
            depth={0}
            searchQuery={searchQuery}
          />
        ))}
      </div>
    </div>
  );
}

export function CompleteFamilyTree() {
  const [selectedWifeId, setSelectedWifeId] = React.useState<string>("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const visibleWives = React.useMemo(() => {
    return COMPLETE_WIVES_GENEALOGY.filter((w) =>
      selectedWifeId === "all" ? true : w.id === selectedWifeId
    );
  }, [selectedWifeId]);

  const filteredRegistry = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MALE_BIRTH_REGISTRY;
    return MALE_BIRTH_REGISTRY.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) || entry.dob.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. HERO TITLE & ANCESTRAL FOUNDATION */}
      <section className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <GitFork className="w-3.5 h-3.5 text-gold-dark" />
            <span>Authoritative Brochure Genealogy (Pages 01–40)</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest tracking-tight uppercase">
            Ezeikeoha Ndefo Family Tree
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Reconstructed directly from the 40-page <strong>NDEFO FAMILY TREE brochure</strong>, preserving every documented name, marriage, and generation across all four wives.
          </p>
        </div>

        {/* Ancestral Chain (Page 03) */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] font-bold uppercase tracking-widest text-gold-dark mb-4">
            Ancestral Foundation (Page 03)
          </span>
          <div className="flex flex-col items-center">
            {BROCHURE_ANCESTRAL_CHAIN.map((ancestor, idx) => {
              const isPatriarch = idx === BROCHURE_ANCESTRAL_CHAIN.length - 1;
              return (
                <div key={ancestor.name} className="flex flex-col items-center">
                  <div
                    className={`rounded-xl text-center transition-all ${
                      isPatriarch
                        ? "px-8 py-5 bg-forest-dark text-white border-2 border-gold shadow-heritage-lg min-w-[280px] sm:min-w-[360px]"
                        : "px-6 py-2.5 bg-white text-forest border-2 border-sand-border shadow-sm min-w-[210px]"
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
                        isPatriarch ? "text-2xl sm:text-3xl text-white" : "text-base text-forest"
                      }`}
                    >
                      {ancestor.name}
                    </p>
                    {!isPatriarch && (
                      <span className="text-[10px] uppercase tracking-wider text-charcoal-muted">
                        {ancestor.note}
                      </span>
                    )}
                  </div>
                  {!isPatriarch && <div className="w-0.5 h-5 bg-gold" />}
                </div>
              );
            })}
          </div>

          {/* Distinguishable Marriage Connector to Four Wives */}
          <div className="flex flex-col items-center">
            <div className="w-1.5 h-6 border-x-2 border-gold" />
            <div className="px-4 py-1 rounded-full bg-gold text-forest-dark text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-sm">
              <Heart className="w-3 h-3 fill-forest-dark" />
              <span>Four Wives &amp; Descendant Lineages (Pages 04–05)</span>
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

        {/* 4 Wives Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPLETE_WIVES_GENEALOGY.map((wife) => (
            <div
              key={wife.id}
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
                <h2 className="font-serif text-xl font-bold text-white">
                  {wife.isNameUnknown ? "(Name Unknown)" : wife.wifeName}
                </h2>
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
            </div>
          ))}
        </div>
      </section>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl p-5 border border-sand-border shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any family member, spouse, or family name..."
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedWifeId("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
              selectedWifeId === "all"
                ? "bg-forest text-white border-forest"
                : "bg-sand-light text-charcoal-muted border-sand-border hover:text-forest"
            }`}
          >
            All 4 Wives
          </button>
          {COMPLETE_WIVES_GENEALOGY.map((wife) => (
            <button
              key={wife.id}
              type="button"
              onClick={() => setSelectedWifeId(wife.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                selectedWifeId === wife.id
                  ? "bg-forest text-white border-forest"
                  : "bg-sand-light text-charcoal-muted border-sand-border hover:text-forest"
              }`}
            >
              {wife.wifeTitle}: {wife.isNameUnknown ? "Unknown" : wife.wifeName}
            </button>
          ))}
        </div>
      </div>

      {/* 2. DETAILED FAMILY BRANCHES (Pages 04–17) */}
      <section aria-label="Male and Core Family Lineages" className="space-y-10">
        <div className="border-b border-sand-border pb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="gold" className="text-[10px] font-bold mb-2">
              BROCHURE PAGES 04–17
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest uppercase">
              Family Branches &amp; Male Lineages
            </h2>
          </div>
          <span className="text-xs text-charcoal-muted flex items-center space-x-1.5">
            <BookOpen className="w-4 h-4 text-gold-dark" />
            <span>Connected Tree Hierarchy • Heart = Marriage</span>
          </span>
        </div>

        <div className="space-y-12">
          {visibleWives.map((wife) => (
            <WifeBranchTreeSection
              key={`${wife.id}-male`}
              wife={wife}
              nodes={wife.maleLineages}
              sectionLabel="Family Branch Tree"
              searchQuery={searchQuery}
            />
          ))}
        </div>
      </section>

      {/* 3. WOMEN OF THE EZEIKEOHA NDEFO FAMILY (Pages 18–39) */}
      <section
        id="women-of-the-family"
        aria-label="Women of the Ezeikeoha Ndefo Family"
        className="space-y-10 pt-6 border-t-2 border-gold/40"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="gold" className="text-xs font-bold">
            BROCHURE PAGES 18–39
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest uppercase flex items-center justify-center space-x-2">
            <Users className="w-7 h-7 text-gold-dark" />
            <span>Women of the Ezeikeoha Ndefo Family</span>
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Dedicated connected family tree of the four wives, daughters, married female lineages,
            and their descendants as documented in the Women&apos;s Section of the brochure.
          </p>
        </div>

        <div className="space-y-12">
          {visibleWives.map((wife) => (
            <WifeBranchTreeSection
              key={`${wife.id}-women`}
              wife={wife}
              nodes={wife.womenLineages}
              sectionLabel="Women's Lineage Tree"
              searchQuery={searchQuery}
            />
          ))}
        </div>
      </section>

      {/* 4. CHRONOLOGICAL BIRTH REGISTRY (Page 40) */}
      <section aria-label="Documented Dates of Birth" className="space-y-6 pt-6 border-t border-sand-border">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="gold" className="text-[10px] font-bold mb-2">
              BROCHURE PAGE 40
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest uppercase">
              Documented Male Birthdates Registry
            </h2>
          </div>
          <span className="text-xs text-charcoal-muted flex items-center space-x-1.5">
            <Calendar className="w-4 h-4 text-gold-dark" />
            <span>{filteredRegistry.length} of 32 Entries</span>
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-sand-border shadow-heritage overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand-border">
            {filteredRegistry.map((entry) => (
              <div
                key={entry.no}
                className="bg-white p-3.5 flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-forest text-gold font-bold text-[10px] flex items-center justify-center flex-shrink-0">
                    {entry.no}
                  </span>
                  <span className="font-semibold text-[#1E110A] leading-snug">
                    {entry.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-gold-dark font-bold flex-shrink-0">
                  {entry.dob}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
