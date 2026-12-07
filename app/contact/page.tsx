import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact Us | Ezeikeoha Ndefo Family",
  description:
    "Get in touch with the Ezeikeoha Ndefo Family Central Secretariat for inquiries, official correspondence, and member verification.",
};

export default function ContactPage() {
  return (
    <div className="py-12 bg-sand pattern-sand-subtle">
      {/* Contact Section Component with Form & Official Placeholders */}
      <ContactSection />
    </div>
  );
}
