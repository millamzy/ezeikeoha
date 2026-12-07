import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Bell, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { PastEventsCarousel } from "@/components/sections/past-events-carousel";
import { FAMILY_EVENTS, FAMILY_ANNOUNCEMENTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Family Events & Gatherings | Ezeikeoha Ndefo Family",
  description:
    "Official schedule of upcoming Ezeikeoha Ndefo Family assemblies, mentorship summits, cultural festivals, and executive dispatches.",
};

export default function EventsPage() {
  return (
    <div className="py-16 sm:py-20 bg-sand pattern-sand-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Banner Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-gold-dark" />
            <span>Public Family Calendar</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight">
            Events &amp; Gatherings
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Discover upcoming public family convocations, educational summits,
            and heritage festivals designed to unite our members across all generations.
          </p>
        </div>

        {/* Events Grid */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest border-b border-sand-border pb-3 flex flex-wrap items-center justify-between gap-2">
            <span>December 2026 – January 2027 Activities</span>
            <span className="text-xs uppercase font-sans font-semibold text-gold-dark bg-gold-light px-3 py-1 rounded-full">
              Tentative Schedule
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FAMILY_EVENTS.map((event) => (
              <Card
                key={event.id}
                id={event.id}
                className="scroll-mt-28 flex flex-col bg-white border-sand-border shadow-heritage hover:border-gold/50 transition-all duration-300"
              >
                <div className="p-6 pb-3 border-b border-sand-border/70 flex items-center justify-between">
                  <Badge variant="gold" className="text-[11px] font-bold">
                    {event.category}
                  </Badge>
                  <span className="text-xs text-charcoal-muted font-medium">
                    {event.isTentative ? "Tentative" : "Public Event"}
                  </span>
                </div>

                <CardHeader className="p-6 py-4">
                  <CardTitle className="font-serif text-xl font-bold text-forest">
                    {event.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-6 pt-0 space-y-3 flex-1">
                  <div className="space-y-2 text-xs sm:text-sm text-charcoal-muted">
                    <div className="flex items-center space-x-2 text-forest font-semibold">
                      <Calendar className="w-4 h-4 text-gold-dark" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed pt-2">
                    {event.description}
                  </p>

                  {event.activities && event.activities.length > 0 && (
                    <ul className="space-y-1.5 pt-2 border-t border-sand-border/60">
                      {event.activities.map((activity, idx) => (
                        <li
                          key={idx}
                          className="flex items-start space-x-2 text-xs text-forest font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark flex-shrink-0 mt-0.5" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>

                <CardFooter className="p-6 pt-0 border-t border-sand-border/70 mt-auto">
                  <Link href="/contact" className="w-full">
                    <Button variant="secondary" className="w-full text-xs font-semibold h-10">
                      <span>Inquire / RSVP Secretariat</span>
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Events Interactive Carousel */}
        <div className="pt-6">
          <PastEventsCarousel />
        </div>

        {/* Announcements & Updates Sub-section */}
        <div className="space-y-6 pt-8 border-t border-sand-border">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-gold-dark" />
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
              Official Family Announcements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FAMILY_ANNOUNCEMENTS.map((ann) => (
              <div
                key={ann.id}
                id={ann.id}
                className="scroll-mt-28 p-6 rounded-xl bg-white border border-sand-border shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-charcoal-muted">
                  <span className="font-semibold text-gold-dark uppercase tracking-wider">
                    {ann.category}
                  </span>
                  <span>{ann.date}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-forest">
                  {ann.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                  {ann.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Confidentiality Notice */}
        <div className="p-4 rounded-xl bg-forest-dark text-sand-light text-center text-xs space-y-1">
          <p className="font-semibold text-gold">Notice on Executive Sessions &amp; Dues</p>
          <p className="text-sand/70 max-w-2xl mx-auto">
            Internal financial audits, welfare disbursement records, and private executive council minutes are strictly restricted from the public website in compliance with family data protection protocols.
          </p>
        </div>
      </div>
    </div>
  );
}
