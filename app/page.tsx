import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { FamilyBranchesSection } from "@/components/sections/family-branches-section";
import { FamilyValuesSection } from "@/components/sections/family-values-section";
import { EventsSection } from "@/components/sections/events-section";
import { PastEventsCarousel } from "@/components/sections/past-events-carousel";
import { GallerySection } from "@/components/sections/gallery-section";
import { AnnouncementsSection } from "@/components/sections/announcements-section";
import { HeritageSection } from "@/components/sections/heritage-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Who We Are / About Section */}
      <AboutSection />

      {/* 3. Family Branches Section */}
      <FamilyBranchesSection />

      {/* 4. Family Values Section */}
      <FamilyValuesSection />

      {/* 5. Upcoming Family Events & Gatherings */}
      <EventsSection />

      {/* 6. Past Events Carousel Showcase */}
      <PastEventsCarousel />

      {/* 7. Moments in Heritage (Family Photo Gallery) */}
      <GallerySection />

      {/* 8. Family Announcements & Dispatches */}
      <AnnouncementsSection />

      {/* 9. Family Heritage & Historical Preservation */}
      <HeritageSection />

      {/* 10. Contact Section & Secretariat Inquiry Form */}
      <ContactSection />
    </>
  );
}
