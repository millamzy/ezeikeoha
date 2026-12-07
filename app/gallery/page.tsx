import type { Metadata } from "next";
import { GallerySection } from "@/components/sections/gallery-section";

export const metadata: Metadata = {
  title: "Family Photo Gallery | Ezeikeoha Ndefo Family",
  description:
    "Explore the photographic archives, ancestral convocations, cultural festivals, and community celebrations of the Ezeikeoha Ndefo Family.",
};

export default function GalleryPage() {
  return (
    <div className="py-8 bg-sand pattern-sand-subtle">
      {/* Full Gallery Section with Filterable Categories and Lightbox Preview */}
      <GallerySection />
    </div>
  );
}
