import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Lock,
  ChevronRight,
  Shield,
  Heart,
} from "lucide-react";
import { CONTACT_INFO } from "@/lib/data";

const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Family Tree & Branches", href: "/family-branches" },
  { name: "Executive Council (Excos)", href: "/excos" },
  { name: "Family Events", href: "/events" },
  { name: "Family Gallery", href: "/gallery" },
  { name: "Family History", href: "/history" },
  { name: "Contact Secretariat", href: "/contact" },
];

const FAMILY_BRANCH_LINKS = [
  { name: "Family Branch A", href: "/family-branches#branch-a" },
  { name: "Family Branch B", href: "/family-branches#branch-b" },
  { name: "Family Branch C", href: "/family-branches#branch-c" },
  { name: "Family Branch D", href: "/family-branches#branch-d" },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark text-sand-light border-t border-gold/30">
      {/* Top Banner / Mottos with African Pattern Texture */}
      <div className="border-b border-gold/30 pattern-african-banner py-7 relative shadow-inner">
        <div className="absolute inset-0 bg-forest-dark/75 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
              <p className="font-serif text-gold-soft text-base sm:text-lg italic font-medium">
                &ldquo;United in Heritage. Stronger Together. Building a Lasting Legacy.&rdquo;
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-semibold text-sand/80 hover:text-gold transition-colors px-3 py-1.5 rounded border border-forest-light/60 hover:border-gold/40"
            >
              <Lock className="w-3.5 h-3.5 text-gold" />
              <span>Admin Access</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Family Emblem & Description */}
          <div className="space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/80 bg-black shadow-sm flex-shrink-0">
                <Image
                  src="/images/family-logo.jpg"
                  alt="Ezeikeoha Ndefo Crest"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover scale-[1.18]"
                />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white">
                  Ezeikeoha Ndefo
                </h3>
                <p className="text-xs text-gold uppercase tracking-wider font-semibold">
                  Family Organization
                </p>
              </div>
            </div>
            <p className="text-sm text-sand/80 leading-relaxed">
              Welcome to the official digital portal of the Ezeikeoha Ndefo Family. Preserving our ancestral heritage, fostering unity across branches, and strengthening our family legacy for generations to come.
            </p>
            <div className="flex items-center space-x-2 text-xs text-gold-soft pt-1">
              <Shield className="w-4 h-4 text-gold" />
              <span>Dedicated to Family Heritage &amp; Excellence</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4 pb-2 border-b border-forest-light/40 flex items-center justify-between">
              <span>Quick Navigation</span>
              <span className="w-8 h-0.5 bg-gold rounded" />
            </h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sand/80 hover:text-gold transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-1.5 text-gold/60 group-hover:translate-x-1 group-hover:text-gold transition-all" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Family Branches */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4 pb-2 border-b border-forest-light/40 flex items-center justify-between">
              <span>Family Branches</span>
              <span className="w-8 h-0.5 bg-gold rounded" />
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FAMILY_BRANCH_LINKS.map((branch) => (
                <li key={branch.name}>
                  <Link
                    href={branch.href}
                    className="group inline-flex items-center text-sand/80 hover:text-gold transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-1.5 text-gold/60 group-hover:translate-x-1 group-hover:text-gold transition-all" />
                    <span>{branch.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 p-3 rounded-lg bg-forest/70 border border-forest-light/30">
              <p className="text-xs text-sand/70">
                Are you a family member seeking verification or branch assignment? Contact the Secretariat.
              </p>
            </div>
          </div>

          {/* Column 4: Official Secretariat Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-4 pb-2 border-b border-forest-light/40 flex items-center justify-between">
              <span>Official Secretariat</span>
              <span className="w-8 h-0.5 bg-gold rounded" />
            </h4>
            <ul className="space-y-3 text-xs text-sand/80">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.primaryEmail}`}
                  className="hover:text-gold transition-colors underline-offset-2 hover:underline"
                >
                  {CONTACT_INFO.primaryEmail}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-forest-light/40">
              <Link
                href="/login"
                className="inline-flex items-center justify-center w-full px-3 py-2 text-xs font-semibold rounded bg-forest hover:bg-gold hover:text-forest-dark text-gold-soft border border-gold/40 transition-colors"
              >
                <Lock className="w-3.5 h-3.5 mr-1.5" />
                <span>Executive Council &amp; Admin Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright & Disclaimer Bar */}
      <div className="border-t border-forest-light/40 bg-forest-deep py-6 text-xs text-sand/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>© 2026 Ezeikeoha Ndefo Family. All rights reserved.</p>
          <p className="flex items-center justify-center space-x-1.5">
            <span>Preserving our ancestral heritage with</span>
            <Heart className="w-3 h-3 text-gold fill-gold" />
            <span>and togetherness</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
