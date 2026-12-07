"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FAMILY_EVENTS } from "@/lib/data";

export function EventsSection() {
  return (
    <section
      id="events"
      aria-label="Family Events and Gatherings"
      className="py-20 lg:py-28 bg-sand pattern-sand-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
              <span>Public Calendar</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight">
              Family Events &amp; Gatherings
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Tentative schedule of Ezeikeoha Ndefo &amp; Ezeamoka Royal Family
              activities for December 2026 – January 2027.
            </p>
          </div>

          <div>
            <Link href="/events">
              <Button
                variant="outline"
                className="border-forest/40 text-forest hover:bg-forest hover:text-sand-light"
              >
                <span>View Full Calendar</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FAMILY_EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex"
            >
              <Card className="flex flex-col w-full bg-white border-sand-border hover:border-gold/60 group shadow-heritage hover:shadow-heritage-lg transition-all duration-300">
                {/* Event Category & Date Banner */}
                <div className="p-6 pb-4 border-b border-sand-border/60 flex items-center justify-between">
                  <Badge variant="gold" className="text-[11px] font-bold">
                    {event.category}
                  </Badge>
                  <span className="text-[11px] text-charcoal-muted font-medium bg-sand px-2.5 py-1 rounded-full">
                    {event.isTentative ? "Tentative Schedule" : "Public Approved"}
                  </span>
                </div>

                <CardHeader className="p-6 py-4">
                  <CardTitle className="font-serif text-xl sm:text-2xl font-bold text-forest group-hover:text-gold-dark transition-colors line-clamp-2">
                    {event.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-6 pt-0 space-y-3.5 flex-1">
                  {/* Meta details */}
                  <div className="space-y-2 text-xs sm:text-sm text-charcoal-muted pt-1">
                    <div className="flex items-center space-x-2.5 text-forest font-semibold">
                      <Calendar className="w-4 h-4 text-gold-dark flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>

                    <div className="flex items-start space-x-2.5">
                      <MapPin className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-charcoal/80 leading-relaxed pt-2">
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
                  <Link href={`/events#${event.id}`} className="w-full">
                    <Button
                      variant="secondary"
                      className="w-full justify-between group-hover:bg-forest group-hover:text-sand-light transition-colors text-xs font-semibold h-10"
                    >
                      <span>View Event Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Privacy & Governance Notice */}
        <div className="mt-12 p-4 rounded-xl bg-sand-dark/60 border border-sand-border text-center">
          <p className="text-xs text-charcoal-muted max-w-2xl mx-auto">
            Strict Governance Notice: Only executive-approved and publicly sanctioned family events are displayed here. Internal council proceedings and committee assemblies are accessible via the Administrator Portal.
          </p>
        </div>
      </div>
    </section>
  );
}
