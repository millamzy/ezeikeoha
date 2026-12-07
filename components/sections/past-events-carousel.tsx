"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  CheckCircle2,
  Pause,
  Play,
  History,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PAST_EVENTS, PastEventItem } from "@/lib/data";

export function PastEventsCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true);
  const [direction, setDirection] = React.useState(1);

  const total = PAST_EVENTS.length;
  const currentEvent: PastEventItem = PAST_EVENTS[currentIndex];

  const paginate = React.useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrentIndex((prev) => (prev + newDirection + total) % total);
    },
    [total]
  );

  // Auto-play timer
  React.useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, paginate]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") paginate(-1);
    if (e.key === "ArrowRight") paginate(1);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      id="past-events"
      aria-label="Past Family Events & Historical Milestones"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="py-20 lg:py-28 bg-forest-dark text-sand-light relative overflow-hidden focus:outline-none"
    >
      {/* African pattern texture background */}
      <div className="absolute inset-0 pattern-african-subtle opacity-65 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gold/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-forest border border-gold/40 text-gold-soft text-xs font-semibold uppercase tracking-wider">
              <History className="w-3.5 h-3.5 text-gold" />
              <span>Historical Convocations &amp; Milestones</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Past Family Gatherings
            </h2>
            <p className="text-base text-sand/85 leading-relaxed">
              Reliving our cherished memories, landmark resolutions, and the
              enduring fellowship that built our legacy over the years.
            </p>
          </div>

          {/* Carousel Controls (Top Right Desktop) */}
          <div className="flex items-center space-x-3">
            {/* Play/Pause Autoplay */}
            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="p-2.5 rounded-full bg-forest border border-gold/40 text-gold-soft hover:bg-gold hover:text-forest-dark transition-all duration-200"
              aria-label={isAutoPlaying ? "Pause autoplay" : "Start autoplay"}
              title={isAutoPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={() => paginate(-1)}
              className="p-2.5 rounded-full bg-forest border border-gold/40 text-gold-soft hover:bg-gold hover:text-forest-dark transition-all duration-200 shadow-sm"
              aria-label="Previous past event"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={() => paginate(1)}
              className="p-2.5 rounded-full bg-forest border border-gold/40 text-gold-soft hover:bg-gold hover:text-forest-dark transition-all duration-200 shadow-sm"
              aria-label="Next past event"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Display Stage */}
        <div className="relative rounded-2xl bg-gradient-to-b from-forest to-forest-deep border-2 border-gold/40 shadow-heritage-lg overflow-hidden min-h-[500px] flex items-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentEvent.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 items-center"
            >
              {/* Left Column: Event Visual Representation */}
              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-gold/50 shadow-md bg-forest-dark">
                  <Image
                    src={currentEvent.imageUrl}
                    alt={currentEvent.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    className="object-cover"
                    priority
                  />
                  {/* Category Pill on Image */}
                  <div className="absolute top-3 left-3 bg-forest-dark/90 backdrop-blur-md px-3 py-1 rounded-full border border-gold/40 text-[11px] font-bold text-gold uppercase tracking-wider">
                    {currentEvent.category}
                  </div>
                  {/* Year Tag */}
                  <div className="absolute bottom-3 right-3 bg-gold px-3.5 py-1 rounded-full text-xs font-bold text-forest-dark shadow-sm">
                    {currentEvent.year}
                  </div>
                </div>
              </div>

              {/* Right Column: Event Narrative & Highlights */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold" className="text-xs font-bold">
                    {currentEvent.year} Historical Event
                  </Badge>
                  <span className="text-xs text-sand/70 font-medium">
                    Archive Ref: #{currentEvent.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                  {currentEvent.title}
                </h3>

                {/* Date & Location */}
                <div className="space-y-1.5 text-xs sm:text-sm text-sand/85 pt-1">
                  <div className="flex items-center space-x-2 text-gold-soft font-semibold">
                    <Calendar className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{currentEvent.date}</span>
                  </div>
                  <div className="flex items-start space-x-2 text-sand/80">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <span>{currentEvent.location}</span>
                  </div>
                </div>

                {/* Summary narrative */}
                <p className="text-sm sm:text-base text-sand/90 leading-relaxed font-normal">
                  {currentEvent.summary}
                </p>

                {/* Event Key Highlights */}
                <div className="space-y-2 pt-2 border-t border-forest-light/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold">
                    Key Assembly Milestones:
                  </h4>
                  <ul className="space-y-1.5">
                    {currentEvent.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2 text-xs sm:text-sm text-sand/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Pagination Dots & Progress */}
        <div className="flex items-center justify-center space-x-3 mt-8">
          {PAST_EVENTS.map((event, idx) => (
            <button
              key={event.id}
              type="button"
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-9 bg-gold shadow-gold-glow"
                  : "w-2.5 bg-forest-light/80 hover:bg-gold/60"
              }`}
              aria-label={`Go to slide ${idx + 1} (${event.title})`}
              aria-current={idx === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
