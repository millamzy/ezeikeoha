import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Users, Compass, HeartHandshake, ArrowRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Ezeikeoha Ndefo Family",
  description:
    "Learn about the lineage, noble values, governance, and community mission of the Ezeikeoha Ndefo Family.",
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20 bg-sand pattern-sand-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-gold-dark" />
            <span>Our Noble Identity</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight">
            Who We Are
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            The Ezeikeoha Ndefo Family is united by a shared heritage, strong
            family values, love, mutual support and an enduring commitment to
            preserving our identity for generations to come.
          </p>
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-base text-charcoal/90 leading-relaxed">
            <h2 className="font-serif text-3xl font-bold text-forest">
              A Living Heritage of Honor and Unity
            </h2>
            <p>
              Founded on principles of collective responsibility, cultural integrity,
              and unconditional kinship, the Ezeikeoha Ndefo lineage represents
              generations of resilience, enterprise, and leadership.
            </p>
            <p>
              Through unity, respect, cooperation and collective responsibility,
              we continue to strengthen the bonds that connect us and build a
              legacy that future generations will proudly inherit.
            </p>
            <p>
              Today, our members reside across ancestral homelands and global
              diasporas, yet remain anchored in one shared ancestral identity.
              We foster educational scholarships, family welfare programs,
              genealogy documentation, and annual assemblies to ensure that the
              torch of our ancestors burns ever brighter.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link href="/family-branches">
                <Button variant="forest" size="lg" className="shadow-heritage">
                  <Users className="w-4 h-4 mr-2 text-gold-soft" />
                  <span>Explore Our Branches</span>
                </Button>
              </Link>
              <Link href="/history">
                <Button variant="outline" size="lg" className="border-forest/40">
                  <span>Discover Our History</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-heritage-lg bg-forest-dark">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-heritage.svg"
                  alt="About Ezeikeoha Ndefo Family"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 bg-forest text-sand-light border-t border-forest-light/40">
                <p className="font-serif text-lg text-gold font-bold mb-1">
                  Our Sacred Creed
                </p>
                <p className="text-xs text-sand/80 leading-relaxed">
                  &ldquo;United in Heritage. Stronger Together. Building a Lasting Legacy.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars Section */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-sand-border shadow-heritage">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest text-center mb-10">
            The Foundations of Our Family Assembly
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 p-6 rounded-xl bg-sand-light/60 border border-sand-border">
              <div className="w-10 h-10 rounded-lg bg-forest text-gold flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest">
                Ancestral Direction
              </h3>
              <p className="text-xs text-charcoal/80 leading-relaxed">
                Guided by the time-tested wisdom of our elders, traditional council governance, and consensus-based resolutions.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-xl bg-sand-light/60 border border-sand-border">
              <div className="w-10 h-10 rounded-lg bg-forest text-gold flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest">
                Mutual Welfare
              </h3>
              <p className="text-xs text-charcoal/80 leading-relaxed">
                Upholding one another through fellowship, bereavement support, celebrations of achievement, and welfare subsidies.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-xl bg-sand-light/60 border border-sand-border">
              <div className="w-10 h-10 rounded-lg bg-forest text-gold flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest">
                Future Generation
              </h3>
              <p className="text-xs text-charcoal/80 leading-relaxed">
                Equipping young family members with career mentorship, educational sponsorships, and digital skills to excel anywhere in the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
