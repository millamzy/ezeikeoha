"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  KeyRound,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("SUPER_ADMIN");
  const [branchId, setBranchId] = React.useState("wife-2");
  const [isLoading, setIsLoading] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Demonstrate authentication handling & RBAC preparation
    setTimeout(() => {
      if (role === "SUPER_ADMIN") {
        router.push("/admin");
        return;
      }
      if (role === "BRANCH_ADMIN") {
        router.push(`/branch-admin?branch=${branchId}`);
        return;
      }
      setIsLoading(false);
      setNotice(
        `Phase 2 Preparation Notice: Role-Based Access Control (RBAC) is configured for ${role}. Currently, Super Admin (/admin) and Branch Admin (/branch-admin) consoles are available for live preview.`
      );
    }, 450);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-sand pattern-sand-subtle">
      <div className="max-w-md w-full space-y-8">
        {/* Back Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center text-xs font-semibold text-forest hover:text-gold-dark transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            <span>Return to Public Homepage</span>
          </Link>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-sand-border shadow-heritage-lg space-y-6">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="mx-auto w-20 h-20 rounded-full overflow-hidden border-2 border-gold/70 bg-black shadow-md">
              <Image
                src="/images/family-logo.jpg"
                alt="Family Crest"
                width={80}
                height={80}
                className="w-full h-full object-cover scale-[1.18]"
                priority
              />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                Administrator Portal
              </h1>
              <p className="text-xs text-charcoal-muted mt-1 uppercase tracking-wider font-semibold">
                Ezeikeoha Ndefo Family Management System
              </p>
            </div>
          </div>

          {/* Architecture Status Banner */}
          {notice && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs leading-relaxed flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection (RBAC architecture showcase) */}
            <div>
              <label
                htmlFor="adminRole"
                className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                Administrative Role Access
              </label>
              <select
                id="adminRole"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg bg-sand-light border border-sand-border text-sm text-forest font-medium focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
              >
                <option value="SUPER_ADMIN">
                  Super Administrator (Executive Council)
                </option>
                <option value="BRANCH_ADMIN">
                  Branch Administrator (Branch Secretariat)
                </option>
                <option value="SECRETARIAT_ADMIN">
                  General Secretariat (Records &amp; Welfare)
                </option>
              </select>
            </div>

            {role === "BRANCH_ADMIN" && (
              <div>
                <label
                  htmlFor="branchSelect"
                  className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
                >
                  Assigned Wife / Branch Lineage
                </label>
                <select
                  id="branchSelect"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-sand-light border border-sand-border text-sm text-forest font-medium focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option value="wife-1">1st Wife (Name Unknown) — Branch A</option>
                  <option value="wife-2">2nd Wife — Afuzue (Branch B)</option>
                  <option value="wife-3">3rd Wife — Anenechi (Branch C)</option>
                  <option value="wife-4">4th Wife — Elizabeth (Branch D)</option>
                </select>
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="adminEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                Administrative Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="adminEmail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ezeikeohandefo.org"
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
                <Mail className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="adminPassword"
                className="block text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                Access Key / Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="adminPassword"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-11 pl-10 pr-4 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
                <KeyRound className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="forest"
              size="lg"
              disabled={isLoading}
              className="w-full shadow-heritage flex items-center justify-center space-x-2 text-sm font-semibold h-11"
            >
              <Lock className="w-4 h-4 mr-2 text-gold-soft" />
              <span>{isLoading ? "Authenticating..." : "Authorize Access"}</span>
            </Button>
          </form>

          {/* Security Protocol Note & Direct Demo Links */}
          <div className="pt-4 border-t border-sand-border text-center space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                href="/admin"
                className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-sand border border-gold/40 text-xs font-bold text-forest hover:bg-gold hover:text-forest-dark transition-colors"
              >
                <span>Super Admin Demo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
              <Link
                href={`/branch-admin?branch=${branchId}`}
                className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-sand border border-gold/40 text-xs font-bold text-forest hover:bg-gold hover:text-forest-dark transition-colors"
              >
                <span>Branch Admin Demo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
            <div className="flex items-center justify-center space-x-1.5 text-xs text-forest-dark font-medium">
              <ShieldCheck className="w-4 h-4 text-gold-dark" />
              <span>Encrypted Administrative Gateway</span>
            </div>
            <p className="text-[11px] text-charcoal-muted leading-tight">
              Only authorized council secretaries and branch delegates may log in. Unauthorized access attempts are monitored and recorded.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
