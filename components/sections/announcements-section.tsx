"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FAMILY_ANNOUNCEMENTS } from "@/lib/data";

export function AnnouncementsSection() {
  return (
    <section
      id="announcements"
      aria-label="Family Announcements"
      className="py-20 lg:py-28 bg-white border-t border-sand-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
            <span>Official Dispatches</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight">
            Latest Family Updates
          </h2>
          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
            Stay informed with verified communications, educational grant notices,
            and general resolutions issued by the Central Secretariat.
          </p>
        </div>

        {/* Announcements List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FAMILY_ANNOUNCEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex"
            >
              <Card className="flex flex-col w-full bg-sand-light/50 border-sand-border hover:border-gold/50 group transition-all duration-300">
                <CardHeader className="p-6 pb-3">
                  <div className="flex items-center justify-between text-xs text-charcoal-muted mb-2.5">
                    <span className="font-semibold text-gold-dark uppercase tracking-wider bg-gold-light px-2.5 py-0.5 rounded-full border border-gold/25">
                      {item.category}
                    </span>
                    <span className="flex items-center space-x-1 text-charcoal-muted">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-gold-dark" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <CardTitle className="font-serif text-lg sm:text-xl font-bold text-forest group-hover:text-gold-dark transition-colors leading-snug">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-6 pt-0 flex-1">
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {item.excerpt}
                  </p>
                </CardContent>

                <CardFooter className="p-6 pt-0 border-t border-sand-border/70 mt-auto">
                  <Link
                    href={`/events#${item.id}`}
                    className="inline-flex items-center text-xs font-semibold text-forest group-hover:text-gold-dark transition-colors"
                  >
                    <span>Read Full Dispatch</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Security & Confidentiality Policy Tag */}
        <div className="mt-14 max-w-xl mx-auto flex items-center justify-center space-x-2 text-xs text-charcoal-muted text-center">
          <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0" />
          <span>
            Confidentiality Guarantee: Administrative deliberations, member dues, and sensitive records are restricted to authenticated executive roles.
          </span>
        </div>
      </div>
    </section>
  );
}
