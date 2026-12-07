"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Mail,
  Landmark,
  CalendarDays,
  ShieldCheck,
  LogOut,
  Globe,
  Menu,
  X,
  Bell,
  Crown,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const ADMIN_NAV_ITEMS = [
  {
    name: "Executive Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Member Verification",
    href: "/admin/members",
    icon: Users,
    badge: "2 Pending",
  },
  {
    name: "Secretariat Inquiries",
    href: "/admin/inquiries",
    icon: Mail,
    badge: "2 Unread",
  },
  {
    name: "Welfare & Financials",
    href: "/admin/financials",
    icon: Landmark,
  },
  {
    name: "Public Content & Events",
    href: "/admin/content",
    icon: CalendarDays,
  },
  {
    name: "Audit & Governance",
    href: "/admin/audit",
    icon: ShieldCheck,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-forest-dark text-sand-light border-r border-gold/25">
      {/* Crest & Portal Title */}
      <div className="p-5 border-b border-forest-light/40 pattern-african-banner relative">
        <div className="absolute inset-0 bg-forest-dark/80 pointer-events-none" />
        <div className="relative z-10 flex items-center space-x-3">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-gold bg-black shadow-sm flex-shrink-0">
            <Image
              src="/images/family-logo.jpg"
              alt="Ezeikeoha Ndefo Crest"
              width={44}
              height={44}
              className="w-full h-full object-cover scale-[1.18]"
            />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-base font-bold text-white truncate">
              Ezeikeoha Ndefo
            </p>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <Crown className="w-3 h-3 text-gold flex-shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-soft truncate">
                Super Admin Console
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Super Admin Navigation" className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-sand/50">
          Governance Modules
        </p>

        {ADMIN_NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-gold text-forest-dark font-semibold shadow-gold-glow"
                  : "text-sand/85 hover:bg-forest-medium hover:text-white"
              )}
            >
              <div className="flex items-center space-x-3 min-w-0">
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0",
                    isActive ? "text-forest-dark" : "text-gold group-hover:text-gold-soft"
                  )}
                />
                <span className="truncate">{item.name}</span>
              </div>

              {item.badge && (
                <span
                  className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full",
                    isActive
                      ? "bg-forest-dark text-gold-soft"
                      : "bg-forest text-gold border border-gold/30"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Quick Actions */}
      <div className="p-4 border-t border-forest-light/40 space-y-2 bg-forest-deep/60">
        <Link
          href="/"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold text-sand/85 hover:bg-forest-medium hover:text-white transition-colors"
        >
          <span className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-gold" />
            <span>View Public Website</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
        </Link>

        <Link
          href="/login"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold text-red-300 hover:bg-red-950/50 hover:text-red-200 transition-colors"
        >
          <span className="flex items-center space-x-2">
            <LogOut className="w-4 h-4" />
            <span>Sign Out Portal</span>
          </span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-sand text-charcoal">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 z-20 p-1.5 rounded-lg bg-forest text-sand hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-sand-border px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-forest hover:bg-sand-dark border border-sand-border"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-serif text-lg sm:text-xl font-bold text-forest">
                  Executive Council Command
                </h1>
                <Badge variant="goldSubtle" className="hidden sm:inline-flex text-[10px]">
                  Phase 2 Preview
                </Badge>
              </div>
              <p className="text-[11px] text-charcoal-muted hidden sm:block">
                Ezeikeoha Ndefo Family Management System • Role: SUPER_ADMIN
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/admin/inquiries"
              className="relative p-2 rounded-full bg-sand-light border border-sand-border text-forest hover:border-gold transition-colors"
              aria-label="View unread inquiries"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold border-2 border-white" />
            </Link>

            <div className="flex items-center space-x-2.5 pl-3 border-l border-sand-border">
              <div className="w-8 h-8 rounded-full bg-forest text-gold flex items-center justify-center font-serif font-bold text-xs border border-gold">
                SA
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-forest leading-none">
                  Executive Secretary
                </p>
                <p className="text-[10px] text-gold-dark font-semibold mt-0.5">
                  SUPER_ADMIN
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
