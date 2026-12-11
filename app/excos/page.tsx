import type { Metadata } from "next";
import Link from "next/link";
import { Award, ShieldCheck, Users, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EXCOS_DIRECTORY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Executive Council (Excos) | Ezeikeoha Ndefo Family",
  description:
    "Meet the Executive Council (Excos) of the Ezeikeoha Ndefo Family, including the Chairman, Obi-na-Obi, General Secretary, and council officers.",
};

export default function ExcosPage() {
  return (
    <div className="py-16 sm:py-20 bg-sand pattern-sand-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-gold-dark" />
            <span>Family Leadership &amp; Governance</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight">
            Executive Council (Excos)
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            The elected and traditional officers entrusted with coordinating the
            affairs, welfare, heritage preservation, and unity of the{" "}
            <strong>Ezeikeoha Ndefo Family</strong>.
          </p>
        </div>

        {/* Excos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXCOS_DIRECTORY.map((exco) => (
            <Card
              key={exco.id}
              className={`flex flex-col border-2 shadow-heritage transition-all duration-300 ${
                exco.isVerified
                  ? "bg-white border-gold/60 hover:border-gold"
                  : "bg-white/90 border-sand-border hover:border-gold/40"
              }`}
            >
              <CardHeader className="p-6 pb-3 border-b border-sand-border/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={exco.isVerified ? "gold" : "sand"}
                    className="text-[11px] font-bold"
                  >
                    {exco.office}
                  </Badge>
                  {exco.isVerified ? (
                    <span className="inline-flex items-center text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-[11px] font-semibold text-amber-700">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      Pending Update
                    </span>
                  )}
                </div>

                <CardTitle className="font-serif text-xl sm:text-2xl font-bold text-forest pt-1">
                  {exco.name}
                </CardTitle>
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {exco.office} • Ezeikeoha Ndefo Family
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6 pt-4 flex-1">
                <p className="text-sm text-charcoal/85 leading-relaxed">
                  {exco.responsibilities}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Secretariat Update Notice */}
        <div className="bg-forest-dark text-sand-light rounded-2xl p-6 sm:p-8 border border-gold/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-heritage">
          <div className="flex items-start space-x-3.5">
            <ShieldCheck className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
                Executive Council Directory Updates
              </h2>
              <p className="text-xs sm:text-sm text-sand/80 leading-relaxed max-w-2xl">
                Mr Azuka Ndefo (Chairman) and Chief Ifeanyi Ndefo (Obi-na-Obi) are
                verified from official family documentation. Additional office
                holders (Secretary, Treasurer, Financial Secretary, Welfare/PRO)
                can be updated via the Administrator Portal or by contacting the
                Secretariat.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link href="/contact">
              <Button variant="gold" size="sm">
                <Users className="w-4 h-4 mr-1.5" />
                <span>Contact Excos</span>
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="sm"
                className="border-gold/50 text-gold-soft hover:bg-gold/10 hover:text-white"
              >
                <span>Admin Portal</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
