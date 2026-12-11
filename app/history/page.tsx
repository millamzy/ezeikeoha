import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Scroll, ArrowRight, Quote, Award, Users, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EZEIKEOHA_BIOGRAPHY } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Biography of Ezeikeoha Ndefo | Family History & Heritage",
  description:
    "The documented biography of Ezeikeoha Ndefo (born c. 1847) of Otolo Nnewi — warrior-leader, farmer, hunter, and progenitor of the Ezeikeoha Ndefo Family.",
};

export default function HistoryPage() {
  return (
    <div className="py-16 sm:py-20 bg-sand pattern-sand-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Scroll className="w-3.5 h-3.5 text-gold-dark" />
            <span>Official Family Biography &amp; Chronicles</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight">
            {EZEIKEOHA_BIOGRAPHY.title}
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Born around 1847 in Otolo, Nnewi — mighty warrior-leader of the
            community, hardworking farmer, fearless hunter, and patriarch of an
            enduring lineage.
          </p>
        </div>

        {/* Ancestral Lineage Chain & Stats */}
        <div className="bg-forest-dark text-sand-light rounded-2xl p-6 sm:p-8 border-2 border-gold/50 shadow-heritage-lg space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              Documented Ancestral Lineage (Otolo Nnewi)
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {EZEIKEOHA_BIOGRAPHY.lineageChain.map((ancestor, idx) => (
                <div key={ancestor} className="flex items-center space-x-2">
                  <span
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-bold border ${
                      idx === EZEIKEOHA_BIOGRAPHY.lineageChain.length - 1
                        ? "bg-gold text-forest-dark border-gold"
                        : "bg-forest text-sand-light border-gold/30"
                    }`}
                  >
                    {ancestor}
                  </span>
                  {idx < EZEIKEOHA_BIOGRAPHY.lineageChain.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-gold" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-forest-light/40 text-center">
            <div className="p-3 rounded-xl bg-forest/70 border border-gold/25">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold block">
                c. 1847
              </span>
              <span className="text-[11px] uppercase tracking-wider text-sand/80">
                Year of Birth
              </span>
            </div>
            <div className="p-3 rounded-xl bg-forest/70 border border-gold/25">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold block">
                {EZEIKEOHA_BIOGRAPHY.stats.wives}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-sand/80">
                Wives in Nnewi
              </span>
            </div>
            <div className="p-3 rounded-xl bg-forest/70 border border-gold/25">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold block">
                {EZEIKEOHA_BIOGRAPHY.stats.children}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-sand/80">
                Children (7 Sons, 6 Daughters)
              </span>
            </div>
            <div className="p-3 rounded-xl bg-forest/70 border border-gold/25">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-gold block">
                {EZEIKEOHA_BIOGRAPHY.stats.grandchildren}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-sand/80">
                Grandchildren
              </span>
            </div>
          </div>
        </div>

        {/* Main Biography Chapters + Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            {EZEIKEOHA_BIOGRAPHY.sections.map((section, idx) => (
              <article
                key={section.id}
                id={section.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-sand-border shadow-heritage space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-lg bg-forest text-gold font-serif font-bold text-sm flex items-center justify-center flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
                    {section.heading}
                  </h2>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Highlight Igbo Proverb right inside the Leopard Account chapter */}
                {section.id === "leopard-account" && (
                  <blockquote className="mt-4 p-5 rounded-xl bg-forest-dark text-sand-light border-l-4 border-gold space-y-2">
                    <div className="flex items-center space-x-2 text-gold text-xs font-bold uppercase tracking-wider">
                      <Quote className="w-4 h-4" />
                      <span>Igbo Proverb</span>
                    </div>
                    <p className="font-serif italic text-base sm:text-lg text-gold-soft font-semibold">
                      &ldquo;{EZEIKEOHA_BIOGRAPHY.proverb.igbo}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-sand/85 leading-relaxed">
                      In essence: &ldquo;{EZEIKEOHA_BIOGRAPHY.proverb.english}&rdquo;
                    </p>
                  </blockquote>
                )}
              </article>
            ))}
          </div>

          {/* Right Sticky Column: Visual Scroll, Signatories & Actions */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-heritage-lg bg-forest-dark">
              <div className="relative aspect-square w-full bg-white">
                <Image
                  src="/images/ezeikeoha-ndefo.jpg"
                  alt="Portrait of Ezeikeoha Ndefo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="p-6 bg-forest text-sand-light border-t border-forest-light/40">
                <p className="font-serif text-lg font-bold text-gold">
                  Ezeikeoha Ndefo
                </p>
                <p className="text-xs text-sand/80 mt-1 leading-relaxed">
                  Patriarch of the Ezeikeoha Ndefo Family (Otolo Nnewi) — preserving his courage, magnanimity, and legacy across all four kindred branches.
                </p>
              </div>
            </div>

            {/* Acknowledgement & Official Signatories */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sand-border shadow-heritage space-y-5">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-gold-dark" />
                <h3 className="font-serif text-xl font-bold text-forest">
                  Acknowledgement &amp; Attestation
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                {EZEIKEOHA_BIOGRAPHY.acknowledgement}
              </p>

              <div className="pt-4 border-t border-sand-border space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark block">
                  Official Family Signatories
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EZEIKEOHA_BIOGRAPHY.signatories.map((sig) => (
                    <div
                      key={sig.name}
                      className="p-3.5 rounded-xl bg-sand-light border border-sand-border space-y-0.5"
                    >
                      <p className="font-serif font-bold text-sm text-forest">
                        {sig.name}
                      </p>
                      <p className="text-[11px] text-charcoal-muted">
                        {sig.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/family-branches" className="flex-1">
                  <Button variant="forest" size="sm" className="w-full">
                    <Users className="w-4 h-4 mr-1.5 text-gold-soft" />
                    <span>View Family Tree</span>
                  </Button>
                </Link>
                <Link href="/contact" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    <span>Contribute Records</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
