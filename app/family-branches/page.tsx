import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { CompleteFamilyTree } from "@/components/sections/complete-family-tree";
import { PrintTreeButton } from "@/components/sections/print-tree-button";

export const metadata: Metadata = {
  title: "Ezeikeoha Ndefo Family Tree | Complete Genealogy",
  description:
    "Complete genealogical family tree of Ezeikeoha Ndefo from Nnewi, Otolo, Nnoffor, Nnelu, Ezeagha, Ezeamoka through all four wives and descendants.",
};

export default function FamilyBranchesPage() {
  return (
    <div className="py-10 bg-sand pattern-sand-subtle space-y-10">
      {/* Top Action Bar for Print / PDF Export */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
        <div className="flex items-center space-x-2 text-xs text-charcoal-muted">
          <AlertCircle className="w-4 h-4 text-gold-dark flex-shrink-0" />
          <span>
            Authoritative Genealogy View • Print-ready layout for family reunions &amp; permanent archives
          </span>
        </div>
        <PrintTreeButton />
      </div>

      {/* Complete 40-Page Brochure Genealogy */}
      <CompleteFamilyTree />
    </div>
  );
}
