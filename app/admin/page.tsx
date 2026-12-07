"use client";

import * as React from "react";
import Link from "next/link";
import {
  Users,
  GitFork,
  Landmark,
  Mail,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Info,
  CalendarDays,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ADMIN_KPI_METRICS,
  BRANCH_SUMMARY_METRICS,
  ADMIN_MEMBER_RECORDS,
  ADMIN_INQUIRIES,
  AUDIT_LOGS,
} from "@/lib/admin-data";

export default function SuperAdminOverviewPage() {
  const [members, setMembers] = React.useState(ADMIN_MEMBER_RECORDS);

  const pendingMembers = members.filter((m) => m.status !== "VERIFIED");

  const handleQuickApprove = (id: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "VERIFIED" } : m))
    );
  };

  return (
    <div className="space-y-8">
      {/* Architecture & Demonstration Banner */}
      <div className="p-4 rounded-xl bg-forest-dark text-sand-light border border-gold/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-heritage">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs sm:text-sm font-semibold text-gold-soft">
              Super Admin Console — Demonstration Preview
            </p>
            <p className="text-xs text-sand/80 leading-relaxed">
              Displaying structured executive metrics prepared for PostgreSQL &amp; Auth.js RBAC. Actions performed here update the live session preview without altering production records.
            </p>
          </div>
        </div>
        <Link href="/admin/audit" className="flex-shrink-0">
          <Button variant="gold" size="sm" className="text-xs">
            View RBAC Policy
          </Button>
        </Link>
      </div>

      {/* 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
              Registered Kin
            </CardDescription>
            <div className="w-9 h-9 rounded-lg bg-forest/10 text-forest flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {ADMIN_KPI_METRICS.totalMembers}
            </div>
            <p className="text-xs text-charcoal-muted mt-1 flex items-center space-x-1">
              <span className="text-emerald-700 font-semibold">
                {ADMIN_KPI_METRICS.verifiedMembers} Verified
              </span>
              <span>•</span>
              <span className="text-gold-dark font-semibold">
                {pendingMembers.length} Awaiting Review
              </span>
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
              Constituent Houses
            </CardDescription>
            <div className="w-9 h-9 rounded-lg bg-gold/15 text-gold-dark flex items-center justify-center">
              <GitFork className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {ADMIN_KPI_METRICS.activeBranches} Branches
            </div>
            <p className="text-xs text-charcoal-muted mt-1">
              Branches A, B, C &amp; D active under Secretariat
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
              Welfare &amp; Civic Fund
            </CardDescription>
            <div className="w-9 h-9 rounded-lg bg-forest/10 text-forest flex items-center justify-center">
              <Landmark className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {ADMIN_KPI_METRICS.welfareFundTotal}
            </div>
            <p className="text-xs text-charcoal-muted mt-1 flex items-center space-x-1">
              <TrendingUp className="w-3.5 h-3.5 text-gold-dark" />
              <span>
                {ADMIN_KPI_METRICS.welfarePercent}% of {ADMIN_KPI_METRICS.welfareFundTarget} goal
              </span>
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
              Secretariat Inbox
            </CardDescription>
            <div className="w-9 h-9 rounded-lg bg-gold/15 text-gold-dark flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {ADMIN_INQUIRIES.filter((i) => i.status === "UNREAD").length} Unread
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs text-gold-dark font-semibold mt-1 inline-flex items-center hover:underline"
            >
              <span>Open Secretariat Inbox</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Middle Grid: Branch Performance & Pending Verifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Branch Breakdown */}
        <Card className="lg:col-span-5 border-sand-border bg-white">
          <CardHeader className="p-6 pb-4 border-b border-sand-border/70">
            <CardTitle className="text-xl font-bold text-forest">
              Branch Participation &amp; Dues
            </CardTitle>
            <CardDescription className="text-xs">
              Verified membership and active contribution compliance across all 4 houses.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-5">
            {BRANCH_SUMMARY_METRICS.map((branch) => (
              <div key={branch.branchId} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-forest">{branch.name}</span>
                    <span className="text-charcoal-muted block text-[11px]">
                      Lead: {branch.branchAdmin}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-gold-dark">
                      {branch.contributionRate}%
                    </span>
                    <span className="text-charcoal-muted block text-[11px]">
                      {branch.verifiedMembers} verified
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-sand-dark overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-forest to-gold transition-all duration-500"
                    style={{ width: `${branch.contributionRate}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pending Member Verifications */}
        <Card className="lg:col-span-7 border-sand-border bg-white">
          <CardHeader className="p-6 pb-4 border-b border-sand-border/70 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-forest">
                Pending Lineage Verifications
              </CardTitle>
              <CardDescription className="text-xs">
                New member registrations awaiting Executive Council confirmation.
              </CardDescription>
            </div>
            <Link href="/admin/members">
              <Button variant="outline" size="sm" className="text-xs">
                All Members
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-6">
            {pendingMembers.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-semibold text-forest">
                  All pending member verifications are cleared.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingMembers.map((member) => (
                  <div
                    key={member.id}
                    className="p-4 rounded-xl bg-sand-light border border-sand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-sm text-forest">
                          {member.fullName}
                        </span>
                        <Badge variant="goldSubtle" className="text-[10px]">
                          {member.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-charcoal-muted">
                        {member.branch} • {member.location} • {member.lineageHead}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="forest"
                        className="text-xs h-8 px-3"
                        onClick={() => handleQuickApprove(member.id)}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-gold-soft" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid: Recent Inquiries & Governance Audit Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Inquiries */}
        <Card className="lg:col-span-6 border-sand-border bg-white">
          <CardHeader className="p-6 pb-4 border-b border-sand-border/70 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-forest">
                Recent Secretariat Inquiries
              </CardTitle>
              <CardDescription className="text-xs">
                Messages submitted via the public Contact form.
              </CardDescription>
            </div>
            <Link href="/admin/inquiries">
              <Button variant="outline" size="sm" className="text-xs">
                Manage Inbox
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            {ADMIN_INQUIRIES.slice(0, 3).map((inq) => (
              <div
                key={inq.id}
                className="p-3.5 rounded-xl bg-sand-light/70 border border-sand-border space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest">
                    {inq.fullName}
                  </span>
                  <Badge
                    variant={inq.status === "UNREAD" ? "gold" : "sand"}
                    className="text-[10px]"
                  >
                    {inq.status}
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-gold-dark">
                  {inq.subject}
                </p>
                <p className="text-xs text-charcoal-muted line-clamp-1">
                  {inq.message}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Governance & Audit Log */}
        <Card className="lg:col-span-6 border-sand-border bg-white">
          <CardHeader className="p-6 pb-4 border-b border-sand-border/70 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-forest">
                Governance &amp; Audit Trail
              </CardTitle>
              <CardDescription className="text-xs">
                Recent administrative actions across all executive roles.
              </CardDescription>
            </div>
            <Link href="/admin/audit">
              <Button variant="outline" size="sm" className="text-xs">
                Full Log
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            {AUDIT_LOGS.map((log) => (
              <div
                key={log.id}
                className="flex items-start space-x-3 p-3 rounded-xl bg-sand-light/60 border border-sand-border"
              >
                <div className="w-8 h-8 rounded-lg bg-forest text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-forest truncate">
                      {log.action}
                    </span>
                    <span className="text-[10px] text-charcoal-muted flex items-center flex-shrink-0">
                      <Clock className="w-3 h-3 mr-1" />
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/80 truncate">{log.target}</p>
                  <p className="text-[10px] font-semibold text-gold-dark mt-0.5">
                    {log.actor} ({log.role})
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Public Content Shortcut */}
      <div className="p-5 rounded-2xl bg-white border border-sand-border flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-forest text-gold flex items-center justify-center">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="font-serif text-base font-bold text-forest">
              Public Events &amp; Dispatches Control
            </p>
            <p className="text-xs text-charcoal-muted">
              Review and approve upcoming public assemblies and family announcements.
            </p>
          </div>
        </div>
        <Link href="/admin/content">
          <Button variant="forest" size="sm" className="text-xs">
            Manage Public Content
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
